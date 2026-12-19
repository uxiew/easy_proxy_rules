#!/usr/bin/env node
/**
 * 智能检测并清除 macOS 系统代理残留，避免与多个代理客户端互相冲突。
 *
 * 核心判据：**系统代理指向的端口是否有进程监听**。
 *   - 端口无监听（死代理，典型 127.0.0.1:7890）→ 清理
 *   - 端口有监听（FlClash / Anycast 等正在工作）→ 保留，绝不误伤
 *   - --force 无条件清理全部（旧行为，用于明确知道要全清时）
 *
 * 运行方式（任选其一）：
 *   bun scripts/clear-system-proxy.ts [选项]
 *   tsx scripts/clear-system-proxy.ts [选项]
 *   node --experimental-strip-types scripts/clear-system-proxy.ts [选项]
 *
 * 选项：
 *   --check    只读检查，报告哪些是死代理 / 在用代理，不改动
 *   --force    无条件关闭所有网络服务的系统代理
 *   --daemon   常驻守护：每 30 秒检查一次，发现死代理自动清理
 *   --interval N   配合 --daemon，检查间隔秒数（默认 30）
 *   --once     一次智能检测+修复（默认行为，等价于不带参数）
 *
 * 典型用法：
 *   bun scripts/clear-system-proxy.ts --check    # 看一眼当前状态
 *   bun scripts/clear-system-proxy.ts            # 智能清理死代理
 *   bun scripts/clear-system-proxy.ts --daemon   # 后台守护，防复发
 *
 * 等价一行命令（无脑全清，不判断端口）：
 *   for s in $(networksetup -listallnetworkservices | tail -n +2 | grep -v '^\*'); do networksetup -setwebproxystate "$s" off; networksetup -setsecurewebproxystate "$s" off; networksetup -setsocksfirewallproxystate "$s" off; done
 */
import { execFileSync } from "node:child_process";

const KINDS = [
  { label: "HTTP", set: "-setwebproxystate", get: "-getwebproxy" },
  { label: "HTTPS", set: "-setsecurewebproxystate", get: "-getsecurewebproxy" },
  { label: "SOCKS", set: "-setsocksfirewallproxystate", get: "-getsocksfirewallproxy" },
] as const;

type Kind = (typeof KINDS)[number];

type ProxyState = {
  enabled: boolean;
  server: string;
  port: string;
};

type Finding = {
  service: string;
  kind: Kind;
  state: ProxyState;
  portListening: boolean;
};

function run(cmd: string, args: string[]): string {
  return execFileSync(cmd, args, { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] });
}

function listServices(): string[] {
  return run("networksetup", ["-listallnetworkservices"])
    .split("\n")
    .slice(1)
    .map((line) => line.trim())
    .filter((line) => line.length > 0 && !line.startsWith("*"));
}

function getState(service: string, kind: Kind): ProxyState {
  try {
    const out = run("networksetup", [kind.get, service]);
    const enabled = /Enabled:\s*Yes/i.test(out);
    const server = out.match(/Server:\s*(\S+)/)?.[1] ?? "";
    const port = out.match(/Port:\s*(\d+)/)?.[1] ?? "";
    return { enabled, server, port };
  } catch {
    return { enabled: false, server: "", port: "" };
  }
}

/**
 * 检查本机端口是否有 TCP 监听（IPv4 + IPv6）。
 *
 * 判定顺序（2026-12-19 修正）：
 *   1. netstat —— 内核视角，能看到 root 进程持有的监听套接字。
 *   2. nc -z   —— 实际连一次，兜底确认。
 *
 * 原实现只用 `lsof -nP -iTCP:<port> -sTCP:LISTEN`。mihomo 由特权助手
 * （/Library/PrivilegedHelperTools/party.mihomo.helper）以 root 身份拉起，
 * 普通用户态 lsof 看不到 root 进程持有的监听套接字，输出为空、退出码 1，
 * 于是活跃的 127.0.0.1:7890 被误判为「死代理」并每 30 秒关闭一次，
 * 与 Clash Party 自身的 sysProxy 互相抢状态。
 */
function portListening(port: string): boolean {
  if (!port) return false;

  // 1) netstat：内核视角，不受进程属主权限限制
  try {
    const out = run("netstat", ["-an", "-p", "tcp"]);
    const listening = new RegExp(`[.:]${port}\\s+\\S+\\s+LISTEN`, "m");
    if (listening.test(out)) return true;
  } catch {
    // netstat 不可用时落到 nc
  }

  // 2) nc：直接连一次，端口开放则退出码 0
  try {
    run("nc", ["-z", "-w", "1", "127.0.0.1", port]);
    return true;
  } catch {
    return false;
  }
}

function scan(): Finding[] {
  const findings: Finding[] = [];
  for (const service of listServices()) {
    for (const kind of KINDS) {
      const state = getState(service, kind);
      if (!state.enabled) continue;
      findings.push({ service, kind, state, portListening: portListening(state.port) });
    }
  }
  return findings;
}

function disable(service: string, kind: Kind): void {
  try {
    run("networksetup", [kind.set, service, "off"]);
  } catch (error) {
    console.error(`  ! ${service} ${kind.label} 关闭失败: ${(error as Error).message}`);
    process.exitCode = 1;
  }
}

function report(findings: Finding[], mode: "check" | "fix" | "force"): void {
  if (findings.length === 0) {
    console.log("没有开启的系统代理，无需处理。");
    return;
  }
  for (const f of findings) {
    const target = `${f.state.server}:${f.state.port}`;
    const tag = f.portListening ? "在用" : "死代理";
    if (mode === "check") {
      console.log(`  ${f.service} / ${f.kind.label}: ${target} [${tag}]`);
    } else {
      const action = mode === "force" || !f.portListening ? "关闭" : "保留";
      console.log(`  ${f.service} / ${f.kind.label}: ${target} [${tag}] -> ${action}`);
      if (action === "关闭") disable(f.service, f.kind);
    }
  }
}

function fixOnce(force: boolean): void {
  const findings = scan();
  if (findings.length === 0) {
    console.log(`[${new Date().toISOString()}] 无系统代理残留`);
    return;
  }
  console.log(`[${new Date().toISOString()}] 检测到 ${findings.length} 项系统代理：`);
  const dead = findings.filter((f) => force || !f.portListening);
  report(findings, force ? "force" : "fix");
  console.log(`处理完成：关闭 ${dead.length} 项，保留 ${findings.length - dead.length} 项在用代理。`);
}

function main(): void {
  const args = process.argv.slice(2);
  if (args.includes("--check")) {
    const findings = scan();
    if (findings.length === 0) {
      console.log("没有开启的系统代理，状态正常。");
      return;
    }
    console.log(`检测到 ${findings.length} 项开启的系统代理：`);
    report(findings, "check");
    return;
  }
  if (args.includes("--daemon")) {
    const idx = args.indexOf("--interval");
    const interval = idx >= 0 ? Math.max(5, Number(args[idx + 1]) || 30) : 30;
    console.log(`守护启动：每 ${interval} 秒检查一次，Ctrl-C 退出。`);
    fixOnce(false);
    const timer = setInterval(() => fixOnce(false), interval * 1000);
    process.on("SIGINT", () => {
      clearInterval(timer);
      console.log("守护已停止。");
      process.exit(0);
    });
    return;
  }
  fixOnce(args.includes("--force"));
}

main();
