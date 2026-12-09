#!/usr/bin/env bun
/**
 * 完全退出 Clash Party 并清理其留下的网络出口（GUI / TUN / 系统代理 / root helper）。
 *
 * 设计原则：
 *   1. 优雅优先：先 AppleScript quit，失败再 pkill；不误杀其他 Clash 系客户端。
 *   2. 分层可见：每一层做没做成、还剩什么，全部打印；不静默吞错。
 *   3. 提权透明：root helper 与 TUN down 需要 sudo，脚本不假装做到，
 *      而是给出可直接复制的命令，让用户在本机终端执行。
 *
 * 运行方式（任选其一）：
 *   bun scripts/quit-clash-party.ts [--check] [--force]
 *   tsx scripts/quit-clash-party.ts ...
 *   node --experimental-strip-types scripts/quit-clash-party.ts ...
 *
 * 选项：
 *   --check   只读检查：列出还活着的 GUI / TUN / 系统代理 / helper，不改动
 *   --force   跳过 AppleScript quit，直接 pkill + 清理（GUI 卡死时用）
 *   默认      优雅退出 + 清理能清的全部，剩余需要 sudo 的以命令形式打印
 *
 * 配套：系统代理清理复用 scripts/clear-system-proxy.ts 的逻辑（本脚本调用它 --force）。
 */
import { execFileSync, spawnSync } from "node:child_process";
import path from "node:path";

const SCRIPT_DIR = path.dirname(path.resolve(process.argv[1]));

function run(cmd: string, args: string[]): { ok: boolean; out: string } {
  try {
    const out = execFileSync(cmd, args, { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"], maxBuffer: 32 * 1024 * 1024 });
    return { ok: true, out };
  } catch (e) {
    return { ok: false, out: (e as Error).message };
  }
}

function guiPids(): string[] {
  const { out } = run("lsof", ["-nP"]);
  return [...new Set(
    out.split("\n")
      .filter((l) => l.includes("/Applications/Clash Party.app/Contents/MacOS/Clash Party"))
      .map((l) => l.trim().split(/\s+/)[1])
      .filter(Boolean)
  )];
}

function tunAlive(): boolean {
  return run("ifconfig", ["utun1500"]).ok;
}

function fakeIpRoutes(): number {
  const { out, ok } = run("netstat", ["-rn", "-f", "inet"]);
  if (!ok) return 0;
  return out.split("\n").filter((l) => l.includes("198.18.0.1") && l.includes("utun1500")).length;
}

function helperAlive(): boolean {
  const { out, ok } = run("launchctl", ["print", "system"]);
  return ok && out.includes("party.mihomo.helper");
}

function systemProxyOn(): boolean {
  const { out, ok } = run("scutil", ["--proxy"]);
  return ok && /HTTPEnable\s*:\s*1|HTTPSEnable\s*:\s*1|SOCKSEnable\s*:\s*1/.test(out);
}

function status(): void {
  const pids = guiPids();
  console.log(`  GUI 进程      : ${pids.length ? pids.join(", ") : "无"}`);
  console.log(`  窄 TUN utun1500: ${tunAlive() ? `在（${fakeIpRoutes()} 条 fake-ip 路由）` : "无"}`);
  console.log(`  root helper   : ${helperAlive() ? "在" : "无"}`);
  console.log(`  系统代理      : ${systemProxyOn() ? "有开启项" : "全关"}`);
}

function quitGui(force: boolean): void {
  if (!force) {
    const { ok } = run("osascript", ["-e", 'tell application "Clash Party" to quit']);
    console.log(`  AppleScript quit: ${ok ? "已发送" : "失败，转 pkill"}`);
    const r = spawnSync("sleep", ["2"]);
    if (r.status !== 0) { /* best effort */ }
  }
  const rest = guiPids();
  if (rest.length) {
    const r = run("pkill", ["-f", "/Applications/Clash Party.app"]);
    console.log(`  pkill 残留进程: ${r.ok ? "已执行" : "失败"}（原残留 ${rest.join(", ")}）`);
  } else {
    console.log("  GUI 进程: 已全部退出");
  }
}

function clearProxy(): void {
  const script = path.join(SCRIPT_DIR, "clear-system-proxy.ts");
  const r = run("bun", [script, "--force"]);
  console.log(`  系统代理清理  : ${r.ok ? r.out.trim().split("\n").slice(-1)[0] : "脚本调用失败: " + r.out.trim()}`);
}

function main(): void {
  const args = process.argv.slice(2);
  const checkOnly = args.includes("--check");
  const force = args.includes("--force");

  console.log(`Clash Party 退出${checkOnly ? "检查（只读）" : force ? "（强制）" : ""}：\n`);
  status();

  if (checkOnly) {
    console.log("\n只读检查完成，未改动任何状态。");
    return;
  }

  console.log("\n--- 开始清理 ---");
  quitGui(force);
  clearProxy();

  console.log("\n--- 需要你在真实终端执行（脚本无 sudo 权限）---");
  if (tunAlive()) {
    console.log("  sudo ifconfig utun1500 down");
  }
  if (helperAlive()) {
    console.log("  sudo launchctl bootout system/party.mihomo.helper");
  }
  console.log("\n--- 执行后复核 ---");
  status();
}

main();
