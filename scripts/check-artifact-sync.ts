#!/usr/bin/env node
/**
 * check-artifact-sync.ts —— 拦住「改了 smart.js / ruleset 却忘了重新构建」
 * ------------------------------------------------------------
 * 为什么需要：flclash.js 是**已入库**的构建产物（占位符版，别人会直接参考），
 * 而仓库里没有任何机制保证它跟 smart.js 同步：
 *   · pre-commit 原来只扫敏感信息；
 *   · CI（guard.yml）也只扫敏感信息；
 *   · 两者的同步全靠人工自觉（目前没漂移纯属运气）。
 * 后果：仓库里的 flclash.js 可能长期落后于 smart.js，桌面端用户远程订阅
 * smart.js 拿的是新逻辑，参考 flclash.js 的人拿的是旧逻辑，且没有任何提示。
 *
 * 判定方式：比对「当前 smart.js 的指纹」与「已入库 flclash.js 头部记录的指纹」。
 * 产物头部本来就写着 `源文件 : smart.js sha256:<12位>`，所以不需要重新构建
 * 就能判断 —— 重新构建会改写时间戳与 commit，那两样本来就会变。
 *
 * 为什么不用「重新构建后 diff」：build-flclash.js 写入的构建时间 / 源码提交
 * 每次都不同，重新构建必然产生 diff，等于每次提交都要无意义地更新产物。
 *
 * 用法：
 *   node --experimental-strip-types scripts/check-artifact-sync.ts          # 检查
 *   node --experimental-strip-types scripts/check-artifact-sync.ts --staged # pre-commit 用
 *
 * 退出码：0 = 同步或无需检查；1 = 有漂移（需要先跑 node build-flclash.js）。
 */
import { createHash } from 'node:crypto';
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';

const ROOT = execFileSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim();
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
    // 仓库结构不完整时不拦：交给构建脚本自己报错，避免在异常状态下卡住提交
    console.warn('· 找不到 smart.js 或 flclash.js，跳过产物同步检查');
    return;
  }

  const stagedOnly = process.argv.includes('--staged');
  if (stagedOnly) {
    const touched = stagedTouchesSources();
    if (!touched.length) return; // 本次提交没碰源文件，无需检查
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
