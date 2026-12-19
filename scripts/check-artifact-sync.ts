#!/usr/bin/env node
/**
 * check-artifact-sync.ts —— 拦住「改了 smart.js / ruleset 却忘了重新构建」
 * ------------------------------------------------------------
 * 判定方式：比对「当前 smart.js 的指纹」与「已入库 flclash.js 头部记录的指纹」。
 *
 * 用法：
 *   node --experimental-strip-types scripts/check-artifact-sync.ts          # 检查
 *   node --experimental-strip-types scripts/check-artifact-sync.ts --staged # pre-commit 用
 *
 * 退出码：0 = 同步或无需检查；1 = 有漂移（需要先跑 node build-flclash.js）。
 */
import { createHash } from 'node:crypto';
import { readFileSync, existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SMART = join(ROOT, 'smart.js');
const ARTIFACT = join(ROOT, 'flclash.js');

/** 产物头部记录指纹的那一行，格式见 build-flclash.js 的 header() */
const FINGERPRINT_RE = /源文件\s*:\s*smart\.js\s+sha256:([0-9a-f]{12})/;

/** smart.js 相对上次提交是否改动过（只看已暂存的内容，避免误报工作区脏文件） */
function stagedTouchesSources(): string[] {
  let out = '';
  try {
    out = execFileSync('git', ['diff', '--cached', '--name-only'], {
      cwd: ROOT,
      encoding: 'utf8',
    });
  } catch {
    return [];
  }
  const changed = out.split('\n').map((s) => s.trim()).filter(Boolean);
  const watched = (f: string) =>
    f === 'smart.js' || f === 'build-flclash.js' || f.startsWith('ruleset/');
  return changed.filter(watched);
}

function main(): void {
  if (!existsSync(SMART) || !existsSync(ARTIFACT)) {
    console.warn('· 找不到 smart.js 或 flclash.js，跳过产物同步检查');
    return;
  }

  const stagedOnly = process.argv.includes('--staged');
  if (stagedOnly) {
    const touched = stagedTouchesSources();
    if (!touched.length) return;
    console.log(`· 本次提交改动了 ${touched.join(', ')}，检查产物是否同步`);
  }

  const smart = readFileSync(SMART);
  const current = createHash('sha256').update(smart).digest('hex').slice(0, 12);
  const artifact = readFileSync(ARTIFACT, 'utf8');
  const match = artifact.match(FINGERPRINT_RE);
  const recorded = match ? match[1] : '';

  if (!recorded) {
    console.error('✗ flclash.js 头部没有「源文件 : smart.js sha256:...」指纹行：');
    console.error('  产物可能不是当前 build-flclash.js 生成的，或被手工改过。');
    console.error('  处理：node build-flclash.js，然后 git add flclash.js');
    process.exit(1);
  }

  if (recorded !== current) {
    console.error('✗ flclash.js 与 smart.js 不同步：');
    console.error(`  smart.js 当前指纹  : ${current}`);
    console.error(`  flclash.js 记录的是 : ${recorded}`);
    console.error('');
    console.error('  仓库里的 flclash.js 落后于 smart.js，别人参考它会拿到旧逻辑。');
    console.error('  处理：node build-flclash.js && git add flclash.js');
    process.exit(1);
  }

  console.log(`✓ 产物同步：flclash.js 记录的是 smart.js 的当前指纹 ${current}`);
}

main();
