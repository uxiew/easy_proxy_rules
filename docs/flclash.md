# FlClash（Android）与构建产物

手机端单文件覆写的生成、安装、构建期自检，以及手机独有的差异与陷阱。

> ← [文档索引](README.md) · [仓库首页](../README.md)
>
> 想把**桌面端**从 Clash Party 换成 FlClash？先看 [替换实测](clash-party-vs-flclash.md)：
> 配置能过内核校验，但 7865 住宅口与路径正则进程规则会丢。

---

## Android：FlClash / v2rayNG

两者内核完全不同，决定了一个能用、一个用不了：

|                     | FlClash                      | v2rayNG                                |
| ------------------- | ---------------------------- | -------------------------------------- |
| 内核                  | **mihomo**（和 Clash Party 同款） | Xray / v2fly                           |
| Clash YAML          | ✅ 订阅、内置编辑器、覆写脚本              | ❌ 完全不认                                 |
| 策略组 / rule-provider | ✅                            | ❌ 没有这个概念                               |
| `dialer-proxy` 链式   | ✅                            | 只能手写 Xray JSON 的 `sockopt.dialerProxy` |

**FlClash（推荐）** 用 [`flclash.js`](../flclash.js) —— **与桌面端同一份 smart.js 全量逻辑**：  
FlClash 没有覆写链（不能 script + YAML 叠加），所以用构建脚本把「配置 + smart.js 全文」  
拼成单文件，组/规则和 Clash Party 完全一致（AUTO/AI/前置-亚洲/住宅出口/AI 走住宅/国内直连/占位节点清洗）。

生成与安装（任选一种方式）：

### 方式一：浏览器可视化一键合成（免装 Node.js，推荐快速上手）

1. 打开在线 [**smart.js 可视化配置器**](https://uxiew.github.io/easy_proxy_rules/) 或本地 [`tools/smart-configurator.html`](../tools/smart-configurator.html)（电脑配好后也可点顶部「二维码导入」生成 `#cfg=` 同步码，手机扫码直接恢复整套参数）；
2. 预设选「**手机端 FlClash 单文件**」（或将运行平台切为 `flclash`），粘贴家宽节点串并核对右侧联动诊断无误；
3. 在导出面板切换到「**单文件完整覆写 (.js)**」（或在「连接本地 Clash」弹窗底部点下载单文件 `.js`），直接复制或下载 `flclash-private.js`；
4. FlClash → 工具 → 覆写 → 新建 → 类型「脚本」→ 粘贴并对订阅启用，开启 TUN。

### 方式二：本地命令行构建（带 `vm` 首条命中模拟与构建期全量自检）

1. 配置写进 `flclash-credentials.json`（`.gitignore` 已排除）—— 键名与桌面端 `x-smart`
   **完全一样**，住宅节点就是 `residential.nodes`，没有第二套凭据格式：

   ```json
   {
     "config": {
       "mode": "flclash",
       "residential": {
         "enabled": true,
         "nodes": [
           "203.0.113.10:7012:user:pass#🏠IP-US",
           { "name": "🏠IP-SG", "type": "socks5", "server": "198.51.100.20", "port": 1080, "username": "...", "password": "..." }
         ]
       }
     }
   }
   ```
   （若无家宽/独享节点，只需填 `"residential": { "enabled": false }` 即可生成纯机场版 FlClash 覆写脚本。）

   `nodes` 的每一项既可以是对象，也可以直接是服务商给的一行串 —— 与桌面端
   `x-smart.residential.nodes` **完全同源**：运行期用 `smart.js` 的 `parseProxyNode` 解析，
   构建时用同一个函数做前置校验（解析不了的节点会指名报错，不会带着坏节点出产物）。
   支持 `http://` / `https://` / `socks5://` / `socks5h://` / `host:port:user:pass` /
   `host:port`，末尾 `#名字` 指定节点名。详见
   [配置项 → 节点可以只贴一行串](custom-config.md#节点可以只贴一行串)。

   构建时整段 `config` 会变成**产物文件顶部的 `USER_CONFIG`**（重新构建不会丢；直接改产物里的
   `USER_CONFIG` 会被下次构建覆盖）。`mode` 不写也默认 `"flclash"`；`upstream` 不写 =
   默认 `fill`（住宅经机场跳板，人在国内必须这样，直连海外网关会被墙）。键表见
   [自定义配置](custom-config.md)。

   只有 `primary` 那台会进「住宅出口」，其余节点注入后**只作备用**（`pinOnly: true`）——
   主力挂了是 `REJECT`，不会自动切到备用 IP。`primary` 留空 = 锁第一台。
   `type` 按服务商给的协议填（HTTP 代理写 `http`，SOCKS5 才写 `socks5`），不写默认 `http`。
   旧的顶层写法（`{ "primary": ..., "nodes": [...] }`）仍能用，构建时自动折进 `config.residential`。
2. `node build-flclash.js` → 得到 `flclash-private.js`（配置写在文件顶部）
3. 全文复制 → FlClash → 工具 → 覆写 → 新建 → 类型「脚本」→ 粘贴
4. 对订阅启用该覆写 → 开 TUN

> 在手机上登录使用 Claude App 前，务必核对系统级 VPN Kill Switch、关闭「私人 DNS」、WebView 分应用及 SIM 卡/后台刷新边界，详见 [客户端接入与防封注意事项](clients.md)。

**smart.js 改动后必须重新生成**（`node build-flclash.js`）并重新粘贴到手机，否则手机跑的还是旧逻辑。  
生成器头部注释有提醒；`flclash.js`（占位符版）也会一并重新生成提交，方便对照。

> `flclash.js` 占位符版的 `USER_CONFIG` 里 `residential.enabled = 'auto'`、节点是占位符
> （端口 0，不会被注入）→ 判定成「没有家宽」→ 不建住宅链、AI 规则改投 `AI` 组，粘上去就能用。
> 把 `nodes` 填成真的即可走完整住宅链，和桌面端同一条配置。

> **手机上「指定某个 App 走某个组」**：`listeners` 在 FlClash 模式会被跳过（手机没有自填代理端口这条路），  
> 用 `appProxy.processes` 写**包名**，例如 `processes: { US: ['org.telegram.messenger'] }`
> （旧的 `{ value, proxy }` 数组写法也兼容）。  
> 详见 [应用级分流](traffic-entry.md#应用级分流指定应用走指定组)。最外层「哪些 App 进 VPN」由 FlClash 的「应用」页控制。
>
> **手机端没有 `listeners`，所以「固定走某台自备节点」有两条路**：
> 1. **规则落点直接写节点名**（推荐，粒度到 App）：
>    `appProxy.processes: { '🏠IP-US-AT&T': ['net.quetta.browser'] }` →
>    `PROCESS-NAME,net.quetta.browser,🏠IP-US-AT&T`。内核接受节点名作规则落点（`mihomo -t` 实测通过），
>    构建自检也会校验该节点确实注入到 `proxies`。
> 2. 把这台的**完整名字**写进 `residential.primary`（`pinOnly` 默认 true，组内只剩它），
>    规则/进程指向 `住宅出口` —— 但这会把 AI 也一起改到那台，一般只在「整台设备就一台家宽」时用。
>
> 之所以需要第 1 条：住宅节点被 `getFilterMatchedNodes` 排除在所有地区组之外（防自动择优烧流量），
> 所以手机端靠 `US` 组永远选不中它。

生成的文件**顶部自带构建元信息**，拿到任何一份 flclash 配置，看头部就知道它对应哪一版逻辑：

```
 * 构建时间    : <每次构建自动生成>
 * 源文件      : smart.js  sha256:<当前源指纹>  <行数> 行 / <字节数> 字节
 * 源码提交    : <构建时的 git HEAD>
 * 构建命令    : node build-flclash.js
 * 住宅节点    : （未配置）AI 走 AI 组
```

`flclash.js`（占位符版）与 `flclash-private.js`（私有版）的 `sha256` 指纹**必定相同**——
两者只在顶部配置段不同（私有版会显示真实 `server:port`，那是整个文件里唯一含凭据的地方），
`smart.js` 全文完全一样。具体数值以实际文件头部为准，不在文档里写死。

**头部是刻意分开的两种密度**：

| 产物 | 头部 | 理由 |
| --- | --- | --- |
| `flclash.js`（公开） | 完整说明 + 键表 + 默认值注释 + 运行须知 | 给别人照着自己改 |
| `flclash-private.js`（私有） | **8 行**：谁 / 哪一版 / 锁哪台 / 怎么装 / 别用全局模式 | 手机上翻文件不方便，几十行注释会把 `USER_CONFIG` 埋掉；要查细节看文档 |

私有版的结构就是：`/* 8 行横幅 */` → `// ===== 配置（唯一可改处）=====` → `USER_CONFIG` →
`// ===== 配置结束，以下是 smart.js 逻辑 =====`。想加说明请写进文档，别往产物头部堆。

`sha256` 是**源指纹**：同一份 `smart.js` 生成的两份产物指纹必须一致；手机上贴的版本与仓库里
`flclash.js` 的指纹对不上，就说明该重新生成并粘贴了。

同一份头部还会列出「手机端跳过了哪些桌面专属项」和「全局模式的坑」，  
所以不需要再回头翻文档就能判断这份脚本是不是最新的。


---

## 构建期自检：不合格就不落盘

`node build-flclash.js` 先在内存里生成产物，再**用 `vm` 真的跑一遍**这个脚本，检查最终形态；
任何一条不过就 `exit 1`，**一个文件都不写出**——避免坏产物覆盖上一版可用的文件。

| 检查 | 防的事故 |
| --- | --- |
| 每条规则的落点都在组名 / 内置策略里 | 悬空组名 → 内核拒载整份配置（`proxy not found`） |
| `RULE-SET` 引用的 provider 都存在 | `not found rule-set` |
| 最后一条是 `MATCH` 兜底、规则数 ≥ 40 | 规则集丢失 / 只拉到半截 |
| `MUST_NOT_DIRECT` 里的域名首条命中不得是 `DIRECT` | 改个直连名单把 Claude 弄断网（`claude.ai`、`challenges.cloudflare.com`、`chatgpt.com`、`gemini.google.com`、`raw.githubusercontent.com`） |
| 国内直连（`GEOSITE,cn` / `GEOIP,CN`）排在 `forAI` 之前 | 国内站被 AI 组接走、烧流量 |
| 住宅组不含 `AI`、前置组不含 `DIRECT` | 住宅出口退化成「能切机场 IP 的普通组」、跳板被拆 |
| 占位符版不得生成「住宅出口」 | 公共版粘到手机上 AI 全被 `REJECT` |
| 规则集条目数不低于下限（约当前 70%） | 清单被清空 / 截断 |
| `ai-strict.list` 必须覆盖四个关键域名 | 漏一条就整类流量走机场 |
| `AUTO` / `AI` 覆盖全部地区组，且顺序符合 `REGION_GROUPS.order` | 只串几个国家、其余丢进 `OT` 混选 → 出口国家漂移 |
| 新加的地区组必须同时写进 `REGION_GROUPS.order` | 顺序断言查不出它被漏掉 |
| 进程规则落点 / 策略组名不得含首尾空格 | 映射键写成 `US ` → 内核按字面找不到组名，拒载整份配置 |

地区清单由 `smart.js` 导出的 `REGION_GROUPS` 派生，构建脚本里**不再手抄一份**——
两处各维护一份的话，加地区组时漏改一处，断言就会拿旧名单核对新结构，要么误报、
要么静默放过真正的漂移。详见 [国家优先](architecture.md#国家优先regionpriority)。

## 提交前：产物同步检查

`flclash.js` 是**已入库**的构建产物，别人会直接参考它。为避免「改了 `smart.js` 忘了重建」
让它长期落后，`pre-commit` 会在本次提交碰到 `smart.js` / `build-flclash.js` / `ruleset/` 时
比对指纹（`smart.js` 当前的 sha256 与 `flclash.js` 头部记录的那一行）：

```text
✗ flclash.js 与 smart.js 不同步：
  smart.js 当前指纹  : 1b7828d2681f
  flclash.js 记录的是 : 35b1a9765790
  处理：node build-flclash.js && git add flclash.js
```

指纹不匹配就拒绝提交。也可以手动跑：

```bash
node --experimental-strip-types scripts/check-artifact-sync.ts
```

> 检查只比对指纹、不重新构建：构建会写入时间戳与 commit，每次都不同，
> 重新构建必然产生无意义的 diff。

失败长这样（**一个文件都不会写**，上一版产物还在）：

```text
✗ 构建自检失败，未写出任何产物：
  - [flclash.js（占位符版）] 第 12 条规则落点不在组名里：RULE-SET,aiStrict,住宅出口X
  - [flclash-private.js（私有版）] 占位符版不得生成「住宅出口」
```

断言做的是**首条命中模拟**（展开本地 `.list` 按顺序匹配），所以改规则顺序也能测出来。
负向验证过：把 `ai-strict.list` 里的 `claude.ai` 注释掉，或把某条规则落点改成不存在的组名，
构建都会直接失败并列出具体原因。

---

## FlClash 模式：只改路由与 DNS 上游

**FlClash 模式只改路由 + DNS 上游，不动系统级配置**（配置项 `mode: 'flclash'`）。  
手机上内核跑在 App 的 VPN 服务里，监听端口 / IPv6 策略都由 App 统一管，脚本再覆盖就会打架。


### 桌面 / 手机配置差异

| 项                                 | 桌面端      | 手机端             | 原因                                          |
| --------------------------------- | -------- | --------------- | ------------------------------------------- |
| `dns.listen`（`0.0.0.0:1053`）      | 覆盖       | **跳过**          | 会和 FlClash 自己的 DNS/TUN 抢端口                  |
| `dns` 上游                          | IP 型 DoH | **也换 IP 型 DoH** | 订阅自带的是明文 UDP 53，在阻断 UDP 53 的网络里会整体失效（见 [坑 15](troubleshooting.md)） |
| `listeners`（7865 专用口）             | 开启       | **跳过**          | 手机上没有 Proxifier/Claude Code，白多一个失败点         |
| `ipv6: false` / `domain-strategy` | 设置       | **跳过**          | 交给 App，避免 IPv6-only 网络下出问题                  |
| `IP-ASN` 规则                       | 保留       | **跳过**          | 需要 ASN 数据库，手机上没有会让内核启动卡 75 秒（见 [坑 13](troubleshooting.md)）         |

手机端 DNS 只做三件事：`enhanced-mode` 保持 fake-ip、上游换成 IP 型 DoH、补上 `fake-ip-filter`（含 `geosite:cn`），**绝不写 `listen`**——确保节点域名（如 `node-a.example.com`）走加密 DoH 解析，避免明文 `UDP 53` 阻断导致失效（详见 [坑 15](troubleshooting.md)）。


## 全局模式是陷阱

它走内核自建的 `GLOBAL` 组，第一个成员固定是 `DIRECT`。  
实测新配置启动后 `GLOBAL.now = DIRECT`，也就是说**切全局 = 全部直连，真实 IP 直接暴露**。  
要用全局模式，先在代理页把 `GLOBAL` 手动选成「住宅出口」；更推荐直接用规则模式  
（末尾 `MATCH, CATCH` 已经兜住所有流量，`CATCH` 默认成员是 `AUTO`）。详见 [坑 16](troubleshooting.md)。


## ChatGPT App 报「网络配置问题 / 非预期的 SSL 证书」

先看「住宅出口」当前选中什么。  
如果显示 `REJECT`，说明默认选中项没生效（旧版脚本，或桌面端那种没有 `store-selected` 的客户端）。  
内核层面这个错误是「TLS 握手中被 10ms 掐断」，不是证书被中间人：

```bash
# 桌面端复现/验证：now=REJECT 时必然 000
curl -s -m 20 -x http://127.0.0.1:7890 -o /dev/null -w "%{http_code}\n" https://chatgpt.com/
```

现版本 `flclash-private.js` 把 `住宅出口` 锁成注入的**主节点**（`primary`）+ `REJECT`，
其余住宅节点只在配置里备用、不进组，重新粘贴即可。


## 为什么改成全量规则而非订阅自带规则

订阅自带规则往往把 `github.com`/`x.com` 路由到订阅自己的策略组（如某订阅自带组），
该组的「自动选择」依赖订阅给的成员列表——订阅侧一坏（比如 url-test 选中
占位节点）手机就跟着全挂。全量重建后这些域名走 `proxy`（`geolocation-!cn.mrs`）与 `github.mrs → AUTO`（真节点，
占位节点已剔），和电脑端行为一致。


## 代理页看不到 GLOBAL / 全局组

**手机上代理页看不到「GLOBAL / 全局」组，是正常的。** `GLOBAL` 是内核自建的策略组，  
不是配置里的组；FlClash 把「全局」做成一个模式开关，规则模式下不渲染它。  
手机上看到的 `住宅出口 / 前置-亚洲 / AUTO / AI / …` 就是全部，不缺东西。  
另注意规则集名称（如 `proxy` 或旧版 `forGlobal`）走的是 `AUTO` 组，和内核自建 `GLOBAL` 组无关，见 [坑 17](troubleshooting.md)。


## 附：为什么不用 v2rayNG

**v2rayNG** 只能做「订阅 + 域名/IP 分流 + 分应用」，做不到 AI 走住宅——  
Xray 没有策略组和 `dialer-proxy` 的 UI，硬做要手写完整 JSON 且没有自动切换，不值得。

`7865` 等 `appProxy.ports` 专用端口仅用于桌面端（Proxifier / Claude Code）；在 `mode: 'flclash'` 下脚本会自动跳过 `listeners`，手机端无需额外配置关闭。
