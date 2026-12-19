# 文档索引

[仓库首页](../README.md) 只保留定位和快速开始；所有配置细节、实测记录与排错手册按主题放在 `docs/`。
这里按「我要做什么」给入口，不用在一条长文档里从头翻到尾。

## 按需求找文档

| 我想… | 打开 |
| --- | --- |
| 第一次接入、验证链路通不通 | [快速开始](getting-started.md) |
| 用图形界面可视化生成配置、直连本地 Clash 选节点、免 Node 合成单文件覆写或离线二维码跨设备同步 | [在线配置器](https://uxiew.github.io/easy_proxy_rules/) / [`tools/smart-configurator.html`](../tools/smart-configurator.html) |
| 改 `smart.js` 的配置项、搞清楚住宅三态开关 | [配置项详解](configuration.md) |
| 不想改脚本：用 `x-smart` / `USER_CONFIG` 覆盖全部配置 | [自定义配置](custom-config.md) |
| 想配多台住宅 IP、让指定 IP 挂了只阻断不换 IP | [配置项详解](configuration.md) 的「多台住宅 IP」 |
| 搞清楚 7890 / 7865 的区别、有哪些组 | [端口、分组与文件结构](architecture.md) |
| 解决「规则写对了但 App 一直转圈」 | [流量怎么进内核](traffic-entry.md) |
| 清除窄 TUN 下被写回的死系统代理、防多个代理客户端冲突 | 仓库根 `node --experimental-strip-types scripts/clear-system-proxy.ts [--check\|--daemon]`（亦兼容 `bun`，见 [踩过的坑 34](troubleshooting.md#坑-34--窄-tun-模式下系统代理被写回死端口所有走系统代理的-app-全断)） |
| 配 Claude Code、桌面与移动端防漏防封清单 | [客户端接入与防封注意事项](clients.md) |
| 代理崩了会不会漏真实 IP、要不要上 kill switch | [崩溃时的断网兜底](fail-closed.md) |
| 想把 Clash Party 换成 FlClash；或要完全退出/试用其他代理软件（含一键退出脚本 `quit-clash-party.ts`） | [Clash Party vs FlClash](clash-party-vs-flclash.md)（§7 退出与迁移顺序） |
| 生成手机覆写、理解构建期自检 | [FlClash 与构建产物](flclash.md) |
| 确认某条规则到底命中了什么 | [验证分流是否生效](verification.md) |
| 排查报错、换订阅后的怪现象 | [踩过的坑](troubleshooting.md) |
| 看还有哪些**没修**的坑与刻意的取舍 | [已知问题与边界](known-issues.md) |
| 换了出口 IP / 凭据，维护防泄漏名单 | [防泄漏](security.md) |

## 全部文档

| 文件 | 主题 |
| --- | --- |
| [getting-started.md](getting-started.md) | 三步启用、一分钟验证、覆写顺序、高频误区速查 |
| [architecture.md](architecture.md) | 端口分工、策略组、`select`/`url-test`/`fallback`、国家优先、规则文件结构 |
| [traffic-entry.md](traffic-entry.md) | 应用级分流、TUN vs 系统代理、路线 A/B/C、窄 TUN、App 自建 DNS |
| [configuration.md](configuration.md) | 配置项详解：住宅三态开关、节点识别与锁定、多台住宅 IP、跳板策略、DNS 与 WebRTC 边界 |
| [custom-config.md](custom-config.md) | `x-smart` 与 `USER_CONFIG` 两个入口、在线/离线可视化配置器（本地 Clash 直连、单文件合成与离线二维码）、完整键表与跨项依赖联动 |
| [clients.md](clients.md) | Claude Code、`claude-guard` / `claude-check`、桌面与移动端（Android / iOS）防漏防封清单、pf 硬阻断、Proxifier |
| [fail-closed.md](fail-closed.md) | 代理崩溃时的断网兜底：三层防线、看护脚本与 launchd、PF 按网卡拦（`scripts/pf-killswitch.ts`）、换客户端取舍 |
| [clash-party-vs-flclash.md](clash-party-vs-flclash.md) | 桌面端替换实测：同订阅 + 产物跑 `mihomo -t`、逐项差异、7865 与路径正则两条硬缺口、三分钟 GUI 验证法 |
| [flclash.md](flclash.md) | Android 客户端对比、`flclash-private.js` 生成与安装、构建期自检、手机端专有陷阱 |
| [security.md](security.md) | 三层防泄漏（hook / CI / 精确名单）、`sync-sensitive.mjs`、`.exit-ip.log` 与 Secret 维护 |
| [troubleshooting.md](troubleshooting.md) | 实测踩坑与排错指南，按编号索引 |
| [known-issues.md](known-issues.md) | 仍然存在的坑、刻意取舍、未实测部分、自查检查单 |
| [verification.md](verification.md) | `claude-check` 一键体检、出口与端口验证、内核日志证据、fake-ip 下 `GEOIP,CN` 三答案验收 |

## 配图

图都在 [`assets/diagrams/`](../assets/diagrams)（纯 SVG，改起来就是改文本）：

| 图 | 一眼看懂什么 | 出现在 |
| --- | --- | --- |
| [overview.svg](../assets/diagrams/overview.svg) | 三类入口 → 规则 → 三个出口，7865 为什么跳过规则 | 仓库首页 |
| [override-chain.svg](../assets/diagrams/override-chain.svg) | 订阅 → `x-smart` YAML → `smart.js` → 内核的装配顺序 | 首页、[快速开始](getting-started.md) |
| [group-chains.svg](../assets/diagrams/group-chains.svg) | 住宅链（含 `dialer-proxy` 跳板）与 AUTO 国家优先链 | [端口、分组](architecture.md) |
| [traffic-paths.svg](../assets/diagrams/traffic-paths.svg) | 哪些流量进内核、哪些绕过内核 | [流量怎么进内核](traffic-entry.md) |
| [config-merge.svg](../assets/diagrams/config-merge.svg) | 数组配置怎么追加 / 覆盖 / 删除 / 整份替换 | [自定义配置](custom-config.md) |
| [fail-closed.svg](../assets/diagrams/fail-closed.svg) | 崩溃那一刻连不出去 vs 直连泄露，四道防线 | [断网兜底](fail-closed.md) |

## 建议阅读顺序

1. 新用户：[快速开始](getting-started.md) → [端口、分组与文件结构](architecture.md)
2. 要接住宅出口：[配置项详解](configuration.md) 的「锁哪一台」、「没有家宽怎么办」
   与「多台住宅 IP」，配置写在哪看 [自定义配置](custom-config.md)
3. 遇到连不上：[流量怎么进内核](traffic-entry.md) → [踩过的坑](troubleshooting.md)
4. 改过规则后：[验证分流是否生效](verification.md)

## 维护约定

- 新增长篇说明放 `docs/`，`README.md` 只放入口、速查表和指向这里的链接。
- 文档里的相对路径从 `docs/` 出发，指向仓库根要写 `../`（例如 `../smart.js`）。
- 「坑 N」统一引用 [troubleshooting.md](troubleshooting.md) 的编号；代码注释里也用这个文件名，别再写「见 README 坑 N」。
- 配图放 `assets/diagrams/*.svg`（纯手写 SVG，禁止外链字体/图片，保证 GitHub 直出），
  在 [配图](#配图) 表中登记一行，并在正文里补一句「这张图在说什么」。
- 提交前跑 `node scripts/scan-sensitive.mjs --staged`；CI 会对全仓和全部提交信息再扫一遍。
