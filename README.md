# 代理分流规则配置

给 **Clash Party / FlClash / mihomo** 使用的通用智能分流覆写脚本（[`smart.js`](smart.js)）：优先保障 **Claude、ChatGPT/Codex、Gemini** 三大 AI 代理的稳定同源访问，同时原生支持**纯机场订阅**、**任意国家静态家宽（US/JP/SG/EU 等）**、**动态家宽池**与**自建独享 VPS** 四种出口形态；桌面端与手机端共用同一套配置契约。

![分流全景](assets/diagrams/overview.svg)

> 一句话：**不绑死任何特定国家或静态家宽**——有家宽/独享 VPS 时自动按地区匹配洲际跳板并严格锁定单出口（断链即 `REJECT`）；没有家宽时设 `residential.enabled: false`，AI 流量无缝走剔除香港的机场 `AI` 组。详细说明见 [docs/](docs/README.md)。

---

## 为什么用它

| 核心能力 | 用户侧结果 |
| --- | --- |
| **Claude + GPT 同源护盾（兼容四类出口）** | `ai-strict.list` + MetaCubeX `anthropic.mrs`/`openai.mrs` 双层护盾与 11 条客户端/CLI 进程规则统一走独立出口（任意国家家宽或自建独享 VPS，洲际跳板自动匹配亚洲/美洲/欧洲）；无家宽设 `enabled: false` 即无缝改投机场 `AI` 组 |
| **Gemini 全链路同源防串组** | `gemini.list`（含多国 Google 区域后缀）+ `google-deepmind.mrs` + `google.mrs` + Google IPv4 段抢在广告拦截与直连规则之前锁进无 `HK`/无 `OT` 的 `AI` 组（杜绝 403 与双出口跳变）；支持 `geminiToResidential: true` 一键切入独立出口 |
| **`.mrs` 二进制极速规则引擎** | 剔除 33k 行巨型文本 `global.yaml`，14 个上游大规则集全部切换为紧凑 `.mrs` 二进制前缀树（加载快约 10 倍、内存省约 70%），并彻底消除移动端 `IP-ASN` 75 秒启动假死 |
| **9 层反截胡规则优先级** | 局域网/SSH(22) → 拦 QUIC/STUN/Anthropic-v6 → 23 条进程分流 → Claude/GPT 同源护盾 → Gemini 同源护盾 → 广告拦截 → 国内/Apple 直连 → 专项组（NSFW/GitHub/TG） → 海外兜底 → `CATCH` |
| **无硬编码分域 IP 型 DoH & 时区自适应** | 桌面端无私人网关/特定国别 TLD 硬编码；终端守卫 `claude-guard` 默认 `TZ=auto` 自动跟随出口 IP 实际所在地时区（东京/洛杉矶/新加坡/法兰克福零改配置） |
| **桌面手机同源 + 离线配置器** | 桌面端远程订阅 `smart.js`，手机端一键构建单文件并经沙箱全量契约自检；可视化配置器默认禁止节点密码明文落盘 `localStorage` |

---

## 3 分钟上手（桌面 Clash Party）

1. 打开 **Clash Party → 覆写 → 新建 → 类型选「远程」**，填入脚本地址：
   ```text
   https://raw.githubusercontent.com/uxiew/easy_proxy_rules/main/smart.js
   ```
2. 将其设为**全局覆写**，出站模式保持「**规则**」。
3. 按你的节点条件新建一个排在 `smart.js` **上面**的本地 `x-smart` YAML 覆写（完整模板见 [`x-smart.example.yaml`](x-smart.example.yaml)）：
   - **纯机场无家宽**：写 `x-smart: { residential: { enabled: false } }` 即可开箱使用；
   - **有静态/动态家宽或自建独享 VPS（任意国家）**：填在 `x-smart.residential.nodes`（或独立 [`residential.example.yaml`](residential.example.yaml)），脚本自动锁定出口并匹配同洲前置跳板。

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

- **可视化生成（推荐）**：直接访问在线版 [**smart.js 可视化配置器**](https://uxiew.github.io/easy_proxy_rules/)（纯浏览器本地运行，不上传任何凭据），或打开本地离线单文件 [`tools/smart-configurator.html`](tools/smart-configurator.html) —— 支持直连本地 Clash 实时点选节点锁定 `primary`、免装 Node 浏览器直接合成单文件 `.js` 覆写、客户端 `clash://` / `flclash://` 一键唤起、纯离线二维码跨设备同步，以及导出 `x-smart` YAML / `flclash-credentials.json` / `USER_CONFIG`。
- **桌面端（Clash Party）**：写在排在 `smart.js` **之前**的本地覆写 YAML 的 `x-smart:` 下（注意键名不带 `+`），参考模板 [`x-smart.example.yaml`](x-smart.example.yaml)。
- **手机端（FlClash）**：写在本地 `flclash-credentials.json` 的 `config` 字段下，构建时自动注入为顶层 `USER_CONFIG`。

四种主流使用姿势（按需任选其一，不限国家/节点形态）：

**1. 纯机场订阅（没有买静态家宽或独享 VPS）**

```yaml
x-smart:
  residential:
    enabled: false                 # 不生成住宅与前置两组，Claude / GPT / Gemini 统一走无香港的机场 AI 组
  # regionPriority:                # 可选：若你的主力机场是美国节点更快，可把 US 排到首位
  #   targets:
  #     AI: ['US', 'SG', 'JP', 'KR', 'TW', 'UK', 'DE', 'FR', 'CA', 'EU']
```

**2. 自备单台静态家宽或独享干净 VPS（任意国家：US / JP / SG / UK / DE 等）**

```yaml
x-smart:
  residential:
    enabled: true
    geminiToResidential: false     # 不限流家宽或独享 VPS 可改 true，让 Gemini 一并走独立出口
    nodes:
      - '203.0.113.10:7012:u:p#🏠IP-US'   # primary 留空自动锁首台；US 节点自动配「前置-美洲」跳板，JP/SG 自动配「前置-亚洲」
      # 自建 SS/Trojan/VLESS 独享 VPS 也可直接写对象（名称无需带 🏠，脚本自动从日常组与跳板组隔离防环）：
      # - { name: 'My-Clean-VPS-DE', type: ss, server: 198.51.100.20, port: 8388, cipher: aes-128-gcm, password: 'pass' }
```

**3. 订阅自带家宽 / 多节点动态家宽池**

```yaml
x-smart:
  residential:
    enabled: true
    pinOnly: false                 # 多台住宅节点均进组可切换（若只需死锁订阅里的某一台，保持 pinOnly: true 并填 primary）
    prefer: 'US|SG|JP'             # 将偏好地区的住宅节点排到组首
```

**4. 人在海外干净网络（直连家宽/VPS 网关省一跳）**

```yaml
x-smart:
  residential:
    enabled: true
    nodes:
      - '203.0.113.10:7012:u:p#🏠IP-US'
    upstream:
      inject: 'strip'              # 本机直连网关并自动省去前置跳板测速组（人在国内切勿设 strip）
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

仅使用远程 `smart.js` 覆写的桌面端用户**无需 clone 本仓库或安装 Node.js**。所有脚本均已统一兼容 **Node.js 22+（零第三方依赖）与 Bun** 双运行时：

```bash
npm test                                                         # 全套构建契约自检 + 产物指纹同步 + claude-guard 自测
npm run build                                                    # 生成手机端单文件产物并执行构建期全套契约自检
git config core.hooksPath .githooks                              # 首次 clone：启用提交前敏感信息与产物同步 hook
npm run sync:sensitive                                           # 更换 IP/一行串凭据后同步本地脱敏检测名单
npm run scan                                                     # 手动全量扫描防泄漏（含本机 /Users/ 私人路径拦截）
node --experimental-strip-types scripts/check-artifact-sync.ts   # 产物与源码指纹是否同步
node --experimental-strip-types scripts/check-groups.ts --profile <订阅.yaml>   # 订阅组环 / 悬空引用 / 空组自查
node --experimental-strip-types scripts/pf-killswitch.ts render  # 代理崩溃断网兜底预览（见 fail-closed.md）
node --experimental-strip-types scripts/clear-system-proxy.ts --check           # 只读检查：区分死代理 / 在用代理
node --experimental-strip-types scripts/clear-system-proxy.ts    # 智能修复：只关死代理，保留在用的
node --experimental-strip-types scripts/quit-clash-party.ts --check             # 毫秒级检查 Clash Party 四层退出状态
node --experimental-strip-types scripts/quit-clash-party.ts      # 完全退出 Clash Party 并清理出口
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
smart.js                  主覆写脚本：策略组、配置联动自检与 9 层分流规则生成
flclash.js                手机端单文件覆写（占位符版，构建生成）
build-flclash.js          手机端构建脚本 + 全量沙箱契约与配置器同源校验
package.json              零依赖 Node 22+ 标准脚本入口（npm test / build / scan）
tools/                    离线单文件可视化配置器（smart-configurator.html）
ruleset/                  本仓库即时生效的 8 份精简清单（配合上游 14 份 MetaCubeX .mrs 二进制集）
docs/                     分项架构、配置、排错与防漏文档
claude-guard/             Claude Code 终端启动守卫与环境体检
scripts/ .githooks/       敏感扫描、产物校验、死代理清理、PF 断网兜底与 Git hook
residential.example.yaml  住宅节点本地覆写模板
x-smart.example.yaml      x-smart 自定义配置完整示例模板
```

其他辅助文件：PAC 脚本（[`PAC.js`](PAC.js)）、iOS Shadowrocket 模块（[`rules.module`](rules.module)，通用补充规则，不含住宅链；iOS 用 Claude 见 [客户端接入与防封注意事项](docs/clients.md)）。
