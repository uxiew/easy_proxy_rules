# 防泄漏：真实出口 IP、一行串凭据与本机路径不进仓库

public 仓库 + raw 分发决定了「推上去就收不回来」，这里是四道防线的安装与维护方式。

> ← [文档索引](README.md) · [仓库首页](../README.md)

---

这个仓库是 public，而 Mihomo 直接从 `raw.githubusercontent.com` 拉 `ruleset/`，
所以**历史一旦推上去就收不回来**——GitHub 的悬空提交按 SHA 仍可访问，强推重写也清不干净。

现在的防线由四部分组成，层层兜底：

| 层 | 位置 | 拦什么 |
| --- | --- | --- |
| 本地 hook | `.githooks/pre-commit` / `commit-msg` | 暂存区文件内容、提交信息正文、产物指纹未同步 |
| 服务端 CI | `.github/workflows/guard.yml` | 全仓文件 + 全部历史提交信息 + 构建契约自检 + `claude-guard` 自测（`--no-verify` 也绕不过） |
| 精确敏感名单 | `.sensitive-patterns`（**不入库**） | 你自己的出口 IP / 住宅网关主机名 / 账号 / 密码（同时支持结构化对象与服务商**一行串**自动拆解） |
| 形态与配置器防漏 | `scan-sensitive.mjs` + `smart-configurator.html` | 常见 API Key / 私钥、硬编码本机 `/Users/<真实用户名>/` 路径；可视化配置器默认 `rememberPasswords: false`（不将节点明文密码写入浏览器 `localStorage`） |

**为什么不做「见到公网 IP 就拦」**：本仓库主题就是 IP 分流，文档里合法出现
Google 段、Anthropic 段、公共 DoH 解析器；通用规则误报一多，最后一定被 `--no-verify` 绕过。
所以改成**精确匹配你自己的值**：扫描器本身不含任何真实地址，可以直接公开。

一次性安装（每个克隆都要做一次，`core.hooksPath` 是本地配置，不随仓库分发）：

```bash
git config core.hooksPath .githooks
node scripts/sync-sensitive.mjs      # 从本地凭据（含一行串节点）生成 .sensitive-patterns
```

`sync-sensitive.mjs` 直接复用 `smart.js` 的 `parseProxyNode` 同源解析器，汇总以下本地敏感源并写入 `.sensitive-patterns`（所有源文件与输出均已被 `.gitignore` 排除）：

- `flclash-credentials.json` 的 `config.residential.nodes`（兼容旧顶层 `nodes`）中每台节点 —— **无论是对象写法还是 `'host:port:user:pass#🏠Name'` 一行串写法**，其原始串、`server`、`username`、`password` 均会被完整拆解提取；
- `claude-guard/allowed-exit-ips` 的每一行有效 IPv4；
- `claude-guard/.exit-ip.log`（`claude-guard` 每次放行时以 `600` 权限记录的 24h 出口稳定性日志）。

**换了出口 IP、新增了一行串节点或改了密码之后必须重跑** `node scripts/sync-sensitive.mjs`（若通过 `claude-guard-allow` 追加新住宅 IP 会自动触发同步）。

手动体检：

```bash
node scripts/scan-sensitive.mjs --all       # 全仓文件 + 全部提交信息
node scripts/scan-sensitive.mjs --staged    # 只看暂存区
```

命中时只报「`文件:行: 命中敏感值 #N`」或规则类别，绝不回显明文——避免在终端日志、CI 输出里二次扩散。

CI 侧另可配置仓库 Secret `SENSITIVE_PATTERNS`（换行或逗号分隔，值同 `.sensitive-patterns`）；
不配也能跑，会自动执行禁止入库文件、API Token / 私钥、硬编码本机 `/Users/` 路径检查，以及全套构建契约与守卫自测。
