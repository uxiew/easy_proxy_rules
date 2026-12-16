# 代理分流规则配置

给 **Clash Party / FlClash / mihomo** 使用的覆写脚本（[`smart.js`](smart.js)）：将流量自动分为**国内直连**、**AI 严格锁定单台住宅出口（失败即阻断）**、**其余按国家自动择优**三层；桌面端 Clash Party 与手机端 FlClash 共用同一套配置契约。

![分流全景](assets/diagrams/overview.svg)

> 一句话：**7865 是克制的口子**（Claude Code 专用，跳过规则直奔住宅），**7890 是日常出口**（按规则分流）。
> 详细原理、参数说明与排错指南见 [docs/](docs/README.md)。

---

## 为什么用它

| 核心能力 | 用户侧结果 |
| --- | --- |
| **AI 出口锁定单台家宽** | Claude / ChatGPT / Gemini 及 Anthropic IP 段统一走「住宅出口」，组内只留一台指定住宅节点，不自动切换、不混用机场 |
| **断链即阻断，不回落机场** | 锁定的住宅节点不可用或名称未命中时直接 `REJECT`，宁可打不开也不悄悄切换至机场共享 IP 或其他国家节点 |
| **换订阅只改节点名** | 不依赖特定机场或住宅商的命名规则，换订阅只需更新目标节点名；订阅自带策略组默认保留，不破坏 `dialer-proxy` 链路 |
| **模式误切自动拉回** | 内核被误切到「全局 / 直连」时自动切回「规则」模式并记日志，防止分流规则整套失效 |
| **桌面手机同一套** | 桌面端直接远程订阅 `smart.js`；手机端支持构建单文件产物并在构建期完成自检 |
| **DNS 与防泄漏** | 内置 IP 型 DoH（不依赖明文 53 引导）、fake-ip、可选 STUN 拦截，以及仓库级敏感信息扫描 hook |

---

## 3 分钟上手（桌面 Clash Party）

1. 打开 **Clash Party → 覆写 → 新建 → 类型选「远程」**，填入脚本地址：
   ```text
   https://raw.githubusercontent.com/uxiew/easy_proxy_rules/main/smart.js
   ```
2. 将其设为**全局覆写**，出站模式保持「**规则**」。
3. 若需接入住宅节点：再建一个本地 YAML 覆写（模板见 [`residential.example.yaml`](residential.example.yaml)），覆写顺序**必须为「住宅 YAML → smart.js → 其他 YAML」**。
   > 脚本会整体替换 `proxy-groups` / `rules` / `rule-providers`（`proxies` 不受影响）。首次启用若「住宅出口」停在 `REJECT`，在面板手动选中目标住宅节点一次即可（手机端构建时已自动锁定）。

![覆写链顺序](assets/diagrams/override-chain.svg)

顺序反了是最常见的「配了但没生效」：脚本跑完才轮到后面的 YAML，那时 `x-smart` 已经没人读了。

**一分钟验证**（确认 `7865` 端口出口为目标家宽）：

```bash
curl -x http://127.0.0.1:7865 -s https://ipinfo.io/json
# 或带浏览器 UA 访问 api.ip.sb（裸 curl 会返回 Cloudflare HTML）：
curl -x http://127.0.0.1:7865 -s -A Mozilla/5.0 https://api.ip.sb/geoip
```

确认返回的 `org` / `isp` 与 `country` 为你的住宅宽带运营商及目标国家即表示生效。

---

## 常用端口

| 端口 | 是否走分流规则 | 典型用途 |
| --- | --- | --- |
| **7890** | ✅ 按规则分流 | 系统代理、浏览器、日常默认流量 |
| **7865** | ❌ 跳过规则，全部走「住宅出口」 | Claude Code、Proxifier、不读系统代理的进程 |
| **7866** | ❌ 跳过规则，走 override 里 `gemini-local` 指定的组 | GeminiLocal（Pake/WKWebView，按进程打不中，见 [坑 35](docs/troubleshooting.md#坑-35--wkwebview-应用pake--tauri按进程分流永不命中只能走专用端口)） |

另有 `7891`（SOCKS5）、`7892`（HTTP）及 `7866+` 应用专用端口，完整说明见 [端口、分组与文件结构](docs/architecture.md)。

> 专用端口的 `proxy` 可写**策略组名**或**节点名**：换出口只改 override 一行，
> App 侧不用重新打包（端口不变即可）。

---

## 自定义配置

所有功能开关与住宅凭据**无需修改 `smart.js`**，桌面端与手机端共用完全一致的键名与配置结构（内置跨项依赖自动联动与冲突自检）：

- **可视化生成（推荐）**：直接访问在线版 [**smart.js 可视化配置器**](https://uxiew.github.io/easy_proxy_rules/)（纯浏览器本地运行，不上传任何凭据），或用浏览器打开本地离线单文件 [`tools/smart-configurator.html`](tools/smart-configurator.html)，图形化勾选、粘贴服务商一行串、预览实时分流拓扑与联动校验后，一键复制或下载下方三种格式配置。
- **桌面端（Clash Party）**：写在排在 `smart.js` **之前**的本地覆写 YAML 的 `x-smart:` 下（注意键名不带 `+`），参考模板 [`x-smart.example.yaml`](x-smart.example.yaml)。
- **手机端（FlClash）**：写在本地 `flclash-credentials.json` 的 `config` 字段下，构建时自动注入为顶层 `USER_CONFIG`。

三种最常见场景：

**1. 自有住宅节点（注入凭据并锁定）**

```yaml
x-smart:
  residential:
    primary: '🏠IP-JP'    # 精确节点名或唯一稳定片段（需恰好命中 1 台）
    nodes:
      - { name: '🏠IP-JP', type: http, server: 203.0.113.7, port: 7012, username: u, password: p }
    # upstream 默认 fill（经前置亚洲跳板）；人在国内直连海外网关会被墙，勿改 strip
```

**2. 订阅自带住宅节点（免写 `nodes`，直接按名锁定）**

节点名包含 `家宽 / 住宅 / 静态 / ISP / RESI / 🏠 / IP-` 时会被自动识别，只需指定 `primary`：

```yaml
x-smart:
  residential:
    primary: '住宅-JP'
    # upstream: { inject: 'strip' }  # 仅当人在海外且直连住宅网关可达时取消注释
```

**3. 没有家宽静态 IP（AI 走机场 `AI` 组）**

```yaml
x-smart:
  residential:
    enabled: false        # 不生成住宅两组，AI 相关规则自动改投 AI 策略组
```

> 完整的 10 个顶层配置键、字段优先级与错误示例见 [自定义配置](docs/custom-config.md) 与 [配置项详解](docs/configuration.md)。

---

## 文档导航

| 我想… | 查看文档 |
| --- | --- |
| 第一次接入 / 验证链路 | [快速开始](docs/getting-started.md) |
| 图形化生成配置 / 检查跨项依赖冲突 | [在线可视化配置器](https://uxiew.github.io/easy_proxy_rules/) / [离线本地版](tools/smart-configurator.html) |
| 修改配置项（住宅 / DNS / WebRTC / 分流） | [配置项详解](docs/configuration.md) |
| 查阅 `x-smart` / `USER_CONFIG` 键表与联动规则 | [自定义配置](docs/custom-config.md) |
| 理解端口、策略组与规则文件 | [端口、分组与文件结构](docs/architecture.md) |
| 排查「规则写对了但一直转圈」 | [流量怎么进内核](docs/traffic-entry.md) |
| 接入 Claude Code / 桌面与移动端防封清单 | [客户端接入与防封注意事项](docs/clients.md) |
| 使用 Claude Code 终端守卫与环境体检 | [claude-guard](claude-guard/README.md) |
| 构建手机端 FlClash 单文件覆写 | [FlClash 与构建产物](docs/flclash.md) |
| 排查异常与常见问题 | [常见问题与踩坑排查](docs/troubleshooting.md) |
| 看还有哪些没修的坑 / 刻意取舍 | [已知问题与边界](docs/known-issues.md) |
| 确认某条规则命中了什么 | [验证分流是否生效](docs/verification.md) |
| 出口 IP 与凭据防泄漏 | [防泄漏](docs/security.md) |

---

## 手机端构建与仓库维护

仅使用远程 `smart.js` 覆写的桌面端用户**无需 clone 本仓库或安装 Node.js**。需要生成手机端 `FlClash` 单文件覆写，或本地维护规则仓库时使用以下命令：

```bash
node build-flclash.js                  # 生成手机端单文件产物并执行构建期自检
git config core.hooksPath .githooks    # 首次 clone：启用提交前敏感信息扫描 hook
node scripts/sync-sensitive.mjs        # 更换 IP/凭据后同步本地脱敏检测名单
node scripts/scan-sensitive.mjs --all  # 手动全量扫描防泄漏
node --experimental-strip-types scripts/check-artifact-sync.ts  # 产物与源码指纹是否同步
bun scripts/check-groups.ts --profile <订阅.yaml>   # 加订阅前自查：组环 / 悬空引用 / 空组
bun scripts/pf-killswitch.ts render               # 代理崩溃断网兜底（见 fail-closed.md）
bun scripts/clear-system-proxy.ts --check         # 只读检查：区分死代理 / 在用代理
bun scripts/clear-system-proxy.ts                 # 智能修复：只关死代理，保留在用的
bun scripts/clear-system-proxy.ts --daemon        # 常驻守护：每 30s 自动检测+修复
bun scripts/clear-system-proxy.ts --force         # 无条件全清（不判断端口监听）
bun scripts/quit-clash-party.ts --check           # 只读检查 Clash Party 四层退出状态
bun scripts/quit-clash-party.ts                   # 完全退出 Clash Party 并清理出口
```

改完代码的标准流程（**少一步就等于没生效**，见 [known-issues §9](docs/known-issues.md)）：

| # | 做什么 | 为什么 |
| --- | --- | --- |
| 1 | 改 `smart.js` / `ruleset/*.list` | 唯一可改的源码；`flclash.js` 是产物，别手改 |
| 2 | `node build-flclash.js` | 构建期自检（组环 / 悬空落点 / 关键域名 / 地区顺序）+ 重新生成两份产物 |
| 3 | **提交并 push 到 `main`** | 桌面端的覆写是 **remote 类型**，URL 指向 `raw.githubusercontent.com/.../main/smart.js`；`override/<hash>.js` 只是它的缓存。只改本地缓存，下次刷新远程覆写会**回退** |
| 4 | 面板刷新「远程覆写」→ 重载 | 拉到最新的 `smart.js` 并重新生成 `config.yaml` |
| 5 | 手机重新粘贴 `flclash-private.js` | 手机没有覆写链，产物必须手动更新 |

第 3 步是最容易漏的：仓库改了、缓存没换，跑的还是旧逻辑——新配置会被旧脚本静默丢弃，
症状是「端口在监听但一连就断」。第 1–2 步跑完还有 `pre-commit` 兜底（敏感值 + `flclash.js` 指纹同步）。

**使用与维护须知**：

1. **公开仓库禁止明文凭据**：内核直接从 raw 拉取 `ruleset/`，真实住宅 IP、账号与密码**严禁**提交到仓库或 commit message，三层防泄漏机制见 [防泄漏](docs/security.md)。
2. **规则集远端生效**：`ruleset/` 改动需推送到远端并重新拉取规则集才生效。
3. **内核旁路边界**：Android `VpnService` 绕过应用、系统私人 DNS、浏览器 DoH 会跳过内核分流，排查见 [常见问题与踩坑排查](docs/troubleshooting.md)；与 Tailscale 共存需额外配置系统代理绕过及分域解析，见 [流量怎么进内核](docs/traffic-entry.md#路线-atun还要处理-dns)。

---

## 文件结构

```text
smart.js                  主覆写脚本：策略组、配置联动自检与分流规则生成
flclash.js                手机端单文件覆写（占位符版，构建生成）
build-flclash.js          手机端构建脚本与自检
tools/                    离线单文件可视化配置器（smart-configurator.html）
ruleset/                  域名与 IP 规则集（ai-strict / ai.yaml / residential / …）
docs/                     分项详细文档
claude-guard/             Claude Code 终端启动守卫与环境体检
scripts/ .githooks/       敏感信息扫描、产物同步检查与 Git hook
residential.example.yaml  住宅节点本地覆写模板
x-smart.example.yaml      自定义配置模板
```

其他辅助文件：PAC 脚本（[`PAC.js`](PAC.js)）、iOS Shadowrocket 模块（[`rules.module`](rules.module)，通用补充规则，不含住宅链；iOS 用 Claude 见 [客户端接入与防封注意事项](docs/clients.md)）。
