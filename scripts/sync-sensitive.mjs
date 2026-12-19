#!/usr/bin/env node
/**
 * 生成 `.sensitive-patterns`（不入库）
 * ================================================================
 * 从本地真实凭据推导出「绝不能出现在仓库里」的字面值，供
 * scripts/scan-sensitive.mjs 精确匹配。支持对象节点与服务商「一行串」同源解析！
 */

import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = resolve(ROOT, '.sensitive-patterns');
const require = createRequire(import.meta.url);
const { parseProxyNode } = require(resolve(ROOT, 'smart.js'));

const values = new Set();
const sources = [];

const add = (v, why) => {
  const t = String(v ?? '').trim();
  if (t.length < 6) return;
  if (/^YOUR_|placeholder|example|xxx|demo_user|demo_pass/i.test(t)) return;
  if (/^(?:192\.0\.2|198\.51\.100|203\.0\.113|127\.\d+\.\d+)\.\d+$/.test(t)) return;
  values.add(t);
  sources.push(why);
};

const credPath = resolve(ROOT, 'flclash-credentials.json');
if (existsSync(credPath)) {
  try {
    const c = JSON.parse(readFileSync(credPath, 'utf8'));
    const rawNodes = [
      ...(Array.isArray(c.nodes) ? c.nodes : []),
      ...(c.config && c.config.residential && Array.isArray(c.config.residential.nodes)
        ? c.config.residential.nodes
        : []),
      ...(c.server ? [c] : []),
    ];
    rawNodes.forEach((rawItem, i) => {
      const tag = `credentials.nodes[${i}]`;
      let n = rawItem;
      if (typeof rawItem === 'string') {
        // 同时将原始一行串字面量与解析出的 server / username / password 全部纳入拦截清单
        add(rawItem.split('#')[0], `${tag}.raw`);
        const parsed = parseProxyNode(rawItem);
        if (parsed && parsed.node) n = parsed.node;
      }
      if (!n || typeof n !== 'object') return;
      add(n.server, `${tag}.server`);
      add(n.username, `${tag}.username`);
      add(n.password, `${tag}.password`);
    });
  } catch {
    console.warn('⚠ flclash-credentials.json 解析失败，跳过');
  }
}

const allowPath = resolve(ROOT, 'claude-guard/allowed-exit-ips');
if (existsSync(allowPath)) {
  for (const raw of readFileSync(allowPath, 'utf8').split('\n')) {
    const line = raw.trim();
    if (!line || line.startsWith('#')) continue;
    add(line, 'allowed-exit-ips');
  }
}

const exitLogPath = resolve(ROOT, 'claude-guard/.exit-ip.log');
if (existsSync(exitLogPath)) {
  for (const raw of readFileSync(exitLogPath, 'utf8').split('\n')) {
    const parts = raw.trim().split('\t');
    const ip = parts[parts.length - 1];
    if (ip && /^\d{1,3}(?:\.\d{1,3}){3}$/.test(ip)) add(ip, 'exit-ip.log');
  }
}

if (values.size === 0) {
  console.error('✗ 没有可用的敏感值来源（缺 flclash-credentials.json 与 allowed-exit-ips）');
  process.exit(1);
}

const header = [
  '# 敏感值清单 —— 由 scripts/sync-sensitive.mjs 生成，请勿提交（已在 .gitignore）',
  '# 每行一个会被 scripts/scan-sensitive.mjs 拦截的字面值（不区分大小写）',
  `# 生成时间: ${new Date().toISOString()}`,
  `# 来源: ${[...new Set(sources)].join(', ')}`,
  '',
].join('\n');

writeFileSync(OUT, header + [...values].join('\n') + '\n', { mode: 0o600 });

console.log(`✓ 已写入 .sensitive-patterns：${values.size} 条（来源: ${[...new Set(sources)].join(', ')}）`);
console.log('  该文件已被 .gitignore 排除，内容不回显。');
