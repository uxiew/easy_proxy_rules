# 已知问题与边界

> ← [文档索引](README.md) · [仓库首页](../README.md)

记录**仍然存在**的坑、刻意的取舍、以及还没实测过的部分。修好的问题不在这里——那些进
[踩过的坑](troubleshooting.md)；这里只列「现在还会咬人」的。

最后核对：2026-12-16。

---

## 1. 订阅为空 → 整份配置生成失败

**现象**：客户端报「添加配置失败」，覆写日志里是
`配置文件中未找到任何代理节点（订阅为空或拉取失败：查 profile.yaml 的 url 与客户端日志）`。

**为什么是抛错而不是放行**：没有节点时生成的组全是空壳，内核对空组成员会判无效，
报错点会飘到「translate config failed」这种更难懂的地方，不如在源头说清楚。

**排查顺序**：`profile.yaml` 里的订阅 URL 还能解析吗 → 客户端日志里拉取返回的 HTTP 状态 →
是不是选中了空的模板 profile（`profiles/default.yaml`）。

## 2. 普通数组默认追加，仅 `regionPriority.targets` 直接按顺序替换

`appProxy.ports`、`appProxy.processes`、`aiStaticToAI` 等列表默认采用**追加 + 同身份原位覆盖**（方便只写增量而不丢内置项）。
而 `regionPriority.targets.AUTO` / `AI` 属于「顺序即优先级」，现已支持**直接写数组按新顺序替换**（如 `AI: ['US', 'JP']`），无需再套 `{ mode: 'replace', items: [...] }`（旧包装写法与 `[{ remove: 'TW' }]` 仍继续兼容）。其余普通数组若想清空默认项只留自己的，仍使用 `{ mode: 'replace', items: [...] }`。

## 3. `remove` 只认精确身份

`{ value: 'com.whatsapp', remove: true }` 的匹配键是 `type + value`，不是模糊匹配：
写了 `type: 'name-regex'` 就删不掉默认那条 `PROCESS-NAME`；`value` 大小写差一个字符也删不掉。
删不掉时那条 `[配置覆写]` 日志会是「无变化」，看到它就去核对默认条目的原始写法
（`smart.js` 顶部 `DEFAULT_CONFIG`）。

## 4. PF 断网兜底的三个边界

| 边界 | 说明 |
| --- | --- |
| 只处理 IPv4 | IPv6 节点会打警告；当前订阅全是 IPv4，换到有 IPv6 节点的订阅要重新评估 |
| 规则绑在物理网卡上 | 换网卡（Wi‑Fi ↔ 有线、插拔 iPhone USB）后要重新 `apply` 一次 |
| 订阅域名默认不放行 | 从 URL 更新订阅前要 `suspend --for N`，否则订阅拉不下来且客户端不报错 |

另外：`apply` / `confirm` / `off` 需要 sudo，**本仓库的作者环境里从没真正加载过规则**
（沙箱拒绝 sudo），验证只做到 `pfctl -n -f` 语法通过 + table 合并逻辑的单元验证。
第一次真机 apply 请按 [断网兜底](fail-closed.md) 的保险丝流程走。

## 5. FlClash 桌面端仍然接不了这套配置

7865 `listeners`、路径正则进程规则、窄 TUN 三样 FlClash 桌面端都不支持，详见
[Clash Party vs FlClash](clash-party-vs-flclash.md)。手机端不受影响（走包名 + 全量规则）。

## 6. 端口冲突只保留「先到的」那条

`appProxy.ports` 现在支持追加，很容易加出一条跟 7865 撞端口的新条目。冲突时保留
`DEFAULT_CONFIG` 里的那条，后加的跳过，并在日志里打
`[专用端口] ai-in:7865 与已有的 residential-in:7865 冲突（name / port 必须唯一），已跳过`。
内核不会因此起不来，但**你以为生效的那条其实没生效**——看到这行就去改名或改端口。

## 7. 文档与代码的漂移（本次已修，留个记号）

| 位置 | 原来写的 | 实际 |
| --- | --- | --- |
| `configuration.md` / `custom-config.md` | 默认 9 / 14 条进程规则 | 现为 **17 条**（`住宅出口` 8 条 + `AI` 3 条 + `US` 6 条，以 `DEFAULT_CONFIG` 为准） |
| `traffic-entry.md` | `PROCESS-PATH,/opt/homebrew/bin/agy` | `PROCESS-PATH-REGEX,^/opt/homebrew/bin/agy` |
| `getting-started.md` | 「所有 YAML 覆写都必须排在 `smart.js` 之后」 | 规则类在后，**配置类（`x-smart`）必须在前** |

这类漂移没有自动检查，只能靠改代码时顺手核对。§8 是下次自查的检查单。

## 8. 自查检查单（改完 `smart.js` 跑一遍）

```bash
node build-flclash.js                                  # 构建自检（组环 / 关键域名 / 规则集条目 / 地区覆盖与顺序）
node --experimental-strip-types scripts/check-artifact-sync.ts   # flclash.js 是否与 smart.js 同步
bun scripts/check-groups.ts --config "$HOME/Library/Application Support/mihomo-party/work/config.yaml" --quiet
node scripts/scan-sensitive.mjs --all                  # 敏感值
grep -rn "9 条\|前置-日本\|PROCESS-PATH," docs/          # 陈旧数字与旧写法
```

第 2 条现在已接进 `pre-commit`（碰到源文件才检查），平时不用手动跑；
`--no-verify` 绕过 hook 后手动补一次即可。

前四条能自动化，最后一条只能人工判断——**数字类描述尽量别写死在文档里**，或者写成
「默认若干条（以 `DEFAULT_CONFIG` 为准）」。

**桌面端还要多做一步**（不在上面的检查里）：把新 `smart.js` 贴回 Clash Party 的覆写面板再重载。
`check-artifact-sync.ts` 只管 `flclash.js`，面板里那份脚本是**另一份副本**，它不会发现
（见 §9）。

## 9. 改了仓库 ≠ 生效：面板里那份脚本是副本

现象（2026-12-05 实测踩到）：给 `residential.nodes` 加了一行串
`gw.nobleproxy.com:27864:user:pass#🏠US-Noble`，`appProxy.ports` 也加了 `7867`，
配置重载后：

- `7867` 端口**在监听**（`nc -z` 能连上）
- 但客户端一用就断，AliasMode 报「代理连接失败」，`curl -x` 返回 `HTTP=000`（约 10ms 就断）
- 实时 `config.yaml` 里 `🏠US-Noble` **只出现在 listener 的 `proxy:` 里，`proxies` 段根本没有这个节点**

根因：Clash Party 覆写面板里存的是 `smart.js` 的**一份副本**（`override/<hash>.js`）。
仓库改了、面板没更新，跑的还是旧逻辑 —— 旧版 `applyResidentialNodes` 的过滤条件是
`n => n.name && n.server && n.port`，字符串写法直接被丢；而 `appProxy.ports` 是旧版就支持的，
于是生成了一个**指向不存在节点**的 listener。内核不管 listener 的 `proxy` 能不能解析，
端口照常绑定，请求进来才失败 —— 所以「端口通、代理不通」是最迷惑的症状。

排查三步：

```bash
# 1) 面板里的脚本是不是当前 smart.js（大小/特征串一比就知道）
ls -l "$HOME/Library/Application Support/mihomo-party/override/"*.js
grep -c parseProxyNode "$HOME/Library/Application Support/mihomo-party/override/"<hash>.js

# 2) 实时配置里节点到底在不在（只看 listener 有不算）
grep -c "US-Noble" "$HOME/Library/Application Support/mihomo-party/work/config.yaml"   # 应为 2：proxies + listener

# 3) 直接对端口发一次请求（比客户端测试更能定位）
curl -s -x http://127.0.0.1:7867 --max-time 20 https://ipinfo.io/json
```

修法：把当前 `smart.js` 覆盖到面板那份脚本，重启（或重载）Clash Party 让它重新生成配置。
这次修完 `grep -c` 从 1 变 2，`7867` 出口为美国 Ashburn（Cox 家宽），`7865` 仍是东京，
「住宅出口」成员没变（AI 不受影响）。

### 9.1 更隐蔽的一层：那条覆写是 **remote 类型**

面板里 `smart.js` 那条覆写的 `type: remote`，`url` 是
`https://raw.githubusercontent.com/uxiew/easy_proxy_rules/main/smart.js`，
`override/<hash>.js` 只是它的**本地缓存**（`override.yaml` 里能看到 `type: remote`）。

所以：

- 只改仓库文件 → 不生效（缓存还是旧的）；
- 只改缓存 → 这次能用，但**下次刷新远程覆写就回退**到 GitHub 上的版本；
- 真正的「上线」= **push 到 `main`** → 面板刷新远程覆写 → 重载。

这也是为什么上面「修法」里覆盖缓存只能算救急。完整流程见
[README「改完代码的标准流程」](../README.md#手机端构建与仓库维护)（5 步，第 3 步最容易漏）。

如果哪天改成用本地文件覆写（`type: local`），这条就会退化成「只改缓存」的老问题 ——
那时才需要手动把新 `smart.js` 贴回面板。
