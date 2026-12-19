/**
 * 零依赖跨运行时 YAML 1.2 解析辅助（同时兼容 Node 22+ 与 Bun）
 * - Bun 环境：直接调用内置高速 Bun.YAML.parse
 * - Node 环境：优先调用系统内置 libyaml（Ruby Psych / Python PyYAML），完整支持锚点别名 `<<: *anchor` 与多行块标量
 */
import { execFileSync } from "node:child_process";

export function parseYaml(text: string): any {
  const g = globalThis as any;
  if (g.Bun && g.Bun.YAML && typeof g.Bun.YAML.parse === "function") {
    return g.Bun.YAML.parse(text);
  }
  // 1) macOS / Linux 系统内置 Ruby Psych (libyaml)
  try {
    const json = execFileSync(
      "ruby",
      [
        "-ryaml",
        "-rjson",
        "-e",
        "puts JSON.generate(YAML.safe_load(STDIN.read, permitted_classes: [Date, Time, Symbol], aliases: true))",
      ],
      { input: text, encoding: "utf8", stdio: ["pipe", "pipe", "ignore"], maxBuffer: 64 * 1024 * 1024 },
    );
    return JSON.parse(json);
  } catch {
    // fallback to python3 PyYAML
  }
  // 2) Linux / CI 常见 Python3 PyYAML
  const pyJson = execFileSync(
    "python3",
    [
      "-c",
      "import sys, yaml, json; print(json.dumps(yaml.safe_load(sys.stdin.read()), default=str))",
    ],
    { input: text, encoding: "utf8", stdio: ["pipe", "pipe", "pipe"], maxBuffer: 64 * 1024 * 1024 },
  );
  return JSON.parse(pyJson);
}
