# 自定义配置（`x-smart` / `USER_CONFIG`）

`smart.js` 第 0 部分的每个开关都能从外面覆盖，**不用改脚本本身**。一套键名，两个入口。

> ← [文档索引](README.md) · [仓库首页](../README.md)

---

## 第 0 部分长什么样

只有两个对象，默认值和你的覆盖彻底分开：

```js
const DEFAULT_CONFIG = { ... };   // 全部默认值，键名与 x-smart 完全一致（一般不用改）
const USER_CONFIG = {};           // 你的覆盖项，只写要改的键
```

`DEFAULT_CONFIG` 是**唯一**的默认值来源。打包成 `flclash.js` 时，`USER_CONFIG` 会被写到
**文件最顶部**（打开就能改），`DEFAULT_CONFIG` 的快照以注释形式跟在后面。

## 可视化配置与两个代码入口

不想手写 YAML / JSON 时，直接访问在线版 [**smart.js 可视化配置器**](https://uxiew.github.io/easy_proxy_rules/)（纯浏览器本地运行，零后台上传），或用浏览器打开仓库内置离线单文件 [`tools/smart-configurator.html`](../tools/smart-configurator.html)：

- **四种导出与免 Node 单文件合成**：支持一键导出最小差异的 `x-smart` YAML、`flclash-credentials.json`、顶层 `USER_CONFIG`，以及在浏览器内直接拼装完整的单文件覆写脚本（`flclash-private.js` / `smart-custom.js`，无需安装 Node.js）；
- **连接本地 Clash 内核**：直连本地 External Controller（`127.0.0.1:9090` / `9097` 等），实时读取内核版本、运行模式、TUN 状态与已加载节点，点击任意节点即可一键锁定为 `residential.primary`，并支持一键切回 `Rule` 模式、重载配置或通过 `clash://` / `flclash://` / `mihomo://` 唤起客户端导入订阅；
- **纯本地离线二维码导入与跨设备同步**：内置零外部请求 ISO/IEC 18004 UTF-8 SVG 二维码引擎，支持 `#cfg=` 配置快照扫码跨设备同步（可勾选脱敏密码）、客户端订阅导入二维码与单台自备家宽节点二维码。

| 入口 | 用在哪 | 优先级 | 模板 |
| --- | --- | --- | --- |
| 覆写 YAML 的 `x-smart:` | 桌面端（Clash Party），推荐 | 最高 | [`x-smart.example.yaml`](../x-smart.example.yaml) |
| `USER_CONFIG` | 手机（构建时注入）/ 单文件脚本 | 最低 | 见下文 |

后面覆盖前面。合并规则按 JS 直觉来：**对象逐字段合并，数组追加（按身份去重，同名原位覆盖）**，
只写要改的那一项就行，不用把默认值抄一遍。两个入口都是可选的，不写就用 `DEFAULT_CONFIG`。

数组的四种写法：

| 想要 | 写法 | 结果 |
| --- | --- | --- |
| 加一条（推荐按组） | `processes: { US: ['com.example.app'] }` | 内置默认 23 条不动，US 组末尾补 1 条 |
| 加一条（旧写法） | `processes: [{ value: 'com.example.app', proxy: 'US' }]` | 同上，兼容存量覆写 |
| 改默认那条 | 只写要改的字段：`{ name: 'residential-in', proxy: 'US' }` | 按身份找到默认项，逐字段覆盖，没写的 `port` 等自动保留 |
| 删默认那条 | `processes: [{ value: 'com.whatsapp', remove: true }]` | 从默认值里摘掉；字符串数组写 `{ remove: 'DOMAIN-SUFFIX,xxx' }` |
| 只留自己的 | `processes: { mode: 'replace', items: [...] }` | 整份替换（显式追加也可用 `mode: 'append'`） |

![数组怎么合并](../assets/diagrams/config-merge.svg)

「身份」怎么定：对象看 `type` + `value`／`name`／`port`（`processes` 因此不会把包名规则和路径正则
混为一条，`ports` 只认 `name`），字符串数组看字符串本身。
**顺序敏感特例**：`regionPriority.targets.AUTO` 与 `AI` 的语义就是国家优先级顺序，因此直接写普通数组（如 `AI: ['US', 'JP']`）即按**新顺序整体替换**；若只想从默认列表删某国仍可写 `[{ remove: 'TW' }]`。

### `processes` 合并的四个边界（实测确认）

| 写法 | 结果 | 说明 |
| --- | --- | --- |
| `processes: {}` | **内置默认 23 条全部保留** | 空映射归一化为「追加 0 项」，幂等，不清空 |
| `processes: []` | 同上 | 空数组同样是「追加 0 项」 |
| `processes: { mode: 'replace', items: {} }` | **清空（0 条）** | 唯一的清空路径；`items` 也支持按组映射 |
| `processes: ['com.foo']`（旧写法纯字符串） | **整条被忽略并告警** | 默认项是对象数组，所以数组补丁只接受对象；映射写法里字符串才合法 |

其他要点：

- **身份不含 `proxy`**：`type|value` 相同就是同一条。所以 `processes: { US: ['com.whatsapp'] }`
  会把默认的 `com.whatsapp → 住宅出口` **原地改成 US**，不会新增第二条；这是「按身份原位覆盖」
  的预期行为，不是 bug。
- **同一个 `value` 配不同 `type` 是两条独立规则**：例如 `uid` 与 `path-regex` 身份不同，
  分别生成 `UID,...` 与 `PROCESS-PATH-REGEX,...`，不会互相覆盖。
- **组名不加白名单**：键写成 `US `（带尾空格）或 `XXX`（不存在的组），会原样生成
  `PROCESS-NAME,xxx,US ` 这类落点，内核加载时报 `proxy not found` 并拒载整份配置。
  写映射键时务必与策略组名逐字一致（`住宅出口` / `AI` / `US` / 内置 `DIRECT` 等）。
  - 不存在的组名：`node build-flclash.js` 的「悬空落点」检查会拦住。
  - **带尾空格的组名**：曾因落点比对时统一 `trim` 而被漏过，现已补专门的进程规则空格检查，
    构建自检同样会拦下并提示检查映射键。桌面端用 `x-smart` 时没有构建自检，需自己核对。
- **落点也可以直接写节点名**（不只是组名）：`processes: { '🏠IP-US-AT&T': ['net.quetta.browser'] }`
  会生成 `PROCESS-NAME,net.quetta.browser,🏠IP-US-AT&T`。内核实测接受节点名作规则落点
  （`mihomo -t` 通过），这是**把某个 App 钉死在某台自备住宅节点上**的唯一办法 ——
  住宅节点被排除在所有地区组之外，靠 `US` 组选不中它；手机端又没有 `listeners` 可用。
  构建自检仍然校验该节点确实存在于 `proxies`（名字拼错 / 凭据串解析失败会直接报
  「悬空落点 ……（节点未注入？检查 residential.nodes）」）。
- **删除可按身份或按值**：映射里写 `{ value: 'com.whatsapp', remove: true }` 或
  `{ remove: 'com.whatsapp' }` 都能摘掉默认项，两种写法等价。
- **两种写法可混用**：`USER_CONFIG` 用旧数组、`x-smart` 用新映射时，两层依次叠加，
  后一层按身份覆盖前一层。

> 桌面端为什么推荐 `x-smart`：`smart.js` 通常是**远程覆写**，改本地文件下次更新就被覆盖；
> 而 `x-smart` 写在你自己那个本地 YAML 里，跟着订阅走、不跟着脚本走。
>
> 手机端没有覆写链，`flclash-credentials.json` 的 `config` 段会在构建时**变成文件顶部的
> `USER_CONFIG`** —— 名字只有这一个，两端读的是同一个对象，不用记两套。

## 桌面端：写在覆写 YAML 里

放在**任意一个排在 `smart.js` 之前**的覆写 YAML（纯机场用户填 `enabled: false` 即可，有家宽或独享 VPS 按需填节点）：

```yaml
x-smart:                 # ← 不要写 +x-smart
  residential:
    enabled: true        # 纯机场无家宽时改为 false，下方节点无需填写
    # 自备任意国家家宽或独享 VPS（primary 留空自动锁首台，跳板自动按地区匹配 前置-亚洲 / 前置-美洲 / 前置-欧洲）：
    nodes:
      - '203.0.113.10:7012:u:p#🏠IP-US'
      # - { name: 'My-Clean-VPS-DE', type: ss, server: 198.51.100.20, port: 8388, cipher: aes-128-gcm, password: p }
    # upstream 默认 region: 'auto' + inject: 'fill'；人在国内直连海外网关会被墙，勿写 strip
  keepSubGroups: true
```

两个必须知道的点：

- **不能带 `+`**：Clash Party 的 `deepMerge` 只对**数组**认 `+` 前缀（`+proxies` / `+rules`），
  写 `+x-smart` 会得到一个叫「+x-smart」的键，脚本读不到。
- **顺序**：YAML 排在 `smart.js` 后面时脚本已经跑完，读不到这份配置 ——
  在面板里把它拖到 `smart.js` 之上。

## 手机端：写在 `flclash-credentials.json` 里

节点凭据和各项目配置用**同一个 `config` 对象**（不限国家与节点类型），构建时整段变成文件顶部的 `USER_CONFIG`：

```json
{
  "config": {
    "mode": "flclash",
    "residential": {
      "nodes": [
        "203.0.113.10:7012:u:p#🏠IP-US",
        { "name": "🏠IP-SG", "type": "socks5", "server": "198.51.100.20",
          "port": 1080, "username": "u", "password": "p" }
      ]
    }
  }
}
```

`nodes` 里同样可以只贴一行串（JSON 里就是字符串元素），解析逻辑与桌面端共用同一个
`parseProxyNode`；**构建时会先解析一遍**，解析不了就指名报错并停止出产物，
不会带着坏节点送你到手机上。

- `mode` 不用写，构建时默认就是 `"flclash"`；写了别的值（`"clash"`）会照办。
- `nodes` 里的 `type` 按服务商给的协议填（HTTP 代理写 `http`，SOCKS5 才写 `socks5`），
  不写默认 `http`。多写几台只作备用：**只有 `primary` 那台进组**，主力挂了是 `REJECT`。
- `upstream` 不用写：默认 `fill`（住宅流量经机场跳板）——人在国内必须这样，
  直连海外网关会被墙（见 [troubleshooting 坑 32](troubleshooting.md)）。
- 桌面端也可以把节点写在 `x-smart.residential.nodes`（同一个键，见上面的桌面示例）。
- 旧的顶层写法（`{ "primary": ..., "nodes": [...] }`）仍然能用，构建时会自动折进
  `config.residential` 并提示一次。

**不带 `build-flclash.js`、直接 paste 单文件脚本**：改文件顶部的 `USER_CONFIG` 即可，
键名一模一样。手机端每次重新构建会覆盖它 —— 长期使用请写进 `flclash-credentials.json`。

### 节点可以只贴「一行串」

服务商后台通常给一串 `host:port:user:pass`，不必手拆成四个字段 —— `nodes` 的每一项
既可以是对象，也可以直接是字符串：

```yaml
x-smart:
  residential:
    nodes:
      - 'gw.nobleproxy.com:12345:npn0lycspa:你的密码'        # 冒号分隔串，按 http
      - 'socks5://user:pass@1.2.3.4:7012'                    # 协议://账号@地址:端口
      - 'https://user:pass@gate.example.com:443'             # = http + tls
      - 'socks5:disp.example.com:8001:user:pass'             # 冒号串 + 协议前缀（见下）
      - '203.0.113.10:8080'                                  # 无认证
      - 'gw.nobleproxy.com:12345:user:pass#🏠US-Noble'        # # 后面是节点名
```

识别规则：

| 写法 | 结果 |
| --- | --- |
| `scheme://user:pass@host:port` | `scheme` 取 `http` / `https` / `socks5` / `socks5h`，`https` 自动加 `tls: true` |
| `host:port:user:pass` | 按 `http` 处理（服务商后台最常见的导出格式） |
| `scheme:host:port:user:pass` | 冒号串自带协议，`scheme` 同上一行；**必须写到 5 段以上**，否则首段会被当成主机名 |
| `host:port:user` | 只有用户名 |
| `host:port` | 无认证 |
| `user:pass@host:port` | 省略协议，按 `http` |
| 末尾 `#名字` | 指定节点名（不写则自动起 `🏠IP-<host>`，同名自动加端口后缀） |

几点要注意：

- **自备节点与 `primary` 锁定节点自动防环隔离**：不仅名字命中 `nodePattern`（`🏠` / `IP-` / `家宽` 等）的节点会从所有普通地区组与前置跳板组排除，任何通过 `residential.nodes` 注入或通过 `residential.primary` 锁定的自建独享 VPS（哪怕名字叫 `My-Clean-VPS-DE`，不含 `🏠`）也会**自动排除出普通地区组与前置跳板组** —— 既杜绝日常流量偷跑耗尽额度，又从根源消除 `节点 → 前置组 → 节点` 的 `dialer-proxy` 自环报错。同时，节点名带上国家标识（如 `US`、`JP`、`SG`、`DE`）还能让 `upstream.region: 'auto'` 自动匹配同洲跳板。
- **冒号串不带协议，默认 `http`**：服务商给的 SOCKS5 端口若照抄成 `host:port:user:pass`，
  会被当 HTTP 用，表现是「TCP 连得上、一握手就 reset」或直接超时。加协议前缀写成
  `socks5:host:port:user:pass`（5 段以上才认，`https:` 会同时带上 `tls`）。
- **端口必须 1-65535**：`123123` 这种（后台示例串常见）会被拒绝并提示，不会静默生成坏节点。
- **多于 4 段只提示不猜**：`host:port:user:pass:session` 这类带尾部标识的写法，第 5 段起
  会被并入密码并打一条提示 —— 含义因服务商而异，猜错了就是认证失败。需要精确控制就写对象。
- **只支持 HTTP / SOCKS5**：`ss:// vmess:// trojan://` 需要额外参数，写了会报错；
  那些走订阅，不走这里。

## 键表

键名和第 0 部分一致（驼峰）。**只有这些键**，写别的会报警。

### `residential`（住宅出口）

| 键 | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| `enabled` | `true` / `false` / `'auto'` | `true` | 三态开关，见 [没有家宽怎么办](configuration.md#没有家宽怎么办residentialenabled-三态开关) |
| `nodes` | 数组 | `[]` | 住宅节点凭据：对象 `{ name, type?, server, port, username, password, … }`，或直接写一行串（见上一节）。两端同一处；`dialer-proxy` 自动补 |
| `primary` | 字符串 | `''` | 锁哪一台（任意国家家宽或自建 VPS 名均可）：先完整匹配、再唯一子串。**写成对象 = 锁定失败 → 只剩 REJECT**。留空且写了 `nodes` = 锁第一台 |
| `pinOnly` | 布尔 | `true` | `true` 只放 `primary` 单台防漂移；动态家宽池或多节点手动切换时设 `false` |
| `pinMiss` | `'reject'` / `'collect'` | `'reject'` | 锁不上时：只剩阻断 / 退回收编 |
| `prefer` | 字符串 | `''` | `pinOnly: false` 时按地区正则把节点排到组首（如 `'US'` 或 `'SG\|JP'`） |
| `aiStrict` | 布尔 | `true` | Claude / OpenAI 双层规则集 + Anthropic IP 段 + 11 条 Claude/ChatGPT/Codex 进程 → 独立出口（`enabled: false` 时自动走 `AI` 组） |
| `geminiToResidential` | 布尔 | `false` | 将 Gemini + Google 账号鉴权 / API / 窄 TUN IPv4 段 + Gemini 客户端/CLI 进程原子切换至独立出口（不限流家宽/VPS 推荐） |
| `allAI` | 布尔 | `false` | 整个泛 AI 规则集 `forAI` 一并走独立出口（自动联动开启 `aiStrict` 与 `geminiToResidential`，按 GB 计费家宽慎开） |
| `escapeToAI` | 布尔 | `false` | 是否把 `AI` 放进住宅出口当手动逃生口 |
| `group` | 字符串 | `'住宅出口'` | 组名（修改后内置 7865 端口与 11 条默认住宅进程落点自动同步迁移；与内置/地区组重名时自动回退） |
| `nodePattern` | 字符串 | `🏠\|IP-\|家宽\|住宅\|静态\|…` | 自动识别订阅自带住宅节点的正则 |
| `upstream.enabled` | 布尔 | `true` | 是否建前置跳板组（设 `false` 时自动联动关闭 `upstream.inject`） |
| `upstream.region` | `'auto'` / `'asia'` / `'americas'` / `'europe'` / `'global'` | `'auto'` | 跳板洲际自适应：默认按出口节点地区自动选同洲机场节点作跳板；单洲机场缺对应洲节点时自动放宽至 `'global'` |
| `upstream.group` | 字符串 | `'前置-亚洲'` | 跳板组名（未手改且无外部预引用时，随 `region` 自动命名为 `前置-亚洲` / `前置-美洲` / `前置-欧洲` / `前置-全球`） |
| `upstream.inject` | `true` / `'fill'` / `'strip'` / `'override'` / `false` | `true`（= `'fill'`） | `dialer-proxy` 怎么处理：默认 `fill` 走前置；`'strip'` 直连网关时若无节点引用前置组会自动跳过建组省测速 |
| `upstream.allowHttp` | 布尔 | `true` | 是否允许给 `type: http` 住宅节点补 `dialer-proxy`（Mihomo v1.19+ 原生支持） |
| `upstream.filter` | 字符串 | 按 `region` 自动生成 | 自定义跳板池节点名正则（显式指定时覆盖 `upstream.region` 预设） |

### `appProxy`（应用级分流）

| 键 | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| `ports` | 数组 | `[{ residential-in, 7865, 住宅出口 }]` | 专用端口：进这个端口跳过规则；仅桌面端（引用某地区组时即使该国暂缺节点也会自动保活回退 `AUTO`） |
| `processes` | **按组映射**（对象） | 内置 **23 条**：`住宅出口` 11 条（Claude / ChatGPT / ChatGPT Atlas / Codex 全路径 + 包名） + `AI` 6 条（Gemini.app / gemini CLI / bard 包名 / Antigravity / agy / devin-cli） + `US` 6 条 | `{ '出口组名': ['包名或进程名', { value, type? }] }`，`type` 可为 `path` / `path-regex` / `name-regex` / `uid`；组名可为内置策略 `DIRECT` |

`ports` 里的 `proxy` 可以写**策略组名**（`AI` / `US` / `住宅出口`）或**节点名**
（`🏠IP-US-AT&T`）。写组名的价值：换出口只改这一行，App 侧不用重新打包。

典型用法是给「按进程分流打不中」的 App 开专用入口。WKWebView / Pake / Tauri 应用
（进程名是系统共享的 `com.apple.WebKit.Networking`）属于这一类，详见
[坑 35](troubleshooting.md#坑-35--wkwebview-应用pake--tauri按进程分流永不命中只能走专用端口)：

```yaml
ports:
  - { name: 'gemini-local', port: 7866, proxy: 'AI' }   # 换出口只改 proxy
```

`processes` 的键是**出口组名**，值是该组的进程列表——`proxy` 只写一次，不再每条重复。
列表项可以是字符串（包名 / 进程名），或 `{ value, type? }` 对象（需要非默认匹配类型时）。

```yaml
processes:
  US:
    - com.myapp.android
    - { value: '^/Applications/MyApp\.app/', type: path-regex }
  住宅出口:
    - com.mybank.android
```

**旧数组写法仍然兼容**（每项自带 `proxy`），存量覆写不会失效。两种写法可混用。

补写是**追加**：只写要加的组 / 条目，默认项不会丢。删默认项仍写
`{ value: 'com.whatsapp', remove: true }`（放在任意数组里即可）；整份替换用
`{ mode: 'replace', items: { US: [...] } }` 或 `items: [{ value, proxy }]`。
同一身份原位覆盖（顺序不变），所以同一进程写在两组时后写的组胜出、不会生成两条重复规则。

同一身份命中默认项时是**逐字段覆盖**，所以 `ports` 只写 `{ name: 'residential-in', proxy: 'US' }`
就能把 7865 那条换出口、端口不动。新增条目则必须有 `value` + `proxy`（`ports` 是 `name` + `port` + `proxy`），
少字段会被拒并打日志——否则会生成 `PROCESS-NAME,xxx,undefined` 这种内核直接拒载的规则。

**macOS 上 `PROCESS-NAME` 匹配可执行文件名，不是 bundle id。** 内核只记录
`proc_pidpath`（可执行文件路径），mihomo 取它的 basename 当进程名；`Info.plist` 里的
`CFBundleIdentifier` 不参与匹配（内核二进制中没有任何读 bundle id 的代码路径）。
典型误判：Cue / Manus 桌面端的 bundle id 确实是 `ai.manus.agents`，但它的进程名是
`Cue`，`PROCESS-NAME,ai.manus.agents` 在桌面永不命中。

Electron 应用还有第二层：真正建连的是
`Cue Helper.app --type=utility --utility-sub-type=network.mojom.NetworkService`，
主进程几乎不直接联网，日志里的进程名因此是 `Cue Helper`。所以桌面端一律用路径正则，
一条覆盖主进程与全部 Helper：

```yaml
- { value: '^/Applications/Cue\.app/', type: 'path-regex', proxy: 'US' }
```

**但 WKWebView 应用（Pake / Tauri / SwiftUI 壳）连路径正则也打不中。** 它们的网络请求
由**系统共享**的 `com.apple.WebKit.Networking` XPC 进程发出，`proc_pidpath` 在
`/System/.../WebKit.framework/` 下，与 `.app` 目录无关；按它的进程名分流又会误伤
Safari 等所有 WebKit 应用。这类应用只能用 `ports` 专用入口 + App 侧代理，
详见 [坑 35](troubleshooting.md#坑-35--wkwebview-应用pake--tauri按进程分流永不命中只能走专用端口)。

### `traffic` / `narrowTun` / `regionPriority` / `webrtcGuard` / `aiStaticToAI`

| 键 | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| `traffic.domesticDirect` | 布尔 | `true` | `GEOSITE,cn → DIRECT` |
| `traffic.appleDirect` | 布尔 | `true` | Apple 全家桶直连，最省流量的一刀 |
| `narrowTun.enabled` | 布尔 | `true` | 只把 Google 段塞进 TUN |
| `narrowTun.includeAI` | 布尔 | `true` | 额外接管系统 DNS + fake-ip + Anthropic 网段（AI 长连接与直连兜底） |
| `narrowTun.stack` | `'Mixed'` / `'gvisor'` / `'system'` | `'Mixed'` | TUN 栈 |
| `regionPriority.enabled` | 布尔 | `true` | `AUTO` / `AI` 按国家顺序回落 |
| `regionPriority.targets` | 对象 | `{AUTO:[11 区], AI:[10 区，剔除 HK]}` | 组 → 地区顺序（`AI` 组默认剔除 `HK` 且不追加 `OT`） |
| `regionPriority.othersGroup` | 字符串 | `'OT'` | 「其它地区」兜底组（仅 `AUTO` 追加），`''` = 不留 |
| `regionPriority.interval` | 数字 | `120` | fallback 组检查间隔（秒） |
| `regionPriority.maxDelay` | 数字 | `400` | **单国延迟超过它（毫秒）就顺延到下一个国家**；`0` = 关闭。靠内核的 `timeout`（健康检查超时）实现，见下 |
| `webrtcGuard.enabled` | 布尔 | `false` | 拦 STUN 探测（开启后联动从 `fake-ip-filter` 移除 `+.stun.*`）；11 条规则内联进 `rules`，不依赖远程规则集，**会打断语音** |
| `webrtcGuard.blockQuic` | 布尔 | `true` | 拦 UDP 443（QUIC 秒退 TCP 443），防无 UDP 住宅节点挂起与 QUIC 旁路，**不影响语音** |
| `aiStaticToAI` | 字符串数组 | `[]`（0 条） | 默认为空（所有 `aiStrict` 静态资源与主站同走住宅出口，零双 IP）；仅住宅按流量严苛计费时按需追加 |

#### 慢国家自动顺延（`maxDelay`）

`AUTO` / `AI` 是 `fallback`：**只看成员活/死，不看延迟**。所以一个 600ms 的日本节点照样被选中，
表现为「页面一直转圈」。`maxDelay` 把它翻成内核的 `timeout`（健康检查超时）：

```yaml
regionPriority:
  maxDelay: 400   # 单国一次 health-check 超过 400ms 就判死 → fallback 顺延到下一个国家
                  # 0 = 关闭（回到「只要活着就用」）
```

实测（两个本地桩代理，一个 900ms、一个 10ms，结构与线上一致：fallback → 地区 url-test 组）：

| 配置 | AUTO 的 now |
| --- | --- |
| `timeout: 400` | **FAST**（900ms 的国家组被跳过） |
| `timeout: 10000` | SLOW（第一个活着的，正是原来的行为） |

三个要知道的边界：

- 它量的是**一次 health-check 的耗时**（含 TLS 握手），不是纯 RTT；`400` 贴着正常日本节点的
  抖动区，设得太小会来回跳。拿不准就把 `interval` 也调小一点（默认 120s），代价是探测更频繁。
- 全员超时时内核退回 `proxies[0]`（`fallback.findAliveProxy` 的行为），也就是**照样用第一个国家**——
  不会断网，只是阈值在这轮失效。
- 顺延后的国家可能更快也可能更慢（顺序优先，不问延迟）；要「全局挑最快」就别用顺序模式。

### 顶层开关

| 键 | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| `mode` | `'clash'` / `'flclash'` | `'clash'` | 跑在哪：桌面 / 手机。手机端由构建注入，平时不用写 |
| `keepSubGroups` | 布尔 | `true` | 保留订阅自带策略组，见 [坑 28](troubleshooting.md) |
| `modeGuard` | 布尔 | `true` | 把内核钉在「规则」模式，见 [坑 31](troubleshooting.md) |

## 跨项依赖自动联动（`[配置联动]` / `[配置校验]`）

所有覆盖层合并完毕后，`reconcileConfigDependencies()` 会自动协调存在强依赖或互斥关系的配置项，消除静默失效与内核拒载隐患：

| 触发条件 | 自动联动 / 纠偏行为 |
| --- | --- |
| `residential.allAI: true` 且 `aiStrict: false` | 自动开启 `residential.aiStrict = true`（保留 Anthropic IPv6 快速回退闸门与人机验证同源规则），并提示全量流量消耗风险 |
| 修改 `residential.group`（如 `'家宽专线'`） | 自动将 `appProxy.ports`（7865）与 `appProxy.processes` 中的默认 `'住宅出口'` 引用同步迁移至新组名 |
| `residential.upstream.region: 'auto'`（默认） | 按主力/自备出口节点地区自动匹配 `前置-亚洲` / `前置-美洲` / `前置-欧洲` 跳板；若单洲机场无对应洲节点则自动放宽至 `前置-全球`，绝不误退回国内裸连网关 |
| 自备 `nodes` 或 `primary` 锁定非 `nodePattern` 节点（如自建 VPS） | 自动将其显式收编进 `住宅出口` 并从全部地区组与前置组 `exclude-filter` 隔离，杜绝 `dialer-proxy` 自环与日常流量偷跑 |
| `residential.pinOnly: false` 且配了 `primary` | `primary` 作为默认首选项排组首，同时自动将显式列出的节点并入 `exclude-filter`，消除内核 `include-all-proxies` 重复收编双打勾 |
| `residential.upstream.enabled: false` | 自动联动设 `upstream.inject = false`，并将指向已停用前置组的 `appProxy` 落点改投 `AI` |
| `residential.upstream.inject: 'strip'` | 当无任何节点或规则引用前置组时，自动跳过生成该 `url-test` 组，省去后台每 300 秒空跑测速 |
| `regionPriority.targets.<GROUP>` 直接写数组 | 直接按新顺序整体替换（如 `AI: ['US', 'JP']` 立即按美→日排序），自动过滤未知地区码，并对 `AI` 组误含 `HK` 输出 403 预警 |
| 桌面开启 `webrtcGuard.enabled: true` 但关了 `narrowTun.includeAI` | 自动向窄 TUN 补充 `198.18.0.0/16` 与系统 DNS 劫持，确保移出豁免的 STUN 域名能进入内核被拦截 |
| `appProxy` 落点含首尾空格或引用暂缺节点的地区组 | 自动裁掉首尾空格（手机构建自检仍严格拦截报错）；被端口/规则引用的空地区组自动降级为 `select[AUTO, REJECT]`，杜绝 `AUTO ↔ 地区组` 判环与 `url-test` 误选 `DIRECT` |
| `aiStaticToAI` 误带 `,AI` 后缀或主站域名 | 自动剥离多余的 `,AI` 后缀防止 4 段语法错误，并对误填主站/鉴权域名输出双出口 IP 告警 |

## 写错了会怎样

不猜、不静默放过，日志里给一条 `[配置覆写]` / `[配置校验]`：

| 情况 | 结果 |
| --- | --- |
| 键名拼错（`primery`） | 忽略该项 + 列出该对象可用的键 |
| 类型不符（`pinOnly: 'true'`） | 忽略该项、保留默认 —— 字符串 `'false'` 在 JS 里也是真值，这类错必须拦 |
| `primary` 写成对象（`{ ip: … }`） | **不保留默认**：按锁定失败处理，`住宅出口` 只剩 `REJECT` —— 默认值是「不锁 → 全部住宅节点可选」，退回它等于把出口交给运气 |
| 枚举不符（`inject: 'STRIP'` / `mode: 'FlClash'`） | 忽略该项 + 列出允许值 |
| 顶层键不认识（`nope: 1`） | 忽略 + 列出全部可用键 |

不知道有没有生效，看一眼日志就够了：

```bash
grep -E '\[配置(覆写|联动|校验)\]' <Clash Party 覆写日志>   # 或开发面板的脚本日志
# [配置覆写] 覆写 YAML 的 x-smart：已应用 residential.primary / residential.upstream.inject
```
