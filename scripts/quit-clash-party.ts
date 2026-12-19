#!/usr/bin/env node
/**
 * 完全退出 Clash Party 并清理其留下的网络出口（GUI / TUN / 系统代理 / root helper）。
 *
 * 运行方式（Node 22+ / Bun / tsx 均原生兼容）：
 *   node scripts/quit-clash-party.ts [--check] [--force]
 *   bun scripts/quit-clash-party.ts [--check] [--force]
 */
import { execFileSync, spawnSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));
const APP_BIN = "/Applications/Clash Party.app/Contents/MacOS/Clash Party";

function run(cmd: string, args: string[]): { ok: boolean; out: string } {
  try {
    const out = execFileSync(cmd, args, {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
      maxBuffer: 4 * 1024 * 1024,
    });
    return { ok: true, out };
  } catch (e) {
    return { ok: false, out: (e as Error).message };
  }
}

/** 用 pgrep 直接查进程表（<5ms），替代原先扫描全系统句柄的 lsof -nP（2~8s） */
function guiPids(): string[] {
  const { ok, out } = run("pgrep", ["-f", APP_BIN]);
  if (!ok) return [];
  const selfPid = String(process.pid);
  return [...new Set(out.split("\n").map((s) => s.trim()).filter((p) => /^\d+$/.test(p) && p !== selfPid))];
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
    spawnSync("sleep", ["2"]);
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
  // 直接复用当前运行时（Node 22+ 或 Bun），消除硬编码依赖 bun 导致 PATH 缺失报错
  const isBun = typeof (globalThis as any).Bun !== "undefined";
  const args = isBun ? [script, "--force"] : ["--experimental-strip-types", script, "--force"];
  const r = run(process.execPath, args);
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

  console.log("\n开始清理：");
  quitGui(force);
  clearProxy();

  if (tunAlive() || helperAlive()) {
    console.log("\n需要你在真实终端执行（脚本无 sudo 权限）：");
    if (tunAlive()) console.log("  sudo ifconfig utun1500 down");
    if (helperAlive()) console.log("  sudo launchctl bootout system/party.mihomo.helper");
  }
  console.log("\n执行后复核：");
  status();
}

main();
