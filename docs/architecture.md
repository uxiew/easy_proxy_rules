# 端口、分组与文件结构

这套配置由哪些入口、哪些策略组、哪些规则文件组成，以及它们为什么这么划分。

> ← [文档索引](README.md) · [仓库首页](../README.md)

---

## 端口分工

mihomo 会同时开几个入口，**用途完全不同**，配错会绕过规则或断流：

| 端口       | 类型                   | 是否走规则      | 流量去向                                    | 用在哪                             |
| -------- | -------------------- | ---------- | --------------------------------------- | ------------------------------- |
| **7890** | mixed（HTTP + SOCKS5） | ✅ 按规则匹配    | 国内 `DIRECT` / AI 服务商 `住宅出口` / 其余 `AUTO` | 系统代理、浏览器、日常默认                   |
| 7891     | SOCKS5               | ✅ 按规则匹配    | 同上                                      | 只支持 SOCKS5 的程序                  |
| 7892     | HTTP                 | ✅ 按规则匹配    | 同上                                      | 只支持 HTTP 代理的程序                  |
| **7865** | mixed（HTTP + SOCKS5） | ❌ **不走规则** | **强制「住宅出口」组**（静态住宅 IP）                  | Proxifier、Claude Code、不走系统代理的程序 |
| 7866+    | mixed                | ❌ 不走规则     | 由 `appProxy.ports` 指定                  | 自建，见 [应用级分流](traffic-entry.md)                     |
| ~~9090~~ | HTTP                 | —          | 控制 API（`external-controller`，默认留空关闭）    | 调试 / 面板                         |

### 7865 和 7890 的区别（最容易搞混）

```
7890 ──► 规则匹配 ──► claude.ai 命中 ai-strict ──► 住宅出口
                  └─► baidu.com 命中 GEOSITE,cn ──► DIRECT
                  └─► youtube.com 未命中 ────────► AUTO（机场）

7865 ──► 跳过规则 ──────────────────────────────► 住宅出口（所有流量）
```

- **7890**：按域名分流，正常上网用这个。
- **7865**：不管访问什么域名，全部从静态住宅 IP 出去。给那些「不走系统代理」的程序用  
  （Electron 应用、游戏客户端、终端工具、Claude Code），配合 Proxifier 指向 `127.0.0.1:7865` 即可。

> 端口由 `smart.js` 顶部的 `appProxy.ports` 控制（默认只有 7865 → 住宅出口），  
> 删掉/注释那一条即关闭。主入口端口（7890/7891/7892）由 Clash Party 的 `mihomo.yaml` 控制；桌面端未配置 `authentication` 鉴权时，`smart.js` 会默认写入 `allow-lan: false` 与 `bind-address: '127.0.0.1'`（同时建议在 `mihomo.yaml` 中一并持久化关闭 `allow-lan`，避免客户端顶层配置回写）。  
> 旧的 `residential.dedicatedPort` 仍兼容，但只作为「补一条 residential-in」的兜底。


---

## 代理分组

`smart.js` 只生成下面这些组，名字固定、不要在其他覆写里重复定义（重名会让内核直接启动失败）。

![两条主链](../assets/diagrams/group-chains.svg)

| 组                                  | 类型       | 成员                                   | 干嘛的                                                                                                     |
| ---------------------------------- | -------- | ------------------------------------ | ------------------------------------------------------------------------------------------------------- |
| `🚀 全部节点`                          | select   | `DIRECT` + 全部节点                      | 手动挑单个节点，绕开所有自动逻辑                                                                                        |
| `住宅出口`                             | select   | **单台锁定** `[primary, REJECT]`（`pinOnly: true`；动态池可设 `false`；`enabled: false` 时不建此组） | **AI 独立出口**（支持任意国家静态家宽、动态家宽池或自建独享 VPS）。`primary` 有值且 `pinOnly: true` 时组是**封闭**的：指定 IP 挂了就落 `REJECT`，绝不静默漂移；`enabled: false` 纯机场模式下自动隐藏，所有引用无缝改投 `AI` 组 |
| `前置-亚洲` / `前置-美洲` / `前置-欧洲` | url-test | 按出口节点所在洲自适应收编对应洲机场节点（单洲机场缺节点时自动放宽为 `前置-全球`） | 独立出口节点的 `dialer-proxy`，负责「本机 → 同洲机场跳板 → 独立出口」；`tolerance: 200` 防抖，**永远只建当前出口所需的 1 个前置组**（不铺开空组），海外直连设 `inject: 'strip'` 时自动省去建组 |
| `AUTO`                             | fallback | **全部地区组**按顺序：`JP` → `SG` → `KR` → `HK` → `TW` → `US` → `UK` → `DE` → `FR` → `CA` → `EU` → `OT` | 默认出口。**按国家顺序**取第一个活的（日本优先），国家内部由地区组按延迟挑最快；所有地区组都挂才落到 `OT` |
| `AI`                               | fallback | **剔除 `HK` 且不追加 `OT`**：`JP` → `SG` → `KR` → `TW` → `US` → `UK` → `DE` → `FR` → `CA` → `EU` | 机场 AI 组（Google、中转站），**不含住宅节点**；默认排除受限区 `HK` 与可能含俄/南极等未知节点的 `OT`，防触发 403 |
| `OT`                               | url-test | 只收**没有单列国家**的节点（澳洲/土耳其/印度…）      | 「其它地区」兜底：`filter: '.*'` 再排除全部 11 个声明地区组（含 `HK`），仅在非空时挂在 `AUTO` 末尾；0 节点时自动隐藏降级为 `select[AUTO, REJECT]` |
| `CATCH`                            | select   | `AUTO` / `DIRECT` / `REJECT`         | `MATCH` 兜底 + **手动总闸**                                                                                   |
| `ADS_FILTER`                       | select   | `REJECT` / `DIRECT`                  | 广告/统计域名开关                                                                                               |
| `NSFW`                             | fallback | `JP/TW/KR/US/DE`                     | NSFW 规则出口                                                                                               |
| `TW/HK/JP/KR/SG/US/UK/FR/DE/CA/EU` | url-test | 对应地区节点（0 节点时自动隐藏兜底 `AUTO`）         | 地区组，按延迟自动选；某份订阅缺该国节点时自动降级为 `hidden: true` 的 `select[AUTO, REJECT]`（不进 `AUTO`/`AI`、不占面板，且确保后置 `+rules` 引用 `UK` 等组名永不报错） |

**几个容易踩的点：**

- **`AUTO` 已经没有 `SPEED` 这个成员了。** 早期版本里 `SPEED` 是 `filter: '.*'` 的独立组，  
  展开后成员与 `AUTO` 完全相同（都是全量），等于同一批节点被两套健康检查重复测速，且没有任何  
  规则引用它 —— 2026-11-05 合并进 `AUTO` 后删除。要手动挑最快用「🚀 全部节点」。
- **`前置-亚洲` 原来叫 `前置-日本`。** 2026-11-05 改的：只收日本节点时路径最短，但「所有日本节点  
  一起挂」就等于整条 AI 链路断掉。现在跳板池扩到亚洲（日/港/台/韩/新/越/马/泰/菲，30+ 个节点），  
  url-test 取最快——通常还是日本节点胜出，日本全挂时自动落到港/台/新，链路不断。  
  ⚠️ **改名是破坏性变更**：覆写 YAML 里的 `dialer-proxy` 必须同步改成 `前置-亚洲`，  
  否则内核报 `dialer-proxy 前置-日本 not found`，配置直接加载失败。
- **`CATCH` 是总闸，不是死组。** 末尾规则是 `MATCH, CATCH`，而 `CATCH` 默认成员就是 `AUTO`，  
  所以行为与旧的 `MATCH, AUTO` 完全一致。区别在于：某个站打不开、怀疑是代理导致的，  
  在面板里把 `CATCH` 切成 `DIRECT` 就整站直连，切 `REJECT` 就整站断网，**不用改配置重载**。
- **`ADS_FILTER` 只有两个成员。** 早期写的是 `[REJECT, AUTO]`，被展开逻辑摊平成  
  「REJECT + 100 多个机场节点」的下拉框 —— 「广告域名走代理」本身没有语义，除错时唯一有用的  
  动作是「放行直连」，所以现在是 `REJECT`（默认拦截）/ `DIRECT`（怀疑误杀时放行）。
- **`CATCH` / `ADS_FILTER` 用 `keepRefs: true` 标记跳过节点展开**（`expandGroup()` 里提前返回），  
  否则成员会被摊平成节点列表，切换能力就没了。这个标记在输出前会被删除，不会漏进 mihomo 配置。
- **`住宅出口` 默认就是 `REJECT`，这是刻意的契约，不是 bug。** `primary` 留空时 `select` 的默认值  
  落在第一位 = `REJECT`（fail-closed：宁可断网，也不静默换出口）。新装、换配置、清掉 `cache.db`  
  之后，AI 站点会全部不通，**去面板里选一次住宅节点即可**，`profile.store-selected` 会记住；  
  之后内核重启、切换订阅都保持你的选择。想恢复「默认阻断」就再选回 `REJECT`。
- **`primary` 有值时组是「锁死一台」**（`pinOnly: true`）：成员只有 `[primary, REJECT]`，
  不再用 `include-all-proxies`，所以面板里看不到第二台住宅节点、也没有「换到另一台 IP」的路径。
  多台住宅 IP 的用法与切换方式见 [多台住宅 IP](configuration.md)。

### 三种组类型到底怎么切（`select` / `url-test` / `fallback`）

选错类型是「莫名其妙断线」的最主要来源，尤其对 ChatGPT / Claude 这种**常驻 WebSocket** 的连接。

```text
要「出口 IP 永远不变」        → select     （住宅出口；换 IP = 触发风控）
要「按优先级，前面活着就不换」 → fallback   （AUTO / AI：国家顺序有意义）
要「永远用最快的」            → url-test   （地区组 / 前置-亚洲；必须配大 tolerance）
```

| 类型 | 什么时候换节点 | 会不会自己换回来 | 对长连接的影响 |
| --- | --- | --- | --- |
| `select` | **永不自动换**，只认你手点的那个 | — | 最稳。节点挂了就断，必须人工救 |
| `url-test` | 每 `interval` 秒测全部成员，取延迟最低；切换条件是「当前节点失败」或「新节点比当前快 `tolerance` 以上」 | 会（只要它又变快） | 最抖。每次换节点，新建连接走新节点，老的常驻连接随旧节点一起废掉 |
| `fallback` | 按**书写顺序**永远用第一个活着的；当前节点失败才往下一个走 | **不会**。除非当前失败，否则永远不回到更靠前的节点 | 稳。顺序即优先级，代价是「好节点排在后面也用不上」 |

补充两条容易误解的：

- `tolerance` 是**防抖阈值**（新节点要比当前快这么多才切），不是「容差允许失败多少毫秒」。  
  `url-test` + `tolerance: 50` 在亚洲节点之间几乎等于「每轮都可能换」，对长连接是灾难；  
  因此 `前置-亚洲` 2026-11-07 已调到 `tolerance: 200`。
- `max-failed-times: N` 是「连续失败 N 次就提前触发一次健康检查」，让故障发现不用干等 `interval`。  
  它只加速发现，不改变切换阈值，正常延迟波动不会累计失败次数。

> 所以本项目的取向是：**跳板（`前置-亚洲`）用 `url-test` 但把 `tolerance` 调大**；  
> **AI 出口（`住宅出口`）用 `select` 由人决定**；`fallback` 用在「顺序有意义」的地方 ——  
> `NSFW`（顺序有意义、抖动无所谓）和 `AUTO`/`AI`（**国家顺序有意义**，见下节）。  
> 不要把 `住宅出口` 改成 `url-test`——它会为了几十毫秒的延迟差反复换出口 IP，直接触发账号风控。

### 国家优先（`regionPriority`）

`AUTO` / `AI` 不是「谁快用谁」，而是**先按国家顺序，国家内部再挑最快**（`AUTO` 串入全部地区组并以 `OT` 兜底；`AI` 默认剔除受限区 `HK` 且不追加 `OT`）：

```
AUTO = fallback[ JP , SG , KR , HK , TW , US , UK , DE , FR , CA , EU , OT ]
AI   = fallback[ JP , SG , KR ,      TW , US , UK , DE , FR , CA , EU      ]
                  ↑ 每个地区组自己仍是 url-test：国家内部挑最快
                  ↑ fallback 按书写顺序取第一个「活的」：国家之间按顺序优先
```

效果：只要日本还有一台活的就待在日本；`AUTO` 在日本全挂时按 新加坡 → 韩国 → 港台 → 美英德法加 → 欧洲其它 → `OT` 顺延；`AI` 则跳过 `HK` 且不在末尾挂 `OT`（避免单国超过 `400ms` 时顺延进香港或俄罗斯等受限区触发 403）。

**只串 `JP/SG/KR`、把其余国家一起丢进 `OT` 混着选是不行的**：`OT` 是 `url-test`，
它会按延迟在港/台/美/英之间跳，出口国家随之漂移 —— 对 AI 账号来说就是「换国家登录」。
所以现在的分工是「每个国家一个档位，`OT` 只收没单列的国家（且其 `exclude-filter` 仍排除包含 `HK` 在内的全部 11 个已声明地区组）」。

改顺序 / 换国家只动配置（默认值在 `DEFAULT_CONFIG.regionPriority`，推荐用 `x-smart` 覆盖）：

```yaml
x-smart:
  regionPriority:
    targets:
      # 越靠前越优先。AUTO 须覆盖全部地区组；AI 默认通过 REGION_GROUPS.excludedByTarget 豁免 HK。
      # 改了顺序记得同步 smart.js 的 REGION_GROUPS.order（构建期会核对两者一致）
      AUTO: [JP, SG, KR, HK, TW, US, UK, DE, FR, CA, EU]
      AI:   [JP, SG, KR, TW, US, UK, DE, FR, CA, EU]       # 默认剔除 HK 且不追加 OT
    othersGroup: OT      # 未单列国家的兜底（仅 AUTO 追加）；'' = 不生成
    interval: 120
    maxDelay: 400        # 单国 health-check 超过 400ms 就顺延到下一个国家；0 = 关闭
```

为什么不再用全量 `url-test`：实测日本 42ms、新加坡 28ms 时，全量 url-test **永远**挂在新加坡，
出口国家在 JP/SG 之间漂移；AI 站点会把「同一账号在不同国家登录」当成异常活动，反复要求验证码。
`fallback` 只判断活/死、不看延迟，日本慢 20ms 也仍然留在日本 —— 这是拿延迟换地域稳定，刻意的。

但「不看延迟」有另一面：一个 600ms 的日本节点也会被选中，页面一直转圈。所以 `maxDelay` 把
这个阈值翻成内核的 `timeout`（健康检查超时），经该国家组打一次 health-check 超过阈值就判死，
fallback 自然顺延。实测（两个桩代理，900ms vs 10ms，结构与线上一致）：

| AUTO 的 `timeout` | AUTO 选中 |
| --- | --- |
| `400` | FAST（900ms 的国家组被跳过） |
| `10000` | SLOW（第一个活着的 = 原行为） |

坑：它量的是「一次 health-check 耗时（含 TLS）」，不是纯 RTT；全员超时时内核退回 `proxies[0]`，
等于照样用第一个国家，不会断网。

三点要知道：

- **`OT` 只是最后的兜底，不是第二梯队。** 它的成员是「没有单列国家的节点」，永远排在地区顺序之后；
  加新地区就把它加进 `targets`，`OT` 会自动把该地区排除掉，不用改 `OT`。
  订阅里全是常见国家时 `OT` 会变成空组并被自动剔除，**面板上根本看不到它**，这是正常的。
- **`lazy: false` 是必须的。** `groupBaseOption` 默认 `lazy: true`（第一次用到才测速），
  `fallback` 在没有任何健康数据时只能按内部顺序盲猜，冷启动第一波请求会落到错的地区 ——
  和 `前置-亚洲` 当初踩的是同一个坑。
- **订阅里没有某个地区时不会报错。** `keepRefs` 组在组装阶段会剔除「因为零节点被删掉的组」
  （如订阅只剩日本 → `AUTO` 自动变成 `fallback[JP]`），否则内核报 `proxy group AUTO: proxy KR not found`，
  整份配置加载失败。

「`AUTO` 必须覆盖全部地区组」已经写成构建期断言，漏掉某个地区组、或者顺序被改乱，
`node build-flclash.js` 会直接失败并指出缺了谁。

断言的地区清单来自 `smart.js` 导出的 `REGION_GROUPS`（构建脚本不再手抄一份），
分两部分，**故意分开**：

| 字段 | 用途 | 为什么不能互相替代 |
| --- | --- | --- |
| `declared` | 查「`AUTO` / `AI` 有没有漏掉某个地区组」 | 由 `smartGroups` 里带 `filter` 的组自动得出，加新地区组不用改这里 |
| `order` | 查「地区顺序有没有被改乱」 | 独立声明的规范顺序；拿 `targets` 当期望值会让断言变成自证循环 |

**加新地区组的完整步骤**（漏任何一步都会被拦住或漏检）：

1. 在 `smartGroups` 里加带 `filter` 的组定义；
2. 加进 `DEFAULT_CONFIG.regionPriority.targets` 的 `AUTO` / `AI` 顺序；
3. 加进 `REGION_GROUPS.order`。

只做 1 不做 3 → 构建报错「地区组 XX 不在 `REGION_GROUPS.order` 里」；
只做 1、3 不做 2 → 构建报错「`AUTO` 未覆盖地区组：XX」。

> 想调整国家优先级（不改组定义）：同时改 `targets` 与 `REGION_GROUPS.order`。
> 两处不一致时构建会指出实际顺序与期望顺序的差异。

改完记得在 Clash Party 里点一次 ↻ 重新生成配置；验证：

```bash
SOCK=$(ls -t /tmp/mihomo-party-*.sock | head -1)
curl -s --noproxy '*' --unix-socket "$SOCK" http://localhost/proxies | \
python3 -c "import sys,json;d=json.load(sys.stdin)['proxies'];[print(g,d[g]['type'],d[g]['now']) for g in ('AUTO','AI','OT')]"
# AUTO Fallback JP
# AI Fallback JP
# OT URLTest <某个亚洲节点>
```

再跑一次真实请求确认出口国家（如 `curl -x http://127.0.0.1:7890 -s -A "Mozilla/5.0" https://api.ip.sb/geoip` 或 `https://ipinfo.io/json`）。

### 订阅自带的策略组会被保留

本脚本重建 `proxy-groups` 时，**名字不冲突的订阅组会原样保留**（成员清洗成
「本配置里真实存在的名字」，动态收编组为空时塞 `REJECT` 防直连泄漏）。
理由只有一个：订阅可能把节点的 `dialer-proxy` 指向自己的组，
而悬空的 `dialer-proxy` 会让内核 `Parse config error` 直接起不来（[坑 28](troubleshooting.md)）。

覆盖 `proxy-groups` 之后还会再扫一遍所有节点的 `dialer-proxy`：指向不存在的名字时
改指 `前置-亚洲`，连 `前置-亚洲` 都没建就删掉该字段 —— 宁可退回本机直连，
也不留一条让内核起不来的引用。开关是顶部的 `keepSubGroups`。

---

## 九层反截胡规则优先级与规则集分工

`getRules()` 严格按以下 9 层顺序排列，由 `build-flclash.js` 在每次构建期执行防遮蔽断言：

1. **局域网回环与 SSH 22 直连**：`GEOIP,LAN` / `private.mrs` / `lancidr` / `DST-PORT,22,DIRECT`（最高优先级，绝不被 TUN 或非中国顶级域名截胡）。
2. **协议防漏与 IPv6 快速回退闸门**：阻断 `UDP 443`（QUIC 1ms 退回 TCP 443）、可选 11 条内联 WebRTC STUN 阻断、Anthropic `2607:6bc0::/32 REJECT`（开启 `geminiToResidential` 时同步追加 Google IPv6 段快速 `REJECT`）。
3. **应用级进程 / 包名分流**：内置 **23 条**进程与包名规则（Claude / ChatGPT / Codex 11 条锁住宅；Gemini / Antigravity / Devin 6 条锁 `AI` 或随开关切住宅；Cue / Wise / Twitter 等 6 条锁 `US`）+ `applications` 直连工具集。
4. **Claude + OpenAI（ChatGPT / Codex）同源护盾**：桌面 `IP-ASN,399358` + `160.79.104.0/21` + 可选 `aiStaticToAI` + 本地即时生效 `ai-strict.list` + MetaCubeX `anthropic.mrs` + `openai.mrs` + `residential.list`（有家宽/独享节点走 `住宅出口`，纯机场 `enabled: false` 时自动走 `AI` 组）。
5. **Gemini + Google AI 全链路同源护盾**：抢在广告拦截、国内 `cn` 与 `directExtra`（及任何个人后置国别 TLD 直连规则）之前，将本地 `gemini.list`（含多国 Google 区域后缀）+ MetaCubeX `google-deepmind.mrs` + `ai.yaml` (`forAI`) + `google.mrs` + `googleip.mrs` + 窄 TUN Google IPv4 网段全部统一送入无 `HK`/无 `OT` 的 `AI` 组（或随 `geminiToResidential: true` 原子切换至 `住宅出口`）。
6. **恶意关键词与广告拦截**：`adobe.io` (`REJECT`) + MetaCubeX `category-ads-all.mrs` (`ADS_FILTER`) —— 排在三大 AI 之后防误杀遥测验证，排在国内直连与海外泛域名之前确保真正生效。
7. **国内直连与 Apple 省流**：`cn.mrs` / `GEOSITE,cn` / `direct-extra.list`（仅保留通用国内直连补充，不硬编码 `.co.jp` 等海外国别后缀）/ `apple.mrs` / `icloud.mrs` / `cncidr` / `GEOIP,CN`。
8. **专项服务策略组**：`nsfw.list` (`NSFW`) / `github.mrs` / `onedrive.mrs` / `telegram.mrs` / `telegramcidr`（排在海外泛规则之前，不再被全局规则截胡，且零 `IP-ASN` 移动端不卡死）。
9. **海外通用代理与总闸兜底**：`geolocation-!cn.mrs` (`proxy`) / `gfw.mrs` / `tld-!cn.mrs` (`tld-not-cn`) / `MATCH,CATCH`。

### 三个 AI 本地规则集为什么分开维护

一条 `RULE-SET` 只能指向一个策略组，且必须满足不同计费模式下的精细路由诉求：

| 本地文件 | 上游 `.mrs` 搭档 | 默认目标组 | 职责边界 |
| --- | --- | --- | --- |
| `ruleset/ai-strict.list` | `anthropic.mrs` + `openai.mrs` | `住宅出口`（无家宽时自动走 `AI`） | Claude / ChatGPT / Codex / Sora 核心主站、API、Azure Blob 产物、Turnstile/Arkose/Auth0/WorkOS/Persona/Stripe 及前端遥测（纯 `DOMAIN`/`DOMAIN-SUFFIX`，100% 零双 IP） |
| `ruleset/gemini.list` | `google-deepmind.mrs` + `google.mrs` + `googleip.mrs` | `AI`（`geminiToResidential: true` 时切 `住宅出口`） | Gemini / AI Studio / NotebookLM / Jules / DeepMind / Google 账号鉴权 / 多国 `google.*` 后缀 / `googleapis` / `gstatic`（纯 `DOMAIN`/`DOMAIN-SUFFIX`，既防香港/俄罗斯 403，又默认替按量家宽省流） |
| `ruleset/ai.yaml` | — | `AI`（`allAI: true` 时切 `住宅出口`） | 宽泛关键词/正则与第三方 AI 工具（Cursor / Windsurf / Codeium / Perplexity / Poe / HuggingFace / OpenRouter 等） |

---

## 文件结构

```text
README.md                 仓库首页：快速开始 + 文档导航（详细内容都在 docs/）
package.json              零依赖 Node 22+ 统一维护脚本入口（test / build / scan / sync:sensitive）
docs/                     分项文档：配置 / 流量入口 / 客户端 / 踩坑 / 验证 / 防漏安全
scripts/                  运维与安全护栏（兼容 Node 22+ --experimental-strip-types 与 Bun）
├── scan-sensitive.mjs              全仓文件 + 提交历史敏感值与本机 /Users/ 私人路径扫描
├── sync-sensitive.mjs              从本地凭据（含一行串解析）与白名单生成 .sensitive-patterns
├── check-artifact-sync.ts          校验 flclash.js 构建指纹与 smart.js 严格同步
├── check-groups.ts                 订阅配置组环、悬空引用与空组静态体检
├── clear-system-proxy.ts           窄 TUN 下智能清理死系统代理（保留在用客户端监听口）
├── local.clear-system-proxy.plist  launchd 定时巡检模板（安装时替换 __REPO_ROOT__）
├── quit-clash-party.ts             毫秒级 pgrep 四层彻底退出 Clash Party 并清理出口
├── pf-killswitch.ts                macOS PF 物理网卡级 fail-closed 防直连泄漏工具
└── lib-yaml.ts                     零依赖跨运行时（Bun / Node 系统 libyaml）YAML 1.2 解析器
.githooks/                pre-commit（敏感信息 + 产物同步）/ commit-msg 本地提交拦截
.github/workflows/
├── guard.yml             CI 全历史敏感信息扫描 + 构建契约自检 + 产物同步 + claude-guard 自测
└── pages.yml             GitHub Pages 自动部署在线可视化配置器
smart.js                  主覆写脚本：策略组、跨项依赖联动与 9 层分流规则引擎
flclash.js                FlClash 单文件覆写（占位符版，由 build-flclash.js 生成，勿手改）
build-flclash.js          生成器 + 沙箱首条命中契约自检 + 配置器同源校验
flclash-credentials.json  私有凭据（.gitignore 排除，生成手机私有版用）
flclash-private.js        生成的手机私有版（.gitignore 排除）
tools/
└── smart-configurator.html  零依赖离线/在线单文件可视化配置器（默认禁止节点密码明文落盘 localStorage）
ruleset/                  本仓库即时生效的 8 份轻量清单（大体积规则统一走 MetaCubeX .mrs 二进制源）
├── ai-strict.list        Claude / OpenAI 精确域名 → 住宅出口
├── gemini.list           Gemini / Google AI 与同源鉴权静态域名 → AI（可选切住宅出口）
├── ai.yaml               泛 AI 工具与宽泛规则（forAI）→ AI
├── residential.list      非 AI 的高风控账号/支付域名 → 住宅出口
├── direct-extra.list     补充直连域名
├── webrtc-guard.list     WebRTC/STUN 探测阻断基准清单（与 smart.js 内联数组构建期逐条比对）
├── nsfw.list             NSFW 专项规则 → NSFW 组
└── empty.list            FlClash 占位空集（兜底订阅残留未知 rule-provider 引用）
residential.example.yaml  住宅节点 +proxies 本地覆写模板
x-smart.example.yaml      x-smart 自定义配置完整示例模板
PAC.js                    系统代理 PAC 按需分流脚本（同步覆盖 Claude / GPT / Gemini）
rules.module              iOS Shadowrocket 通用补充模块
assets/                   策略组国旗图标与架构 SVG 图表
claude-guard/             Claude Code 启动守卫 + 环境体检（详见 claude-guard/README.md）
```
