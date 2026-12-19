/**
 * FlClash 覆写脚本（占位符版 / 可提交仓库）
 * ================================================================
 * 由 build-flclash.js 自动生成 —— 请勿手改，改 smart.js 后重新构建
 *
 * 构建时间    : 2026-12-19 21:20:36
 * 源文件      : smart.js  sha256:60e7ffd78750  2534 行 / 97710 字节
 * 源码提交    : d8f71ae
 * 构建命令    : node build-flclash.js
 * 住宅节点    : （未配置）AI 走 AI 组
 *
 * 安装：FlClash -> 工具 -> 覆写 -> 新建 -> 类型「脚本」-> 粘贴全文 -> 对订阅启用 -> 开 TUN
 * 完整说明见 docs/flclash.md 与 docs/custom-config.md
 * ================================================================
 */

const USER_CONFIG = {
  "mode": "flclash",
  "residential": {
    "enabled": "auto",
    "primary": "",
    "nodes": [
      {
        "name": "🏠 住宅-示例",
        "type": "http",
        "server": "YOUR_HOST",
        "port": 0,
        "username": "YOUR_USERNAME",
        "password": "YOUR_PASSWORD"
      }
    ]
  }
};

// ---------- 可用键与默认值快照（仅供参考） ----------
// {
//   "mode": "clash",
//   "residential": {
//     "enabled": true,
//     "group": "住宅出口",
//     "nodes": [],
//     "primary": "",
//     "pinOnly": true,
//     "pinMiss": "reject",
//     "prefer": "",
//     "nodePattern": "🏠|IP-|家宽|住宅|静态|[Rr]esi|RESI|[Ss]tatic|STATIC|[Ii][Ss][Pp]",
//     "escapeToAI": false,
//     "aiStrict": true,
//     "geminiToResidential": false,
//     "allAI": false,
//     "dedicatedPort": 0,
//     "upstream": {
//       "enabled": true,
//       "region": "auto",
//       "group": "前置-亚洲",
//       "inject": true,
//       "allowHttp": true,
//       "filter": "日本|(?:^|[^A-Za-z])(?:JP|JPN|Japan|Tokyo|Osaka)(?:[^A-Za-z]|$)|🇯🇵|東京|东京|大阪|埼玉|川崎|横浜|横滨|名古屋|港|(?:^|[^A-Za-z])(?:HK|HKG)(?:[^A-Za-z]|$)|(?:^|[^A-Za-z])Hong|🇭🇰|台湾|台灣|台北|台中|台南|高雄|(?:^|[^仙台])台|(?:^|[^A-Za-z])(?:TW|Taiwan|Taipei)(?:[^A-Za-z]|$)|🇹🇼|韩国|韓國|韩|韓|首尔|首爾|仁川|春川|釜山|🇰🇷|(?:^|[^A-Za-z])(?:KR|KOR|Korea|Seoul)(?:[^A-Za-z]|$)|新加坡|狮城|獅城|(?:^|[^A-Za-z])(?:SG|SGP|Singapore)(?:[^A-Za-z]|$)|🇸🇬|越南|(?:^|[^A-Za-z])(?:VN|Viet|Vietnam)(?:[^A-Za-z]|$)|🇻🇳|马来|吉隆坡|Malaysia|🇲🇾|泰国|(?:^|[^A-Za-z])(?:TH|Thai|Thailand)(?:[^A-Za-z]|$)|🇹🇭|菲律宾|(?:^|[^A-Za-z])(?:PH|Philippines)(?:[^A-Za-z]|$)|🇵🇭"
//     }
//   },
//   "appProxy": {
//     "ports": [
//       {
//         "name": "residential-in",
//         "port": 7865,
//         "proxy": "住宅出口"
//       }
//     ],
//     "processes": {
//       "住宅出口": [
//         "com.github.lingyan000.fluxdo",
//         "com.whatsapp",
//         "com.talkatone.android",
//         "com.openai.chatgpt",
//         "com.anthropic.claude",
//         {
//           "value": "^/Applications/Claude\\.app/",
//           "type": "path-regex"
//         },
//         {
//           "value": "^/opt/homebrew/(bin/claude$|Caskroom/claude-code)",
//           "type": "path-regex"
//         },
//         {
//           "value": "^(/usr/local/bin/claude$|/Users/[^/]+/\\.(local/(bin/claude$|share/claude/)|claude/local/))",
//           "type": "path-regex"
//         },
//         {
//           "value": "^/Applications/ChatGPT\\.app/",
//           "type": "path-regex"
//         },
//         {
//           "value": "^/Applications/ChatGPT Atlas\\.app/",
//           "type": "path-regex"
//         },
//         {
//           "value": "^(/opt/homebrew/(bin/codex$|Caskroom/codex)|/usr/local/bin/codex$|/Users/[^/]+/\\.local/bin/codex$)",
//           "type": "path-regex"
//         }
//       ],
//       "AI": [
//         "com.google.android.apps.bard",
//         {
//           "value": "^/Applications/Gemini\\.app/",
//           "type": "path-regex"
//         },
//         {
//           "value": "^(/opt/homebrew/bin/gemini$|/usr/local/bin/gemini$|/Users/[^/]+/\\.local/bin/gemini$)",
//           "type": "path-regex"
//         },
//         {
//           "value": "^/Applications/Antigravity\\.app/",
//           "type": "path-regex"
//         },
//         {
//           "value": "^/opt/homebrew/bin/agy",
//           "type": "path-regex"
//         },
//         {
//           "value": "^/opt/homebrew/Caskroom/devin-cli/",
//           "type": "path-regex"
//         }
//       ],
//       "US": [
//         {
//           "value": "^/Applications/Cue\\.app/",
//           "type": "path-regex"
//         },
//         "com.transferwise.android",
//         "com.twitter.android",
//         "com.squareup.cash",
//         "net.quetta.browser",
//         "ai.manus.agents"
//       ]
//     }
//   },
//   "traffic": {
//     "domesticDirect": true,
//     "appleDirect": true
//   },
//   "aiStaticToAI": [],
//   "narrowTun": {
//     "enabled": true,
//     "includeAI": true,
//     "aiRouteAddress": [
//       "223.5.5.5/32",
//       "119.29.29.29/32",
//       "198.18.0.0/16",
//       "160.79.104.0/21",
//       "2607:6bc0::/32"
//     ],
//     "routeAddress": [
//       "142.250.0.0/15",
//       "172.217.0.0/16",
//       "172.253.0.0/16",
//       "216.58.0.0/16",
//       "74.125.0.0/16",
//       "108.177.0.0/17",
//       "64.233.160.0/19",
//       "72.14.192.0/18",
//       "173.194.0.0/16",
//       "209.85.128.0/17",
//       "2001:4860::/32",
//       "2404:6800::/32",
//       "2607:f8b0::/32"
//     ],
//     "stack": "Mixed"
//   },
//   "regionPriority": {
//     "enabled": true,
//     "targets": {
//       "AUTO": [
//         "JP",
//         "SG",
//         "KR",
//         "HK",
//         "TW",
//         "US",
//         "UK",
//         "DE",
//         "FR",
//         "CA",
//         "EU"
//       ],
//       "AI": [
//         "JP",
//         "SG",
//         "KR",
//         "TW",
//         "US",
//         "UK",
//         "DE",
//         "FR",
//         "CA",
//         "EU"
//       ]
//     },
//     "othersGroup": "OT",
//     "interval": 120,
//     "maxDelay": 400
//   },
//   "webrtcGuard": {
//     "enabled": false,
//     "blockQuic": true
//   },
//   "keepSubGroups": true,
//   "modeGuard": true
// }

// ================= smart.js 全文（勿手改） =================

/**
 * Clash Party / Clash Verge / FlClash (Mihomo) 智能分流覆写脚本
 *
 * 核心职责：
 * 1. 节点清洗与防环：剔除套餐/到期等占位节点，自动保留并切断订阅自带组的回指环，修复悬空 dialer-proxy
 * 2. AI 三巨头优先保障（兼容纯机场 / 任意国家静态家宽 / 动态家宽池 / 自建独享 VPS）：
 *    - Claude / OpenAI(ChatGPT/Codex)：默认走独立住宅/独享出口（自适应洲际前置跳板，断链即 REJECT，零双 IP；无家宽设 enabled: false 即无缝改走无 HK/OT 的 AI 组）
 *    - Gemini / Google AI：前置锁定全套鉴权、API、WebChannel 与窄 TUN Google IP 段至无 HK/OT 的 AI 组（可选一键切住宅/独享出口）
 * 3. 高速二进制规则集：上游大体积规则全面采用 MetaCubeX .mrs 紧凑前缀树，配合本仓库即时更新的轻量精确清单
 * 4. 严格规则优先级：
 *    局域网/SSH直连(22) → 协议防漏(拦QUIC/STUN/Anthropic-v6) → 进程分流 → Claude/GPT同源护盾
 *    → Gemini/Google同源护盾 → 广告与恶意关键词拦截 → 国内/Apple直连 → 专用组(NSFW/GitHub/TG) → 海外兜底 → CATCH
 *
 * 覆写顺序（Clash Party）：[本地 x-smart 配置 YAML] → [smart.js] → [可选后置补充 YAML]
 * 完整文档与可视化配置器：docs/README.md · tools/smart-configurator.html
 */

// ============================================================
// 第 0 部分：配置（DEFAULT_CONFIG 为唯一默认值来源，外部通过 x-smart 或 USER_CONFIG 覆盖）
// ============================================================

const DEFAULT_CONFIG = {
  // 运行目标端：'clash'（桌面端） / 'flclash'（移动端，跳过 1053 端口、listeners、窄 TUN 与 IP-ASN）
  mode: 'clash',

  // 独立住宅 / 独享出口链：本机 → 洲际前置跳板（机场） → 任意国家静态家宽 / 动态家宽 / 独享 VPS（无家宽设 enabled: false 即可）
  residential: {
    enabled: true, // true 启用独立出口 / false 纯机场无家宽（自动改投 AI 组） / 'auto' 按运行期可见节点探测
    group: '住宅出口',
    // 自备住宅或独享节点：支持对象 { name, type, server, port, username, password } 或一行串 'host:port:user:pass#🏠IP-US'
    nodes: [],
    primary: '', // 锁定的主力节点名（任意国家家宽或自建 VPS 名均可；留空且填了 nodes 时自动锁首台）
    pinOnly: true, // true 时组内仅保留 [primary, REJECT]，杜绝故障时静默漂移出口 IP；动态家宽池可设 false
    pinMiss: 'reject', // 锁定未命中时：'reject' 仅留 REJECT 阻断 / 'collect' 退回全量住宅收编
    prefer: '', // pinOnly: false 时按正则将指定地区节点排至组首（如 'US' 或 'JP|SG'）
    nodePattern: '🏠|IP-|家宽|住宅|静态|[Rr]esi|RESI|[Ss]tatic|STATIC|[Ii][Ss][Pp]',
    escapeToAI: false, // true 时在住宅组末尾追加 AI 作手动应急切换
    aiStrict: true, // Claude / ChatGPT / OpenAI 官方域与 Anthropic IP 段走住宅/独享出口（无家宽时自动走 AI 组）
    geminiToResidential: false, // true 时将 Gemini + Google 账号/API/IP 段整体原子切换至住宅/独享出口（不限流家宽/VPS 推荐）
    allAI: false, // true 时将整个泛 AI 规则集（forAI）一并送入住宅/独享出口（按量计费家宽慎开）
    dedicatedPort: 0, // 兼容旧字段：非 0 时自动折入 appProxy.ports
    upstream: {
      enabled: true,
      // 跳板洲际策略：'auto'（按出口节点地区自动选亚洲/美洲/欧洲跳板，单洲机场缺节点时自动放宽至全球） | 'asia' | 'americas' | 'europe' | 'global'
      region: 'auto',
      group: '前置-亚洲',
      // dialer-proxy 注入策略：true/'fill' 只补空（默认） | 'override' 全改写 | 'strip' 剥离直连（仅海外干净网络） | false 不改动
      inject: true,
      allowHttp: true,
      filter: [
        '日本|(?:^|[^A-Za-z])(?:JP|JPN|Japan|Tokyo|Osaka)(?:[^A-Za-z]|$)|🇯🇵|東京|东京|大阪|埼玉|川崎|横浜|横滨|名古屋',
        '港|(?:^|[^A-Za-z])(?:HK|HKG)(?:[^A-Za-z]|$)|(?:^|[^A-Za-z])Hong|🇭🇰',
        '台湾|台灣|台北|台中|台南|高雄|(?:^|[^仙台])台|(?:^|[^A-Za-z])(?:TW|Taiwan|Taipei)(?:[^A-Za-z]|$)|🇹🇼',
        '韩国|韓國|韩|韓|首尔|首爾|仁川|春川|釜山|🇰🇷|(?:^|[^A-Za-z])(?:KR|KOR|Korea|Seoul)(?:[^A-Za-z]|$)',
        '新加坡|狮城|獅城|(?:^|[^A-Za-z])(?:SG|SGP|Singapore)(?:[^A-Za-z]|$)|🇸🇬',
        '越南|(?:^|[^A-Za-z])(?:VN|Viet|Vietnam)(?:[^A-Za-z]|$)|🇻🇳',
        '马来|吉隆坡|Malaysia|🇲🇾',
        '泰国|(?:^|[^A-Za-z])(?:TH|Thai|Thailand)(?:[^A-Za-z]|$)|🇹🇭',
        '菲律宾|(?:^|[^A-Za-z])(?:PH|Philippines)(?:[^A-Za-z]|$)|🇵🇭',
      ].join('|'),
    },
  },

  // 应用级分流：专用监听端口（跳过 rules 直达目标） + 进程/包名规则（排在域名规则之前）
  appProxy: {
    ports: [
      { name: 'residential-in', port: 7865, proxy: '住宅出口' },
    ],
    processes: {
      '住宅出口': [
        'com.github.lingyan000.fluxdo',
        'com.whatsapp',
        'com.talkatone.android',
        'com.openai.chatgpt',
        'com.anthropic.claude',
        { value: '^/Applications/Claude\\.app/', type: 'path-regex' },
        { value: '^/opt/homebrew/(bin/claude$|Caskroom/claude-code)', type: 'path-regex' },
        { value: '^(/usr/local/bin/claude$|/Users/[^/]+/\\.(local/(bin/claude$|share/claude/)|claude/local/))', type: 'path-regex' },
        { value: '^/Applications/ChatGPT\\.app/', type: 'path-regex' },
        { value: '^/Applications/ChatGPT Atlas\\.app/', type: 'path-regex' },
        { value: '^(/opt/homebrew/(bin/codex$|Caskroom/codex)|/usr/local/bin/codex$|/Users/[^/]+/\\.local/bin/codex$)', type: 'path-regex' },
      ],
      AI: [
        'com.google.android.apps.bard',
        { value: '^/Applications/Gemini\\.app/', type: 'path-regex' },
        { value: '^(/opt/homebrew/bin/gemini$|/usr/local/bin/gemini$|/Users/[^/]+/\\.local/bin/gemini$)', type: 'path-regex' },
        { value: '^/Applications/Antigravity\\.app/', type: 'path-regex' },
        { value: '^/opt/homebrew/bin/agy', type: 'path-regex' },
        { value: '^/opt/homebrew/Caskroom/devin-cli/', type: 'path-regex' },
      ],
      US: [
        { value: '^/Applications/Cue\\.app/', type: 'path-regex' },
        'com.transferwise.android',
        'com.twitter.android',
        'com.squareup.cash',
        'net.quetta.browser',
        'ai.manus.agents',
      ],
    },
  },

  // 省流量直连开关
  traffic: {
    domesticDirect: true,
    appleDirect: true,
  },

  // AI 静态安装包分流至机场 AI 组（默认留空以保证 100% 零双 IP；仅住宅按流量严苛计费时按需追加）
  aiStaticToAI: [],

  // 桌面窄 TUN：只接管 Google 网段与 Fake-IP，不污染默认路由，专治 gRPC/WebSocket 不读系统代理
  narrowTun: {
    enabled: true,
    includeAI: true,
    aiRouteAddress: [
      '223.5.5.5/32',
      '119.29.29.29/32',
      '198.18.0.0/16',
      '160.79.104.0/21',
      '2607:6bc0::/32',
    ],
    routeAddress: [
      '142.250.0.0/15',
      '172.217.0.0/16',
      '172.253.0.0/16',
      '216.58.0.0/16',
      '74.125.0.0/16',
      '108.177.0.0/17',
      '64.233.160.0/19',
      '72.14.192.0/18',
      '173.194.0.0/16',
      '209.85.128.0/17',
      '2001:4860::/32',
      '2404:6800::/32',
      '2607:f8b0::/32',
    ],
    stack: 'Mixed',
  },

  // 国家顺序择优：国家间 fallback 按序回落，国家内 url-test 选最快；AI 组默认剔除 HK 且不挂 OT
  regionPriority: {
    enabled: true,
    targets: {
      AUTO: ['JP', 'SG', 'KR', 'HK', 'TW', 'US', 'UK', 'DE', 'FR', 'CA', 'EU'],
      AI: ['JP', 'SG', 'KR', 'TW', 'US', 'UK', 'DE', 'FR', 'CA', 'EU'],
    },
    othersGroup: 'OT',
    interval: 120,
    maxDelay: 400,
  },

  // UDP / 协议防漏守卫
  webrtcGuard: {
    enabled: false, // 拦 STUN 打洞（会打断微信/会议语音，默认关）
    blockQuic: true, // 拦 UDP 443（迫使客户端 1ms 回退 TCP 443，消除无 UDP 住宅首包超时，不影响语音）
  },

  keepSubGroups: true,
  modeGuard: true,
};

// USER_CONFIG 已定义在本文件顶部（构建注入）

const DEFAULT_SNAPSHOT = JSON.parse(JSON.stringify(DEFAULT_CONFIG));

let FLCLASH_MODE = false;
function setMode(v) {
  FLCLASH_MODE = String(v || '').toLowerCase() === 'flclash';
}

let RESIDENTIAL = DEFAULT_CONFIG.residential;
let APP_PROXY = Object.assign({}, DEFAULT_CONFIG.appProxy, {
  processes: normalizeProcesses(DEFAULT_CONFIG.appProxy.processes),
});
let TRAFFIC = DEFAULT_CONFIG.traffic;
let AI_STATIC_TO_AI = DEFAULT_CONFIG.aiStaticToAI;
let NARROW_TUN = DEFAULT_CONFIG.narrowTun;
let REGION_PRIORITY = DEFAULT_CONFIG.regionPriority;
let WEBRTC_GUARD = DEFAULT_CONFIG.webrtcGuard;

// 内联 STUN 拦截清单（与 ruleset/webrtc-guard.list 保持逐条一致，构建自检强校验）
const WEBRTC_GUARD_RULES = [
  'DST-PORT,3478',
  'DST-PORT,5349',
  'DST-PORT,19302',
  'DST-PORT,19303',
  'DST-PORT,19304',
  'DST-PORT,19305',
  'DST-PORT,19306',
  'DST-PORT,19307',
  'DST-PORT,19308',
  'DST-PORT,19309',
  'DOMAIN-KEYWORD,stun',
];

let KEEP_SUB_GROUPS = DEFAULT_CONFIG.keepSubGroups;
let MODE_GUARD = DEFAULT_CONFIG.modeGuard;
setMode(DEFAULT_CONFIG.mode);

function enforceRuleMode(config) {
  if (!MODE_GUARD) return;
  const cur = config.mode;
  if (!cur || cur === 'rule') return;
  config.mode = 'rule';
  console.log(
    `[模式守卫] 内核原为「${cur}」模式 → 已改回 rule（全局/直连会绕过全部规则导致住宅与 AI 分流失效；若客户端界面停在全局，请同步在界面切回规则模式）`,
  );
}

// ============================================================
// 第一部分：上游规则源与本地内置补充项
// ============================================================

const CDN_BASE = 'https://cdn.jsdmirror.com/gh';
const META_MRS_BASE = `${CDN_BASE}/MetaCubeX/meta-rules-dat@meta/geo`;
const RAW_BASE = 'https://raw.githubusercontent.com/uxiew/easy_proxy_rules/refs/heads/main/ruleset';

// 脚本级快捷规则（排在泛域名兜底之前，确保真正命中）
const rejectKeywords = ['adobe.io'];
const directPorts = [22];

// 机场套餐/到期/官网占位节点过滤正则
const INFO_NODE_PATTERN =
  '套餐|剩余|到期|已用|重置|流量|官网|续费|地址|更新订阅|过期|有效|客户|下载|不显示|电报|频道|工单|建议|卡顿|试用|公告|维护|客服|网址|禁止|订阅托管|激活订阅|超时请|ㅤ';

const GEMINI_DEDICATED_PROCESS_VALUES = new Set([
  'com.google.android.apps.bard',
  '^/Applications/Gemini\\.app/',
  '^(/opt/homebrew/bin/gemini$|/usr/local/bin/gemini$|/Users/[^/]+/\\.local/bin/gemini$)',
]);

// ============================================================
// 第二部分：住宅链状态判定与主力节点锁定
// ============================================================

let residentialActive = null;
const isResidentialOn = () =>
  residentialActive === null ? RESIDENTIAL.enabled !== false : residentialActive;
const residentialPolicy = () => (isResidentialOn() ? RESIDENTIAL.group : 'AI');
const geminiPolicy = () =>
  RESIDENTIAL.geminiToResidential || RESIDENTIAL.allAI ? residentialPolicy() : 'AI';
const AUTO_UPSTREAM_GROUP_NAMES = new Set(['前置-亚洲', '前置-美洲', '前置-欧洲', '前置-全球']);
const isResidentialGroupRef = (name) =>
  name === RESIDENTIAL.group || name === DEFAULT_SNAPSHOT.residential.group;
const isUpstreamGroupRef = (name) =>
  !!(RESIDENTIAL.upstream && name === RESIDENTIAL.upstream.group) ||
  name === DEFAULT_SNAPSHOT.residential.upstream.group ||
  AUTO_UPSTREAM_GROUP_NAMES.has(name);
const escapeRegExpLiteral = (s) => String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

function hasResidentialNode(proxies) {
  if (
    Array.isArray(RESIDENTIAL.nodes) &&
    RESIDENTIAL.nodes.some((n) => {
      if (typeof n === 'string') return !parseProxyNode(n).error;
      return n && n.name && n.server && n.port;
    })
  ) {
    return true;
  }
  if (!Array.isArray(proxies) || proxies.length === 0) return false;
  try {
    const matched = new RegExp(RESIDENTIAL.nodePattern);
    const info = INFO_NODE_PATTERN ? new RegExp(INFO_NODE_PATTERN) : null;
    return proxies.some(
      (p) => p && typeof p.name === 'string' && matched.test(p.name) && !(info && info.test(p.name)),
    );
  } catch {
    return true;
  }
}

let primaryInvalid = false;
let primaryInvalidWarned = false;
function primaryNameSetting() {
  const raw = RESIDENTIAL.primary;
  if (raw && typeof raw === 'object') {
    primaryInvalid = true;
    if (!primaryInvalidWarned) {
      primaryInvalidWarned = true;
      console.log('[住宅出口] primary 只接受节点名（字符串），当前是对象 → 按锁定失败处理');
    }
    return '';
  }
  return String(raw || '').trim();
}
const primaryMisconfigured = () => primaryInvalid;
const primaryNodeName = () => primaryNameSetting();

function resolvePrimaryName(proxies) {
  const needle = primaryNameSetting();
  if (!needle) return '';
  const list = (Array.isArray(proxies) ? proxies : []).filter(
    (p) => p && typeof p.name === 'string',
  );
  if (list.some((p) => p.name === needle)) return needle;
  const hit = list.filter((p) => p.name.indexOf(needle) >= 0);
  if (hit.length === 1) return hit[0].name;
  if (hit.length > 1) {
    console.log(
      `[住宅出口] primary「${needle}」按子串命中 ${hit.length} 台节点（${hit
        .slice(0, 3)
        .map((p) => p.name)
        .join(' / ')}${hit.length > 3 ? ' …' : ''}），要求唯一命中 → 按 pinMiss 处理`,
    );
  }
  return '';
}

function resolveResidentialEnabled(config) {
  const setting = RESIDENTIAL.enabled;
  if (setting === true) return true;
  if (setting === false) return false;
  if (primaryNodeName()) return true;
  return hasResidentialNode(config && config.proxies);
}

// ============================================================
// 第三部分：策略组声明与国家优先级重构
// ============================================================

const smartGroups = {
  AUTO: {
    filter: '.*',
    'exclude-filter': '套餐|剩余|到期|流量|官网',
    interval: 300,
    tolerance: 50,
    type: 'url-test',
    icon: `${CDN_BASE}/clash-verge-rev/clash-verge-rev.github.io@main/docs/assets/icons/adjust.svg`,
  },
  AI: {
    type: 'url-test',
    interval: 200,
    tolerance: 200,
    proxies: ['JP', 'SG', 'KR', 'US', 'DE'],
    icon: 'https://github.com/DustinWin/ruleset_geodata/releases/download/icons/ai.png',
  },
  ADS_FILTER: {
    keepRefs: true,
    type: 'select',
    proxies: ['REJECT', 'DIRECT'],
    icon: `${CDN_BASE}/clash-verge-rev/clash-verge-rev.github.io@main/docs/assets/icons/bug.svg`,
  },
  CATCH: {
    keepRefs: true,
    type: 'select',
    proxies: ['AUTO', 'DIRECT', 'REJECT'],
    icon: `${CDN_BASE}/clash-verge-rev/clash-verge-rev.github.io@main/docs/assets/icons/fish.svg`,
  },
  NSFW: {
    type: 'fallback',
    interval: 240,
    tolerance: 50,
    proxies: ['JP', 'TW', 'KR', 'US', 'DE'],
    icon: 'https://testingcf.jsdelivr.net/gh/Orz-3/mini@master/Color/Pornhub.png',
  },
  TW: {
    filter:
      '台湾|台灣|台北|台中|台南|高雄|(?:^|[^仙台])台|(?:^|[^A-Za-z])(?:TW|Taiwan|Taipei)(?:[^A-Za-z]|$)|🇹🇼',
    icon: `${CDN_BASE}/uxiew/easy_proxy_rules@main/assets/cn.svg`,
  },
  HK: {
    filter: '港|(?:^|[^A-Za-z])(?:HK|HKG)(?:[^A-Za-z]|$)|(?:^|[^A-Za-z])Hong|🇭🇰',
    icon: `${CDN_BASE}/clash-verge-rev/clash-verge-rev.github.io@main/docs/assets/icons/flags/hk.svg`,
  },
  JP: {
    filter:
      '日本|(?:^|[^A-Za-z])(?:JP|JPN|Japan|Tokyo|Osaka)(?:[^A-Za-z]|$)|🇯🇵|東京|东京|大阪|埼玉|川崎|横浜|横滨|名古屋',
    icon: `${CDN_BASE}/clash-verge-rev/clash-verge-rev.github.io@main/docs/assets/icons/flags/jp.svg`,
  },
  KR: {
    filter:
      '韩国|韓國|韩|韓|首尔|首爾|仁川|春川|釜山|🇰🇷|(?:^|[^A-Za-z])(?:KR|KOR|Korea|Seoul)(?:[^A-Za-z]|$)',
    icon: `${CDN_BASE}/clash-verge-rev/clash-verge-rev.github.io@main/docs/assets/icons/flags/kr.svg`,
  },
  SG: {
    filter: '新加坡|狮城|獅城|(?:^|[^A-Za-z])(?:SG|SGP|Singapore)(?:[^A-Za-z]|$)|🇸🇬',
    icon: `${CDN_BASE}/clash-verge-rev/clash-verge-rev.github.io@main/docs/assets/icons/flags/sg.svg`,
  },
  US: {
    type: 'url-test',
    tolerance: 100,
    filter:
      '(?:^|[^A-Za-z])(?:US|USA|States|America|American)(?:[^A-Za-z]|$)|美国|美國|美|🇺🇸|洛杉|圣何塞|聖荷西|西雅图|芝加哥|纽约|达拉斯|硅谷',
    'exclude-filter': '日|俄|韩|南美|拉美',
    icon: `${CDN_BASE}/clash-verge-rev/clash-verge-rev.github.io@main/docs/assets/icons/flags/us.svg`,
  },
  UK: {
    filter:
      '(?:^|[^A-Za-z])(?:UK|GBR|Kingdom|Britain|British|England|London)(?:[^A-Za-z]|$)|英国|英國|英格兰|伦敦|倫敦|(?:^|[^精])英|🇬🇧',
    type: 'url-test',
    icon: `${CDN_BASE}/uxiew/easy_proxy_rules@main/assets/uk.svg`,
  },
  FR: {
    filter: '(?:^|[^A-Za-z])(?:FR|FRA|France|Paris)(?:[^A-Za-z]|$)|法国|法國|巴黎|🇫🇷',
    type: 'url-test',
    icon: `${CDN_BASE}/clash-verge-rev/clash-verge-rev.github.io@main/docs/assets/icons/flags/fr.svg`,
  },
  DE: {
    filter:
      '(?:^|[^A-Za-z])(?:DE|DEU|Germany|Frankfurt|Berlin)(?:[^A-Za-z]|$)|德国|德國|法兰克福|法蘭克福|(?:^|[^都])柏林|🇩🇪',
    icon: `${CDN_BASE}/clash-verge-rev/clash-verge-rev.github.io@main/docs/assets/icons/flags/de.svg`,
  },
  CA: {
    filter:
      '(?:^|[^A-Za-z])(?:CA|CAN|Canada|Toronto|Vancouver|Montreal)(?:[^A-Za-z]|$)|加拿大|多伦多|多倫多|温哥华|溫哥華|蒙特利尔|🇨🇦',
    icon: `${CDN_BASE}/clash-verge-rev/clash-verge-rev.github.io@main/docs/assets/icons/flags/ca.svg`,
  },
  EU: {
    filter: [
      '欧洲|歐洲|欧盟|歐盟|🇪🇺',
      '比利时|比利時|🇧🇪',
      '丹麦|丹麥|哥本哈根|🇩🇰',
      '希腊|希臘|🇬🇷',
      '爱尔兰|愛爾蘭|都柏林|🇮🇪',
      '荷兰|荷蘭|阿姆斯特丹|(?:^|[^A-Za-z])NL(?:[^A-Za-z]|$)|Netherlands|🇳🇱',
      '意大利|米兰|米蘭|罗马|羅馬|🇮🇹',
      '卢森堡|盧森堡|🇱🇺',
      '葡萄牙|里斯本|🇵🇹',
      '西班牙|马德里|馬德里|🇪🇸',
      '奥地利|奧地利|维也纳|維也納|🇦🇹',
      '芬兰|芬蘭|赫尔辛基|🇫🇮',
      '瑞典|斯德哥尔摩|🇸🇪',
      '挪威|奥斯陆|🇳🇴',
      '瑞士|苏黎世|苏黎士|🇨🇭',
      '波兰|波蘭|华沙|🇵🇱',
      '捷克|布拉格|🇨🇿',
      '匈牙利|布达佩斯|🇭🇺',
      '罗马尼亚|羅馬尼亞|(?:^|[^A-Za-z])RO(?:[^A-Za-z]|$)|Romania|🇷🇴',
    ].join('|'),
    proxies: ['DE', 'FR'],
    icon: `${CDN_BASE}/clash-verge-rev/clash-verge-rev.github.io@main/docs/assets/icons/flags/eu.svg`,
  },
};

const REGION_GROUPS = (function () {
  const rp = DEFAULT_CONFIG.regionPriority || {};
  const targets = rp.targets || {};
  const targetNames = new Set(Object.keys(targets));
  const declared = {};
  for (const [key, group] of Object.entries(smartGroups)) {
    if (targetNames.has(key)) continue;
    if (group && typeof group.filter === 'string') declared[key] = { filter: group.filter };
  }
  return {
    declared,
    order: ['JP', 'SG', 'KR', 'HK', 'TW', 'US', 'UK', 'DE', 'FR', 'CA', 'EU'],
    excludedByTarget: { AI: ['HK'] },
    omitOthersTargets: ['AI'],
    targets,
    othersGroup: rp.othersGroup || '',
  };
})();

const SMART_GROUPS_BASE = JSON.parse(JSON.stringify(smartGroups));

function applyRegionPriority() {
  for (const key of Object.keys(smartGroups)) delete smartGroups[key];
  for (const [key, group] of Object.entries(SMART_GROUPS_BASE)) {
    smartGroups[key] = JSON.parse(JSON.stringify(group));
  }

  const cfg = REGION_PRIORITY;
  if (!cfg || !cfg.enabled) return;

  const targets = Object.entries(cfg.targets || {}).filter(([name]) => smartGroups[name]);
  if (!targets.length) return;

  const regionKeys = [
    ...new Set([
      ...Object.keys(REGION_GROUPS.declared),
      ...targets.flatMap(([, order]) => order || []),
    ]),
  ].filter((k) => smartGroups[k] && smartGroups[k].filter);

  if (cfg.othersGroup && !smartGroups[cfg.othersGroup]) {
    smartGroups[cfg.othersGroup] = {
      type: 'url-test',
      filter: '.*',
      'exclude-filter': regionKeys.map((k) => smartGroups[k].filter).join('|'),
      interval: 300,
      tolerance: 50,
      icon: `${CDN_BASE}/clash-verge-rev/clash-verge-rev.github.io@main/docs/assets/icons/adjust.svg`,
    };
  }

  for (const [name, order] of targets) {
    const base = smartGroups[name];
    const includeOthers = cfg.othersGroup && name !== 'AI';
    const members = [...(order || []), ...(includeOthers ? [cfg.othersGroup] : [])].filter(
      (k) => k && smartGroups[k],
    );
    if (!members.length) continue;
    const maxDelay = Number(cfg.maxDelay) > 0 ? Number(cfg.maxDelay) : 0;
    const baseInterval = Number(cfg.interval) || base.interval || 120;
    // AUTO 与 AI 错峰周期探测（如 AI 120s、AUTO 180s），减轻同一时刻并发打满同一批地区组的瞬时压力
    const staggeredInterval = name === 'AUTO' ? baseInterval + 60 : baseInterval;
    console.log(
      `[地区优先] ${name} = fallback[ ${members.join(' → ')} ]` +
        `${maxDelay ? `（单国 >${maxDelay}ms 顺延，周期 ${staggeredInterval}s）` : ''}`,
    );

    smartGroups[name] = {
      ...base,
      type: 'fallback',
      keepRefs: true,
      proxies: members,
      interval: staggeredInterval,
      ...(maxDelay ? { timeout: maxDelay } : {}),
      lazy: false,
      filter: undefined,
      'exclude-filter': undefined,
    };
  }
}

// ============================================================
// 第四部分：二进制 .mrs + 本地即时规则集提供者（总下载 < 900KB，零 33k 行 YAML 卡顿）
// ============================================================

const mrsDomainCommon = { type: 'http', format: 'mrs', behavior: 'domain', interval: 86400 };
const mrsIpCommon = { type: 'http', format: 'mrs', behavior: 'ipcidr', interval: 86400 };
const localListCommon = { type: 'http', format: 'text', behavior: 'classical', interval: 86400 };

const ruleProviders = {
  // --- 1. 本仓库即时生效的核心精确清单（走 GitHub Raw，推送即生效） ---
  aiStrict: {
    ...localListCommon,
    url: `${RAW_BASE}/ai-strict.list`,
    path: './ruleset/uxiew/ai-strict.list',
  },
  geminiLocal: {
    ...localListCommon,
    url: `${RAW_BASE}/gemini.list`,
    path: './ruleset/uxiew/gemini.list',
  },
  residential: {
    ...localListCommon,
    url: `${RAW_BASE}/residential.list`,
    path: './ruleset/uxiew/residential.list',
  },
  directExtra: {
    ...localListCommon,
    url: `${RAW_BASE}/direct-extra.list`,
    path: './ruleset/uxiew/direct-extra.list',
  },
  forAI: {
    type: 'http',
    format: 'yaml',
    behavior: 'classical',
    interval: 86400,
    url: `${RAW_BASE}/ai.yaml`,
    path: './ruleset/uxiew/ai.yaml',
  },
  forNSFW: {
    ...localListCommon,
    url: `${RAW_BASE}/nsfw.list`,
    path: './ruleset/uxiew/nsfw.list',
  },

  // --- 2. MetaCubeX 官方编译 .mrs 二进制规则集（加载快 10x、省内存 ~70%、零 IP-ASN 移动端卡死） ---
  anthropic: {
    ...mrsDomainCommon,
    url: `${META_MRS_BASE}/geosite/anthropic.mrs`,
    path: './ruleset/metacubex/anthropic.mrs',
  },
  openai: {
    ...mrsDomainCommon,
    url: `${META_MRS_BASE}/geosite/openai.mrs`,
    path: './ruleset/metacubex/openai.mrs',
  },
  gemini: {
    ...mrsDomainCommon,
    url: `${META_MRS_BASE}/geosite/google-deepmind.mrs`,
    path: './ruleset/metacubex/google-deepmind.mrs',
  },
  google: {
    ...mrsDomainCommon,
    url: `${META_MRS_BASE}/geosite/google.mrs`,
    path: './ruleset/metacubex/google.mrs',
  },
  googleip: {
    ...mrsIpCommon,
    url: `${META_MRS_BASE}/geoip/google.mrs`,
    path: './ruleset/metacubex/google-ip.mrs',
  },
  ads: {
    ...mrsDomainCommon,
    url: `${META_MRS_BASE}/geosite/category-ads-all.mrs`,
    path: './ruleset/metacubex/category-ads-all.mrs',
  },
  private: {
    ...mrsDomainCommon,
    url: `${META_MRS_BASE}/geosite/private.mrs`,
    path: './ruleset/metacubex/private.mrs',
  },
  lancidr: {
    ...mrsIpCommon,
    url: `${META_MRS_BASE}/geoip/private.mrs`,
    path: './ruleset/metacubex/private-ip.mrs',
  },
  cn: {
    ...mrsDomainCommon,
    url: `${META_MRS_BASE}/geosite/cn.mrs`,
    path: './ruleset/metacubex/cn.mrs',
  },
  cncidr: {
    ...mrsIpCommon,
    url: `${META_MRS_BASE}/geoip/cn.mrs`,
    path: './ruleset/metacubex/cn-ip.mrs',
  },
  apple: {
    ...mrsDomainCommon,
    url: `${META_MRS_BASE}/geosite/apple.mrs`,
    path: './ruleset/metacubex/apple.mrs',
  },
  icloud: {
    ...mrsDomainCommon,
    url: `${META_MRS_BASE}/geosite/icloud.mrs`,
    path: './ruleset/metacubex/icloud.mrs',
  },
  github: {
    ...mrsDomainCommon,
    url: `${META_MRS_BASE}/geosite/github.mrs`,
    path: './ruleset/metacubex/github.mrs',
  },
  OneDrive: {
    ...mrsDomainCommon,
    url: `${META_MRS_BASE}/geosite/onedrive.mrs`,
    path: './ruleset/metacubex/onedrive.mrs',
  },
  telegram: {
    ...mrsDomainCommon,
    url: `${META_MRS_BASE}/geosite/telegram.mrs`,
    path: './ruleset/metacubex/telegram.mrs',
  },
  telegramcidr: {
    ...mrsIpCommon,
    url: `${META_MRS_BASE}/geoip/telegram.mrs`,
    path: './ruleset/metacubex/telegram-ip.mrs',
  },
  proxy: {
    ...mrsDomainCommon,
    url: `${META_MRS_BASE}/geosite/geolocation-!cn.mrs`,
    path: './ruleset/metacubex/geolocation-not-cn.mrs',
  },
  gfw: {
    ...mrsDomainCommon,
    url: `${META_MRS_BASE}/geosite/gfw.mrs`,
    path: './ruleset/metacubex/gfw.mrs',
  },
  'tld-not-cn': {
    ...mrsDomainCommon,
    url: `${META_MRS_BASE}/geosite/tld-!cn.mrs`,
    path: './ruleset/metacubex/tld-not-cn.mrs',
  },
  applications: {
    type: 'http',
    format: 'yaml',
    behavior: 'classical',
    interval: 86400,
    url: `${CDN_BASE}/Loyalsoldier/clash-rules@release/applications.txt`,
    path: './ruleset/loyalsoldier/applications.yaml',
  },
};

// ============================================================
// 第五部分：桌面端 DNS 配置（IP 型 DoH 零引导死锁 + 分域无泄漏解析）
// ============================================================

const DOH_CN_IP = [
  'https://1.12.12.12/dns-query',
  'https://120.53.53.53/dns-query',
];

const DOH_GLOBAL_IP = [
  'https://1.1.1.1/dns-query',
  'https://1.0.0.1/dns-query',
];

const dnsConfig = {
  enable: true,
  listen: '0.0.0.0:1053',
  ipv6: false,
  'use-system-hosts': true,
  'respect-rules': true,
  'prefer-h3': false,
  'cache-algorithm': 'arc',

  // 仅作纯 IP 兜底引导（所有 DoH 均为 IP 字面量，不依赖 UDP 53 引导，不硬编码私人路由器网关）
  'default-nameserver': ['223.5.5.5', '119.29.29.29'],
  // 节点服务器域名与 DIRECT 出站域名始终直连查国内 IP 型 DoH（不受 respect-rules 代理绕行影响）
  'proxy-server-nameserver': DOH_CN_IP,
  'direct-nameserver': DOH_CN_IP,

  'enhanced-mode': 'fake-ip',
  'fake-ip-range': '198.18.0.1/16',
  'fake-ip-filter': [
    '*.lan',
    '*.local',
    '+.ts.net',
    '*.msftconnecttest.com',
    'localhost.ptlogin2.qq.com',
    '+.stun.*',
    'rule-set:cn,private,directExtra',
    'geosite:cn',
  ],

  // 局域网/Tailscale 走系统解析器，国内域名走国内 IP 型 DoH；
  // 海外域名绝不塞给国内 DNSPod（Fake-IP 下 0ms 合成假 IP，非 Fake-IP 真实解析按 respect-rules 经代理由下方 nameserver 解析）
  'nameserver-policy': {
    '*.lan': 'system',
    '*.local': 'system',
    '+.ts.net': 'system',
    'rule-set:private': 'system',
    'rule-set:cn,directExtra': DOH_CN_IP,
    'geosite:cn': DOH_CN_IP,
  },

  nameserver: DOH_GLOBAL_IP,
  fallback: [],
};

// ============================================================
// 第六部分：九层严格优先级规则生成（Claude / GPT / Gemini 头等保护）
// ============================================================

const getRules = () => {
  const aiTarget = residentialPolicy();
  const aiPolicy = RESIDENTIAL.allAI ? aiTarget : 'AI';
  const gemTarget = geminiPolicy();
  const applePolicy = TRAFFIC.appleDirect ? 'DIRECT' : 'AI';
  const googleToResi = isResidentialOn() && (RESIDENTIAL.geminiToResidential || RESIDENTIAL.allAI);

  // 提取窄 TUN 中的 Google IPv4/IPv6 网段，兜住 WKWebView(GeminiLocal) / Go gRPC(Antigravity) 纯 IP 直连
  const googleIpv4Cidrs = (NARROW_TUN.routeAddress || []).filter((c) => c && c.indexOf(':') < 0);
  const googleIpv6Cidrs = (NARROW_TUN.routeAddress || []).filter((c) => c && c.indexOf(':') >= 0);

  return [
    // ===== 1. 局域网回环与 SSH 22 端口直连（最高优先级，绝不被 TUN/泛域名截胡） =====
    'GEOIP,LAN,DIRECT,no-resolve',
    'RULE-SET,private,DIRECT',
    'RULE-SET,lancidr,DIRECT,no-resolve',
    ...directPorts.map((port) => `DST-PORT,${port},DIRECT`),

    // ===== 2. 协议防漏与 IPv6 快速回退闸门（排在进程与业务规则之前） =====
    // 阻断 UDP 443 迫使浏览器/App 1ms 回退 TCP 443；静态住宅通常无 IPv6 出站，前置 REJECT 触发 Happy Eyeballs 秒走 IPv4
    ...(WEBRTC_GUARD.blockQuic ? ['AND,((NETWORK,udp),(DST-PORT,443)),REJECT'] : []),
    ...(WEBRTC_GUARD.enabled ? WEBRTC_GUARD_RULES.map((r) => `${r},REJECT`) : []),
    ...(RESIDENTIAL.aiStrict ? ['IP-CIDR6,2607:6bc0::/32,REJECT,no-resolve'] : []),
    ...(googleToResi
      ? googleIpv6Cidrs.map((cidr) => `IP-CIDR6,${cidr},REJECT,no-resolve`)
      : []),

    // ===== 3. 应用级进程 / 包名分流（Claude / ChatGPT / Codex / Gemini / Antigravity） =====
    ...APP_PROXY.processes
      .filter(({ type }) => !(FLCLASH_MODE && (type === 'path' || type === 'path-regex')))
      .map(({ value, proxy, type }) => {
        const KINDS = {
          path: 'PROCESS-PATH',
          'path-regex': 'PROCESS-PATH-REGEX',
          'name-regex': 'PROCESS-NAME-REGEX',
          uid: 'UID',
        };
        const kind = KINDS[type] || 'PROCESS-NAME';
        let target = proxy;
        if (isResidentialGroupRef(proxy)) {
          target = residentialPolicy();
        } else if (!isResidentialOn() && isUpstreamGroupRef(proxy)) {
          target = 'AI';
        } else if (proxy === 'AI' && GEMINI_DEDICATED_PROCESS_VALUES.has(value)) {
          target = gemTarget;
        }
        return `${kind},${value},${target}`;
      }),

    'RULE-SET,applications,DIRECT',

    // ===== 4. Claude + OpenAI(ChatGPT/Codex) 严格住宅护盾（双层规则集，100% 零双 IP） =====
    ...(RESIDENTIAL.aiStrict
      ? [
          ...(FLCLASH_MODE ? [] : [`IP-ASN,399358,${aiTarget},no-resolve`]),
          `IP-CIDR,160.79.104.0/21,${aiTarget},no-resolve`,
        ]
      : []),
    ...AI_STATIC_TO_AI.map((rule) => `${rule},AI`),
    ...(RESIDENTIAL.aiStrict
      ? [
          `RULE-SET,aiStrict,${aiTarget}`,
          `RULE-SET,anthropic,${aiTarget}`,
          `RULE-SET,openai,${aiTarget}`,
        ]
      : [
          `RULE-SET,anthropic,${aiPolicy}`,
          `RULE-SET,openai,${aiPolicy}`,
        ]),
    `RULE-SET,residential,${aiTarget}`,

    // ===== 5. Gemini + Google AI 全链路同源护盾（抢在广告拦截、cn 与 co.jp 直连之前） =====
    // 彻底杜绝 Gemini / AI Studio / NotebookLM / Antigravity 任何鉴权、静态或纯 IP 请求掉进 DIRECT 或含 HK 的 AUTO 组
    `RULE-SET,geminiLocal,${gemTarget}`,
    `RULE-SET,gemini,${gemTarget}`,
    `RULE-SET,forAI,${aiPolicy}`,
    `RULE-SET,google,${gemTarget}`,
    `RULE-SET,googleip,${gemTarget},no-resolve`,
    ...googleIpv4Cidrs.map((cidr) => `IP-CIDR,${cidr},${gemTarget},no-resolve`),

    // ===== 6. 恶意关键词与广告域名拦截（排在 AI 遥测之后防误伤，排在 cn / tld-not-cn 之前确保真正生效） =====
    ...rejectKeywords.map((kw) => `DOMAIN-KEYWORD,${kw},REJECT`),
    'RULE-SET,ads,ADS_FILTER',

    // ===== 7. 国内直连与 Apple 省流（排在海外泛代理之前） =====
    ...(TRAFFIC.domesticDirect ? ['RULE-SET,cn,DIRECT', 'GEOSITE,cn,DIRECT'] : []),
    'RULE-SET,directExtra,DIRECT',
    `RULE-SET,apple,${applePolicy}`,
    `RULE-SET,icloud,${TRAFFIC.appleDirect ? 'DIRECT' : 'AUTO'}`,
    'RULE-SET,cncidr,DIRECT,no-resolve',
    'GEOIP,CN,DIRECT,no-resolve',

    // ===== 8. 专项服务策略组（排在 geolocation-!cn / tld-not-cn 之前，不再被全局规则截胡） =====
    'RULE-SET,forNSFW,NSFW',
    'RULE-SET,github,AUTO',
    'RULE-SET,OneDrive,AUTO',
    'RULE-SET,telegram,AUTO',
    'RULE-SET,telegramcidr,AUTO,no-resolve',

    // ===== 9. 海外通用代理与总闸兜底 =====
    'RULE-SET,proxy,AUTO',
    'RULE-SET,gfw,AUTO',
    'RULE-SET,tld-not-cn,AUTO',
    'MATCH,CATCH',
  ];
};

// ============================================================
// 第七部分：用户配置层合并、类型校验与跨项依赖协调
// ============================================================

const CONFIG_TARGETS = {
  residential: () => RESIDENTIAL,
  appProxy: () => APP_PROXY,
  traffic: () => TRAFFIC,
  narrowTun: () => NARROW_TUN,
  regionPriority: () => REGION_PRIORITY,
  webrtcGuard: () => WEBRTC_GUARD,
  aiStaticToAI: () => AI_STATIC_TO_AI,
};

const CONFIG_SWITCHES = {
  keepSubGroups: (v) => {
    KEEP_SUB_GROUPS = v;
  },
  modeGuard: (v) => {
    MODE_GUARD = v;
  },
};

const CONFIG_SCALARS = {
  mode: (v) => {
    setMode(v);
  },
};

const CONFIG_ENUMS = {
  mode: ['clash', 'flclash'],
  'residential.enabled': [true, false, 'auto'],
  'residential.pinMiss': ['reject', 'collect'],
  'residential.upstream.region': ['auto', 'asia', 'americas', 'europe', 'global'],
  'residential.upstream.inject': ['fill', 'strip', 'override', false],
  'narrowTun.stack': ['Mixed', 'gvisor', 'system'],
};

const isPlainObject = (v) => !!v && typeof v === 'object' && !Array.isArray(v);
function describeValue(v) {
  if (Array.isArray(v)) return '数组';
  if (v === null) return 'null';
  if (isPlainObject(v)) return '对象';
  if (typeof v === 'boolean') return '布尔 true/false';
  if (typeof v === 'number') return '数字';
  if (typeof v === 'string') return '字符串';
  return typeof v;
}

const CONFIG_GUARDS = {
  'residential.primary': (v, target, k, sink) => {
    if (typeof v === 'string') return false;
    target[k] = { invalid: describeValue(v) };
    sink.bad.push(
      `residential.primary 只接受节点名（字符串），收到${describeValue(v)} —— 已按锁定失败处理（住宅出口只剩 REJECT）`,
    );
    return true;
  },
};

function sameKind(cur, v) {
  if (Array.isArray(cur)) return Array.isArray(v);
  if (isPlainObject(cur)) return isPlainObject(v);
  return typeof v === typeof cur;
}

function normalizeProcesses(src) {
  const out = [];
  if (!src) return out;
  if (Array.isArray(src)) return src;
  if (typeof src !== 'object') return out;
  for (const [proxy, list] of Object.entries(src)) {
    if (!proxy || !Array.isArray(list)) continue;
    for (const item of list) {
      if (typeof item === 'string') out.push({ value: item, proxy });
      else if (item && typeof item === 'object' && !Array.isArray(item)) out.push({ ...item, proxy });
    }
  }
  return out;
}

const MIXED_ITEM_ARRAYS = new Set(['residential.nodes']);
const STRING_ITEM_ARRAYS = new Set(['aiStaticToAI', 'narrowTun.routeAddress', 'narrowTun.aiRouteAddress']);
const ARRAY_REQUIRED = {
  'appProxy.processes': ['value', 'proxy'],
  'appProxy.ports': ['name', 'port', 'proxy'],
};

function missingFields(here, item) {
  const need = ARRAY_REQUIRED[here];
  if (!need || !isPlainObject(item)) return [];
  return need.filter((f) => item[f] == null || item[f] === '');
}

function arrayIdentity(item) {
  if (isPlainObject(item)) {
    const t = item.type == null ? '' : String(item.type);
    if (item.value != null) return `${t}|${item.value}`;
    if (item.name != null) return `${t}|${item.name}`;
    if (item.port != null) return `${t}|${item.port}`;
    try {
      return `json|${JSON.stringify(item)}`;
    } catch {
      return 'json|';
    }
  }
  return String(item);
}

function applyArrayPatch(here, arr, patch, sink) {
  let items = patch;
  let replace = false;
  if (!Array.isArray(patch)) {
    if (isPlainObject(patch) && Array.isArray(patch.items)) {
      if (patch.mode !== undefined && patch.mode !== 'replace' && patch.mode !== 'append') {
        sink.bad.push(
          `${here} 包装写法只支持 { mode: 'replace' | 'append', items: [...] }，收到 mode: ${JSON.stringify(patch.mode)}`,
        );
        return;
      }
      replace = patch.mode !== 'append';
      items = patch.items;
    } else {
      sink.bad.push(`${here} 需要数组或 { mode: 'replace', items: [...] }，收到${describeValue(patch)}`);
      return;
    }
  }

  const strArr =
    STRING_ITEM_ARRAYS.has(here) || (arr.length > 0 && arr.every((x) => typeof x === 'string'));
  const mixedItems = MIXED_ITEM_ARRAYS.has(here);
  const removes = new Set();
  const adds = [];
  for (const it of items) {
    if (isPlainObject(it) && it.remove != null) {
      removes.add(it.remove === true ? arrayIdentity(it) : String(it.remove));
      continue;
    }
    if (strArr && typeof it !== 'string') {
      sink.bad.push(`${here} 的每一项都需要字符串，收到${describeValue(it)}`);
      return;
    }
    if (!strArr && !isPlainObject(it) && !(mixedItems && typeof it === 'string')) {
      sink.bad.push(`${here} 的每一项都需要对象，收到${describeValue(it)}`);
      return;
    }
    adds.push(it);
  }

  const out = [];
  const idx = new Map();
  let dropped = 0;
  for (const x of replace ? [] : arr) {
    const id = arrayIdentity(x);
    const hit =
      removes.has(id) ||
      removes.has(String(x)) ||
      (isPlainObject(x) && (removes.has(String(x.value)) || removes.has(String(x.name))));
    if (hit) {
      dropped++;
      continue;
    }
    if (idx.has(id)) continue;
    idx.set(id, out.length);
    out.push(x);
  }

  let added = 0;
  let updated = 0;
  for (const it of adds) {
    const id = arrayIdentity(it);
    const at = idx.get(id);
    const prev = at === undefined ? undefined : out[at];
    const merged = prev !== undefined && isPlainObject(prev) && isPlainObject(it) ? { ...prev, ...it } : it;
    const miss = missingFields(here, merged);
    if (miss.length) {
      sink.bad.push(`${here} 的条目缺少 ${miss.join(' / ')}：${JSON.stringify(it)}`);
      continue;
    }
    if (prev !== undefined) {
      if (isPlainObject(prev) && isPlainObject(it)) Object.assign(prev, it);
      else out[at] = it;
      updated++;
    } else {
      idx.set(id, out.length);
      out.push(it);
      added++;
    }
  }

  arr.length = 0;
  arr.push(...out);

  const bits = [];
  if (replace) bits.push('整体替换');
  if (added) bits.push(`追加 ${added}`);
  if (updated) bits.push(`覆盖 ${updated}`);
  if (dropped) bits.push(`删除 ${dropped}`);
  sink.applied.push(`${here}[]${bits.length ? `（${bits.join('，')}）` : '（无变化）'}`);
}

let CONFIG_DIAGNOSTICS = {
  linkages: [],
  warnings: [],
  errors: [],
  touchedKeys: [],
};

function recordLinkage(msg) {
  CONFIG_DIAGNOSTICS.linkages.push(msg);
  console.log(`[配置联动] ${msg}`);
}
function recordConfigWarn(msg) {
  CONFIG_DIAGNOSTICS.warnings.push(msg);
  console.log(`[配置校验] ${msg}`);
}
function recordConfigError(msg) {
  CONFIG_DIAGNOSTICS.errors.push(msg);
  console.log(`[配置校验] ${msg}`);
}
function markTouchedKey(key) {
  const clean = String(key).replace(/\[\].*$/, '').replace(/=.*$/, '');
  if (clean && CONFIG_DIAGNOSTICS.touchedKeys.indexOf(clean) < 0) {
    CONFIG_DIAGNOSTICS.touchedKeys.push(clean);
  }
}
function wasKeyTouched(prefix) {
  return CONFIG_DIAGNOSTICS.touchedKeys.some(
    (k) => k === prefix || k.indexOf(`${prefix}.`) === 0,
  );
}

function applyConfigFields(path, target, patch, sink) {
  for (const k of Object.keys(patch)) {
    const v = patch[k];
    const here = path ? `${path}.${k}` : k;
    if (!Object.prototype.hasOwnProperty.call(target, k)) {
      sink.unknown.push(`${here}（可用：${Object.keys(target).join(' / ')}）`);
      continue;
    }
    const cur = target[k];
    if (here === 'appProxy.processes') {
      let patchV = v;
      if (isPlainObject(v) && Object.prototype.hasOwnProperty.call(v, 'items')) {
        patchV = { ...v, items: normalizeProcesses(v.items) };
      } else if (!Array.isArray(v)) {
        patchV = normalizeProcesses(v);
      }
      applyArrayPatch(here, cur, patchV, sink);
      markTouchedKey(here);
      continue;
    }
    if (isPlainObject(cur) && isPlainObject(v)) {
      applyConfigFields(here, cur, v, sink);
      continue;
    }
    if (Array.isArray(cur)) {
      let patchV = v;
      if (
        path === 'regionPriority.targets' &&
        Array.isArray(v) &&
        !v.some((it) => isPlainObject(it) && it.remove != null)
      ) {
        patchV = { mode: 'replace', items: v };
      }
      applyArrayPatch(here, cur, patchV, sink);
      markTouchedKey(here);
      continue;
    }
    const guard = CONFIG_GUARDS[here];
    if (guard && guard(v, target, k, sink)) {
      markTouchedKey(here);
      continue;
    }
    const allowed = CONFIG_ENUMS[here];
    if (allowed) {
      if (allowed.indexOf(v) < 0) {
        sink.bad.push(
          `${here} 只能是 ${allowed.map((x) => JSON.stringify(x)).join(' / ')}，收到 ${JSON.stringify(v)}`,
        );
        continue;
      }
      target[k] = v;
      sink.applied.push(here);
      markTouchedKey(here);
      continue;
    }
    if (!sameKind(cur, v)) {
      sink.bad.push(`${here} 需要${describeValue(cur)}，收到${describeValue(v)}`);
      continue;
    }
    target[k] = v;
    sink.applied.push(here);
    markTouchedKey(here);
  }
}

function applyConfigLayer(label, src) {
  const sink = { applied: [], unknown: [], bad: [] };
  for (const k of Object.keys(src)) {
    const v = src[k];
    if (CONFIG_TARGETS[k]) {
      const tgt = CONFIG_TARGETS[k]();
      if (Array.isArray(tgt)) {
        applyArrayPatch(k, tgt, v, sink);
        markTouchedKey(k);
        continue;
      }
      if (!isPlainObject(v)) {
        sink.bad.push(`${k} 需要对象，收到${describeValue(v)}`);
        continue;
      }
      applyConfigFields(k, tgt, v, sink);
    } else if (CONFIG_SWITCHES[k]) {
      if (typeof v !== 'boolean') {
        sink.bad.push(`${k} 需要布尔 true/false，收到${describeValue(v)}`);
        continue;
      }
      CONFIG_SWITCHES[k](v);
      sink.applied.push(k);
      markTouchedKey(k);
    } else if (CONFIG_SCALARS[k]) {
      const allowed = CONFIG_ENUMS[k];
      if (typeof v !== 'string' || (allowed && allowed.indexOf(v) < 0)) {
        sink.bad.push(
          `${k} 只能是 ${(allowed || []).map((x) => JSON.stringify(x)).join(' / ')}，收到 ${JSON.stringify(v)}`,
        );
        continue;
      }
      CONFIG_SCALARS[k](v);
      sink.applied.push(`${k}=${v}`);
      markTouchedKey(k);
    } else {
      sink.unknown.push(
        `${k}（可用：${[
          ...Object.keys(CONFIG_TARGETS),
          ...Object.keys(CONFIG_SWITCHES),
          ...Object.keys(CONFIG_SCALARS),
        ].join(' / ')}）`,
      );
    }
  }
  if (sink.applied.length) console.log(`[配置覆写] ${label}：已应用 ${sink.applied.join(' / ')}`);
  if (sink.unknown.length) console.log(`[配置覆写] ${label}：忽略未知项 ${sink.unknown.join('；')}`);
  if (sink.bad.length) console.log(`[配置覆写] ${label}：${sink.bad.join('；')} —— 已忽略上述项`);
}

function reconcileConfigDependencies() {
  const RESERVED_NAMES = new Set([
    'DIRECT',
    'REJECT',
    'REJECT-DROP',
    'PASS',
    'COMPATIBLE',
    'GLOBAL',
    'MATCH',
    '🚀 全部节点',
  ]);
  const defaultResiGroup = DEFAULT_SNAPSHOT.residential.group;
  const defaultUpGroup = DEFAULT_SNAPSHOT.residential.upstream.group;

  if (typeof RESIDENTIAL.group === 'string') {
    const trimmed = RESIDENTIAL.group.trim();
    if (trimmed !== RESIDENTIAL.group) {
      recordConfigError(`residential.group「${RESIDENTIAL.group}」含首尾空格 → 已修正为「${trimmed || defaultResiGroup}」`);
      RESIDENTIAL.group = trimmed;
    }
    if (!RESIDENTIAL.group || RESERVED_NAMES.has(RESIDENTIAL.group.toUpperCase()) || SMART_GROUPS_BASE[RESIDENTIAL.group]) {
      recordConfigError(`residential.group「${RESIDENTIAL.group || '(空)'}」为空或重名 → 已回退为「${defaultResiGroup}」`);
      RESIDENTIAL.group = defaultResiGroup;
    }
  }
  if (RESIDENTIAL.upstream && typeof RESIDENTIAL.upstream.group === 'string') {
    const trimmedUp = RESIDENTIAL.upstream.group.trim();
    if (trimmedUp !== RESIDENTIAL.upstream.group) {
      recordConfigError(`residential.upstream.group「${RESIDENTIAL.upstream.group}」含首尾空格 → 已修正为「${trimmedUp || defaultUpGroup}」`);
      RESIDENTIAL.upstream.group = trimmedUp;
    }
    if (
      !RESIDENTIAL.upstream.group ||
      RESERVED_NAMES.has(RESIDENTIAL.upstream.group.toUpperCase()) ||
      SMART_GROUPS_BASE[RESIDENTIAL.upstream.group] ||
      RESIDENTIAL.upstream.group === RESIDENTIAL.group
    ) {
      const fallbackUp = RESIDENTIAL.group === defaultUpGroup ? `${RESIDENTIAL.group}-前置` : defaultUpGroup;
      recordConfigError(`residential.upstream.group「${RESIDENTIAL.upstream.group || '(空)'}」非法或重名 → 已回退为「${fallbackUp}」`);
      RESIDENTIAL.upstream.group = fallbackUp;
    }
  }

  if (RESIDENTIAL.group !== defaultResiGroup) {
    let migrated = 0;
    for (const item of APP_PROXY.ports) {
      if (item && item.proxy === defaultResiGroup) {
        item.proxy = RESIDENTIAL.group;
        migrated++;
      }
    }
    for (const item of APP_PROXY.processes) {
      if (item && item.proxy === defaultResiGroup) {
        item.proxy = RESIDENTIAL.group;
        migrated++;
      }
    }
    if (migrated) {
      recordLinkage(`residential.group 已改为「${RESIDENTIAL.group}」 → 同步迁移 ${migrated} 条端口/进程规则`);
    }
  }

  const legacyPort = Number(RESIDENTIAL.dedicatedPort);
  if (Number.isInteger(legacyPort) && legacyPort > 0 && legacyPort <= 65535) {
    const existing = APP_PROXY.ports.find((p) => p && p.name === 'residential-in');
    if (!existing) {
      APP_PROXY.ports.unshift({ name: 'residential-in', port: legacyPort, proxy: RESIDENTIAL.group });
      recordLinkage(`residential.dedicatedPort=${legacyPort} → 已折入 appProxy.ports`);
    } else if (!wasKeyTouched('appProxy.ports') && Number(existing.port) !== legacyPort) {
      existing.port = legacyPort;
      recordLinkage(`residential.dedicatedPort=${legacyPort} → 已同步更新 residential-in 端口`);
    }
    RESIDENTIAL.dedicatedPort = 0;
  } else if (RESIDENTIAL.dedicatedPort) {
    recordConfigWarn(`residential.dedicatedPort=${JSON.stringify(RESIDENTIAL.dedicatedPort)} 不是合法端口号（1-65535），已忽略`);
    RESIDENTIAL.dedicatedPort = 0;
  }

  if (RESIDENTIAL.allAI) {
    if (!RESIDENTIAL.aiStrict) {
      RESIDENTIAL.aiStrict = true;
      recordLinkage('residential.allAI=true 强依赖 aiStrict 同源与 IPv6 回退保护 → 已自动开启 residential.aiStrict=true');
    }
    if (!RESIDENTIAL.geminiToResidential) {
      RESIDENTIAL.geminiToResidential = true;
      recordLinkage('residential.allAI=true → 已联动将 Gemini + Google 全链路一并切至住宅出口');
    }
    if (RESIDENTIAL.enabled !== false) {
      recordConfigWarn('residential.allAI=true 会将 Google / YouTube 等全量流量送入住宅出口，按 GB 计费家宽慎开');
    }
  } else if (RESIDENTIAL.geminiToResidential && RESIDENTIAL.enabled !== false) {
    recordLinkage('residential.geminiToResidential=true：Gemini 与 Google 账号/API/IP 段已原子锁定至住宅出口（含 Google IPv6 快速回退）');
  }

  if (
    RESIDENTIAL.enabled !== false &&
    !RESIDENTIAL.pinOnly &&
    RESIDENTIAL.nodePattern === DEFAULT_SNAPSHOT.residential.nodePattern
  ) {
    recordConfigWarn("residential.pinOnly=false 但 nodePattern 仍为默认宽正则，订阅自带共享家宽也会进组；若只用自备节点建议收窄为 '🏠|IP-'");
  }

  if (RESIDENTIAL.upstream && !RESIDENTIAL.upstream.enabled && RESIDENTIAL.upstream.inject !== false) {
    const prevInject = RESIDENTIAL.upstream.inject;
    RESIDENTIAL.upstream.inject = false;
    if (wasKeyTouched('residential.upstream.inject')) {
      recordLinkage(`residential.upstream.enabled=false 与 upstream.inject=${JSON.stringify(prevInject)} 冲突 → 已自动设为 false`);
    }
  }

  if (AI_STATIC_TO_AI.length > 0) {
    const CORE_AUTH_DOMAINS = new Set([
      'claude.ai',
      'api.anthropic.com',
      'anthropic.com',
      'chatgpt.com',
      'chat.com',
      'openai.com',
      'gemini.google.com',
      'aistudio.google.com',
      'challenges.cloudflare.com',
      'auth0.openai.com',
      'cursor.com',
      'poe.com',
    ]);
    const cleanedStatic = [];
    for (const rawRule of AI_STATIC_TO_AI) {
      const parts = String(rawRule).split(',').map((s) => s.trim()).filter(Boolean);
      if (parts.length < 2) {
        recordConfigWarn(`aiStaticToAI 条目「${rawRule}」格式不完整（需如 DOMAIN,downloads.claude.ai），已跳过`);
        continue;
      }
      if (parts.length >= 3 && parts[2].toUpperCase() === 'AI') {
        recordConfigWarn(`aiStaticToAI 条目「${rawRule}」无需自带 ,AI 后缀 → 已规范为「${parts[0]},${parts[1]}」`);
      }
      const kind = parts[0].toUpperCase();
      const domain = parts[1].toLowerCase();
      if (CORE_AUTH_DOMAINS.has(domain)) {
        recordConfigWarn(`aiStaticToAI 包含核心登录/API 域名「${kind},${parts[1]}」，会导致同一会话双出口 IP 风险`);
      }
      cleanedStatic.push(`${kind},${parts[1]}`);
    }
    AI_STATIC_TO_AI.length = 0;
    AI_STATIC_TO_AI.push(...new Set(cleanedStatic));
    if (RESIDENTIAL.enabled === false && AI_STATIC_TO_AI.length > 0) {
      recordLinkage('residential.enabled=false 时 AI 流量已统一走 AI 组，aiStaticToAI 等效冗余');
    }
  }

  if (REGION_PRIORITY && isPlainObject(REGION_PRIORITY.targets)) {
    const validRegions = new Set(Object.keys(REGION_GROUPS.declared));
    for (const [targetName, list] of Object.entries(REGION_PRIORITY.targets)) {
      if (!Array.isArray(list)) continue;
      const unknownRegions = list.filter((code) => !validRegions.has(code));
      if (unknownRegions.length) {
        recordConfigWarn(`regionPriority.targets.${targetName} 含未声明地区「${unknownRegions.join(', ')}」 → 已自动忽略`);
      }
      const filtered = [...new Set(list.filter((code) => validRegions.has(code)))];
      list.length = 0;
      list.push(...filtered);
      if (targetName === 'AI' && filtered.indexOf('HK') >= 0) {
        recordConfigWarn('regionPriority.targets.AI 包含受限地区 HK：Claude / ChatGPT / Gemini 落入香港节点通常直接触发 403 或地区封锁');
      }
    }
    if (
      !REGION_PRIORITY.enabled &&
      (wasKeyTouched('regionPriority.targets') ||
        wasKeyTouched('regionPriority.maxDelay') ||
        wasKeyTouched('regionPriority.othersGroup'))
    ) {
      recordLinkage('regionPriority.enabled=false 时，targets / maxDelay / othersGroup 顺序配置不生效');
    }
  }

  for (const [label, list] of [
    ['appProxy.ports', APP_PROXY.ports],
    ['appProxy.processes', APP_PROXY.processes],
  ]) {
    for (const item of list) {
      if (!item || typeof item.proxy !== 'string') continue;
      const trimmed = item.proxy.trim();
      if (trimmed !== item.proxy) {
        recordConfigError(`${label} 落点「${item.proxy}」含首尾空格 → 已修正为「${trimmed}」`);
        item.proxy = trimmed;
      }
      if (
        isUpstreamGroupRef(item.proxy) &&
        (RESIDENTIAL.enabled === false || !(RESIDENTIAL.upstream && RESIDENTIAL.upstream.enabled))
      ) {
        recordLinkage(`${label} 指向已停用前置组「${item.proxy}」 → 已自动改投 AI 组`);
        item.proxy = 'AI';
      }
    }
  }

  if (FLCLASH_MODE) {
    const skipped = [];
    if (wasKeyTouched('narrowTun')) skipped.push('narrowTun');
    if (wasKeyTouched('appProxy.ports')) skipped.push('appProxy.ports');
    if (skipped.length) {
      recordLinkage(`mode='flclash' 手机端由客户端接管 VPN TUN 与端口，桌面专属项 ${skipped.join(' / ')} 已跳过`);
    }
  } else if (WEBRTC_GUARD.enabled) {
    if (!NARROW_TUN.enabled) {
      recordConfigWarn('webrtcGuard.enabled=true 但 narrowTun.enabled=false：请确认客户端已开全局 TUN，否则系统代理拦不住 UDP STUN');
    } else if (!NARROW_TUN.includeAI) {
      recordLinkage("webrtcGuard.enabled=true → 已自动向窄 TUN 补充 198.18.0.0/16 与 dns-hijack: ['any:53']");
    }
  }
}

function resetConfigTargets() {
  for (const k of Object.keys(CONFIG_TARGETS)) {
    const live = CONFIG_TARGETS[k]();
    const snap = DEFAULT_SNAPSHOT[k];
    const copy = JSON.parse(JSON.stringify(snap));
    if (Array.isArray(live)) {
      live.length = 0;
      live.push(...copy);
    } else {
      for (const f of Object.keys(copy)) live[f] = copy[f];
    }
  }
  APP_PROXY.processes = normalizeProcesses(APP_PROXY.processes);
  KEEP_SUB_GROUPS = DEFAULT_SNAPSHOT.keepSubGroups;
  MODE_GUARD = DEFAULT_SNAPSHOT.modeGuard;
  primaryInvalid = false;
  primaryInvalidWarned = false;
  residentialActive = null;
  INJECTED_RESI_NODES = [];
  AUTO_DIALER_NODES = [];
  CONFIG_DIAGNOSTICS = { linkages: [], warnings: [], errors: [], touchedKeys: [] };
  setMode(DEFAULT_SNAPSHOT.mode);
}

function applyUserConfig(config) {
  resetConfigTargets();
  const KEY = config['x-smart'] ? 'x-smart' : config['+x-smart'] ? '+x-smart' : '';
  const layers = [];
  if (isPlainObject(USER_CONFIG) && Object.keys(USER_CONFIG).length) {
    layers.push(['USER_CONFIG', USER_CONFIG]);
  }
  if (KEY && isPlainObject(config[KEY])) {
    layers.push([`覆写 YAML 的 ${KEY}`, config[KEY]]);
  } else if (KEY) {
    console.log(`[配置覆写] 覆写 YAML 的 ${KEY} 不是对象（收到${describeValue(config[KEY])}） → 已忽略`);
  }
  for (const [label, src] of layers) applyConfigLayer(label, src);
  reconcileConfigDependencies();
  delete config['x-smart'];
  delete config['+x-smart'];
}

// ============================================================
// 第八部分：住宅 / 独享节点一行串解析、注入与洲际跳板自适应
// ============================================================

let INJECTED_RESI_NODES = [];
let AUTO_DIALER_NODES = [];

const UPSTREAM_REGION_PRESETS = {
  asia: {
    group: '前置-亚洲',
    label: '亚洲',
    hintRe:
      /日本|东京|東京|大阪|名古屋|新加坡|狮城|獅城|韩国|韓國|首尔|首爾|台湾|台灣|台北|香港|越南|马来|泰国|菲律宾|🇯🇵|🇸🇬|🇰🇷|🇹🇼|🇭🇰|🇻🇳|🇲🇾|🇹🇭|🇵🇭|(?:^|[^A-Za-z])(?:JP|JPN|Japan|Tokyo|Osaka|SG|SGP|Singapore|KR|KOR|Korea|Seoul|TW|Taiwan|Taipei|HK|HKG|VN|MY|TH|PH)(?:[^A-Za-z]|$)/i,
    filter: DEFAULT_SNAPSHOT.residential.upstream.filter,
  },
  americas: {
    group: '前置-美洲',
    label: '美洲',
    hintRe:
      /美国|美國|洛杉矶|洛杉磯|圣何塞|聖荷西|西雅图|芝加哥|纽约|达拉斯|硅谷|亚特兰大|迈阿密|加拿大|多伦多|多倫多|温哥华|溫哥華|蒙特利尔|墨西哥|巴西|阿根廷|智利|🇺🇸|🇨🇦|🇲🇽|🇧🇷|🇦🇷|🇨🇱|(?:^|[^A-Za-z])(?:US|USA|States|America|American|LAX|SJC|SFO|SEA|ORD|JFK|EWR|IAD|DFW|MIA|CA|CAN|Canada|Toronto|Vancouver|Montreal|MX|Mexico|BR|Brazil)(?:[^A-Za-z]|$)/i,
    filter: [
      SMART_GROUPS_BASE.US.filter,
      SMART_GROUPS_BASE.CA.filter,
      '墨西哥|巴西|阿根廷|智利|(?:^|[^A-Za-z])(?:MX|BR|AR|CL|Mexico|Brazil)(?:[^A-Za-z]|$)|🇲🇽|🇧🇷|🇦🇷|🇨🇱',
    ].join('|'),
  },
  europe: {
    group: '前置-欧洲',
    label: '欧洲',
    hintRe:
      /英国|英國|伦敦|倫敦|德国|德國|法兰克福|法蘭克福|柏林|法国|法國|巴黎|荷兰|荷蘭|阿姆斯特丹|瑞士|苏黎世|欧洲|歐洲|欧盟|歐盟|爱尔兰|都柏林|瑞典|芬兰|挪威|丹麦|意大利|西班牙|波兰|奥地利|比利时|葡萄牙|罗马尼亚|🇬🇧|🇩🇪|🇫🇷|🇳🇱|🇨🇭|🇪🇺|🇮🇪|🇸🇪|🇫🇮|🇳🇴|🇩🇰|🇮🇹|🇪🇸|🇵🇱|🇦🇹|🇧🇪|🇵🇹|🇷🇴|(?:^|[^A-Za-z])(?:UK|GB|GBR|Britain|London|DE|DEU|Germany|Frankfurt|Berlin|FR|FRA|France|Paris|NL|Netherlands|Amsterdam|CH|Zurich|EU|Europe|IE|Dublin|SE|FI|NO|DK|IT|ES|PL|AT|BE|PT|RO)(?:[^A-Za-z]|$)/i,
    filter: [
      SMART_GROUPS_BASE.UK.filter,
      SMART_GROUPS_BASE.DE.filter,
      SMART_GROUPS_BASE.FR.filter,
      SMART_GROUPS_BASE.EU.filter,
    ].join('|'),
  },
  global: {
    group: '前置-全球',
    label: '全球',
    hintRe: null,
    filter: '.*',
  },
};

function inferExitContinent(proxies) {
  const candidates = [];
  const resolved = resolvePrimaryName(proxies);
  if (resolved) candidates.push(resolved);
  const rawPrimary = primaryNameSetting();
  if (rawPrimary && rawPrimary !== resolved) candidates.push(rawPrimary);
  if (RESIDENTIAL.prefer) candidates.push(String(RESIDENTIAL.prefer));
  for (const n of INJECTED_RESI_NODES) {
    if (n && n.name) candidates.push(n.name);
  }
  if (!candidates.length && Array.isArray(proxies)) {
    try {
      const resiRe = new RegExp(RESIDENTIAL.nodePattern);
      const infoRe = INFO_NODE_PATTERN ? new RegExp(INFO_NODE_PATTERN) : null;
      const matched = proxies
        .filter((p) => p && typeof p.name === 'string' && resiRe.test(p.name) && !(infoRe && infoRe.test(p.name)))
        .map((p) => p.name);
      if (matched.length === 1) candidates.push(matched[0]);
    } catch {
      // ignore invalid custom regex
    }
  }
  for (const text of candidates) {
    if (UPSTREAM_REGION_PRESETS.americas.hintRe.test(text)) return 'americas';
    if (UPSTREAM_REGION_PRESETS.europe.hintRe.test(text)) return 'europe';
    if (UPSTREAM_REGION_PRESETS.asia.hintRe.test(text)) return 'asia';
  }
  return 'asia';
}

const PROXY_SCHEMES = {
  http: { type: 'http' },
  https: { type: 'http', tls: true },
  socks: { type: 'socks5' },
  socks5: { type: 'socks5' },
  socks5h: { type: 'socks5' },
};

function splitHostPort(hostPort) {
  const s = String(hostPort).trim();
  if (s.startsWith('[')) {
    const close = s.indexOf(']');
    if (close > 0) {
      return { host: s.slice(0, close + 1), port: s.slice(close + 1).replace(/^:/, '') };
    }
  }
  const i = s.lastIndexOf(':');
  if (i <= 0) return { host: s, port: '' };
  return { host: s.slice(0, i), port: s.slice(i + 1) };
}

function decodeAuth(text) {
  try {
    return decodeURIComponent(text);
  } catch {
    return text;
  }
}

function parseProxyNode(raw) {
  const text = String(raw == null ? '' : raw).trim();
  if (!text) return { error: '空字符串' };

  let body = text;
  let name = '';
  const hash = body.lastIndexOf('#');
  if (hash >= 0) {
    name = body.slice(hash + 1).trim();
    body = body.slice(0, hash).trim();
  }

  let scheme = '';
  let type = 'http';
  let tls = false;
  const m = body.match(/^([A-Za-z][A-Za-z0-9+.-]*):\/\/([\s\S]*)$/);
  if (m) {
    scheme = m[1].toLowerCase();
    body = m[2];
    const hit = PROXY_SCHEMES[scheme];
    if (!hit) {
      return {
        error: `不支持的协议 ${scheme}://（只支持 http / https / socks5 / socks5h；ss、vmess、trojan 请按对象填写）`,
      };
    }
    type = hit.type;
    tls = !!hit.tls;
  }

  let username = '';
  let password = '';
  let note = '';
  const at = body.lastIndexOf('@');
  if (at >= 0) {
    const auth = body.slice(0, at);
    body = body.slice(at + 1);
    const c = auth.indexOf(':');
    if (c < 0) {
      username = decodeAuth(auth);
    } else {
      username = decodeAuth(auth.slice(0, c));
      password = decodeAuth(auth.slice(c + 1));
    }
  } else if (!scheme && !body.startsWith('[')) {
    const parts = body.split(':');
    if (parts.length >= 5 && PROXY_SCHEMES[parts[0].toLowerCase()]) {
      const hit = PROXY_SCHEMES[parts[0].toLowerCase()];
      type = hit.type;
      tls = !!hit.tls;
      parts.shift();
    }
    if (parts.length >= 3) {
      body = `${parts[0]}:${parts[1]}`;
      username = decodeAuth(parts[2] || '');
      password = decodeAuth(parts.slice(3).join(':'));
      if (parts.length > 4) {
        note = `第 5 段起被并入密码（${parts.slice(4).join(':')}）`;
      }
    }
  }

  const slash = body.indexOf('/');
  if (slash >= 0) body = body.slice(0, slash);
  const { host, port } = splitHostPort(body);
  const portNum = Number(port);
  if (!host) return { error: '缺少服务器地址' };
  if (!port || !Number.isInteger(portNum) || portNum < 1 || portNum > 65535) {
    return { error: `端口不合法「${port || '(空)'}」（须为 1-65535）` };
  }

  let autoName = false;
  if (!name) {
    const short = host.length > 28 ? `${host.slice(0, 28)}…` : host;
    name = `🏠IP-${short}`;
    autoName = true;
  }
  const node = { name, type, server: host, port: portNum };
  if (tls) node.tls = true;
  if (username) node.username = username;
  if (password) node.password = password;
  return { node, autoName, note };
}

function normalizeResidentialNodes(input) {
  const out = new Map();
  for (const item of Array.isArray(input) ? input : []) {
    let node = null;
    let autoNamed = false;
    if (typeof item === 'string') {
      const parsed = parseProxyNode(item);
      if (parsed.error) {
        console.log(`[住宅出口] 节点串解析失败（${parsed.error}），已跳过`);
        continue;
      }
      node = parsed.node;
      autoNamed = !!parsed.autoName;
      if (parsed.note) console.log(`[住宅出口] 节点「${node.name}」提示：${parsed.note}`);
    } else if (item && typeof item === 'object' && !Array.isArray(item)) {
      node = Object.assign({}, item);
    } else {
      continue;
    }
    if (!node.name || !node.server || !node.port) {
      console.log(`[住宅出口] 节点「${node.name || '(未命名)'}」缺少 name / server / port，已跳过`);
      continue;
    }
    if (autoNamed && out.has(node.name)) node.name = `${node.name}:${node.port}`;
    if (out.has(node.name)) {
      console.log(`[住宅出口] 节点名「${node.name}」重复，后一条覆盖前一条`);
      out.delete(node.name);
    }
    out.set(node.name, node);
  }
  return [...out.values()];
}

function applyResidentialNodes(config) {
  const list = normalizeResidentialNodes(RESIDENTIAL.nodes);
  if (!list.length) return;
  if (RESIDENTIAL.enabled === false) {
    console.log('[住宅出口] residential.enabled = false：不注入 residential.nodes，AI 改走 AI 组');
    return;
  }
  const up = RESIDENTIAL.upstream || {};
  const hop = up.enabled !== false && up.inject !== 'strip' && up.inject !== false ? up.group : '';
  const names = new Set(list.map((n) => n.name));
  config.proxies = (config.proxies || []).filter((p) => p && !names.has(p.name));
  INJECTED_RESI_NODES = [];
  AUTO_DIALER_NODES = [];
  let re = null;
  try {
    re = new RegExp(RESIDENTIAL.nodePattern);
  } catch {
    re = null;
  }
  for (const n of list) {
    const hadExplicitDialer = !!n['dialer-proxy'];
    const node = Object.assign({}, n, {
      name: n.name,
      type: n.type || 'http',
      server: n.server,
      port: Number(n.port),
      udp: n.udp === undefined ? false : !!n.udp,
    });
    if (hop && !hadExplicitDialer) {
      node['dialer-proxy'] = hop;
      AUTO_DIALER_NODES.push(node);
    }
    config.proxies.push(node);
    INJECTED_RESI_NODES.push(node);
    if (!RESIDENTIAL.pinOnly && re && !re.test(n.name)) {
      console.log(
        `[住宅出口] 自备节点「${n.name}」未命中 nodePattern，已作为显式头部成员加入「${RESIDENTIAL.group}」并排除出地区/跳板组`,
      );
    }
  }
  const rawPrimary = RESIDENTIAL.primary;
  if (typeof rawPrimary === 'string' && !rawPrimary.trim()) {
    RESIDENTIAL.primary = list[0].name;
    console.log(`[住宅出口] residential.primary 留空 → 自动锁定首台自备节点「${list[0].name}」`);
  }
  console.log(
    `[住宅出口] 已注入 ${list.length} 台自备节点${hop ? '（自动挂载前置跳板）' : '（直连网关）'}`,
  );
}

// ============================================================
// 第九部分：主流程 main(config)
// ============================================================

function main(config) {
  if (!config) throw new Error('配置对象为空');

  applyUserConfig(config);
  applyRegionPriority();

  // FlClash v0.9.1+ 骨架配置兼容：仅修 DNS，避免生成悬空组引用导致整机断网
  const isSkeleton =
    FLCLASH_MODE &&
    !(Array.isArray(config.proxies) && config.proxies.length > 0) &&
    !(config['proxy-providers'] && Object.keys(config['proxy-providers']).length > 0) &&
    !(Array.isArray(config.rules) && config.rules.length > 0);
  if (isSkeleton) {
    const d = Object.assign({}, dnsConfig);
    delete d.listen;
    config.dns = d;
    console.log(
      '[FlClash] 检测到 v0.9.1+ 骨架配置：跳过节点与分组重建（仅修 DNS）。如需完整住宅出口与 AI 分流请使用 v0.8.98。',
    );
    return config;
  }

  enforceRuleMode(config);
  applyResidentialNodes(config);

  const proxyProviderCount = config['proxy-providers']
    ? Object.keys(config['proxy-providers']).length
    : 0;

  residentialActive = resolveResidentialEnabled(config);
  const resolvedPrimaryEarly = residentialActive ? resolvePrimaryName(config.proxies) : '';
  const dedicatedExitNames = new Set(INJECTED_RESI_NODES.map((n) => n && n.name).filter(Boolean));
  if (resolvedPrimaryEarly) dedicatedExitNames.add(resolvedPrimaryEarly);
  const dedicatedExactExclude = dedicatedExitNames.size
    ? `^(?:${[...dedicatedExitNames].map(escapeRegExpLiteral).join('|')})$`
    : '';

  // 按出口节点地区自适应前置跳板洲际（如 US 家宽/VPS 自动配美洲跳板，单洲机场缺节点时自动放宽至全球）
  if (residentialActive && RESIDENTIAL.upstream && RESIDENTIAL.upstream.enabled) {
    const up = RESIDENTIAL.upstream;
    const autoSet = new Set(AUTO_DIALER_NODES);
    const defaultUpGroup = DEFAULT_SNAPSHOT.residential.upstream.group;
    const preReferencedDefaultUp =
      (config.proxies || []).some((p) => p && !autoSet.has(p) && p['dialer-proxy'] === defaultUpGroup) ||
      APP_PROXY.ports.some((p) => p && p.proxy === defaultUpGroup) ||
      APP_PROXY.processes.some((p) => p && p.proxy === defaultUpGroup);

    const reqRegion = up.region || 'auto';
    const chosenRegion = reqRegion === 'auto' ? inferExitContinent(config.proxies) : reqRegion;
    const preset = UPSTREAM_REGION_PRESETS[chosenRegion] || UPSTREAM_REGION_PRESETS.asia;

    if (!wasKeyTouched('residential.upstream.group') && !preReferencedDefaultUp && up.group !== preset.group) {
      const prevGroup = up.group;
      up.group = preset.group;
      for (const node of AUTO_DIALER_NODES) {
        if (node['dialer-proxy'] === prevGroup) node['dialer-proxy'] = up.group;
      }
    }

    if (!wasKeyTouched('residential.upstream.filter')) {
      up.filter = preset.filter;
      if (proxyProviderCount === 0 && up.filter !== '.*' && Array.isArray(config.proxies)) {
        const exStr = [RESIDENTIAL.nodePattern, INFO_NODE_PATTERN, dedicatedExactExclude].filter(Boolean).join('|');
        const exRe = exStr ? new RegExp(exStr, 'i') : null;
        const inRe = new RegExp(up.filter, 'i');
        const hasRegionHop = config.proxies.some(
          (p) => p && typeof p.name === 'string' && inRe.test(p.name) && !(exRe && exRe.test(p.name)),
        );
        const hasAnyHop = config.proxies.some(
          (p) => p && typeof p.name === 'string' && !(exRe && exRe.test(p.name)),
        );
        if (!hasRegionHop && hasAnyHop) {
          up.filter = '.*';
          if (!wasKeyTouched('residential.upstream.group') && !preReferencedDefaultUp) {
            const prevGroup = up.group;
            up.group = UPSTREAM_REGION_PRESETS.global.group;
            for (const node of AUTO_DIALER_NODES) {
              if (node['dialer-proxy'] === prevGroup) node['dialer-proxy'] = up.group;
            }
          }
          recordLinkage(
            `当前订阅无「${preset.label}」跳板节点 → 前置组「${up.group}」自动放宽至全部可用机场节点（避免直连网关被阻断）`,
          );
        }
      }
    }
  }

  if (residentialActive) {
    console.log(
      `[住宅出口] 已启用：${RESIDENTIAL.group} + ${RESIDENTIAL.upstream.group}（Claude / GPT${
        RESIDENTIAL.geminiToResidential || RESIDENTIAL.allAI ? ' / Gemini' : ''
      } 走独立出口链）`,
    );
  } else {
    const reason =
      RESIDENTIAL.enabled === false
        ? '显式 enabled: false'
        : RESIDENTIAL.enabled === 'auto'
          ? `auto 未检测到 ${RESIDENTIAL.nodePattern} 节点`
          : '未发现可用住宅节点';
    console.log(`[住宅出口] 未启用（${reason}）：不建住宅两组，相关规则无缝改投 AI 组`);
  }

  // 订阅自带住宅节点 dialer-proxy 注入 / 改写 / 剥离
  if (
    residentialActive &&
    RESIDENTIAL.upstream &&
    RESIDENTIAL.upstream.enabled &&
    RESIDENTIAL.upstream.inject !== false &&
    Array.isArray(config.proxies)
  ) {
    const rawInject = RESIDENTIAL.upstream.inject;
    let injectMode = rawInject === 'strip' || rawInject === 'override' ? rawInject : 'fill';
    if (injectMode !== 'strip' && RESIDENTIAL.upstream.filter && proxyProviderCount === 0) {
      let noUpstreamNode = false;
      try {
        const reIn = new RegExp(RESIDENTIAL.upstream.filter, 'i');
        const reOut = new RegExp(
          [RESIDENTIAL.nodePattern, INFO_NODE_PATTERN, dedicatedExactExclude].filter(Boolean).join('|'),
          'i',
        );
        noUpstreamNode = !(config.proxies || []).some(
          (p) => p && typeof p.name === 'string' && reIn.test(p.name) && !(reOut && reOut.test(p.name)),
        );
      } catch {
        noUpstreamNode = false;
      }
      if (noUpstreamNode) {
        let deInjected = 0;
        for (const node of INJECTED_RESI_NODES) {
          if (node['dialer-proxy']) {
            delete node['dialer-proxy'];
            deInjected++;
          }
        }
        console.log(
          `[住宅出口] 前置组「${RESIDENTIAL.upstream.group}」匹配 0 台可用节点 → 自动降级为直连住宅网关（摘除 ${deInjected} 台自备节点跳板）`,
        );
        injectMode = 'strip';
      }
    }

    let resiRe = null;
    let infoRe = null;
    try { resiRe = new RegExp(RESIDENTIAL.nodePattern); } catch { resiRe = null; }
    try { infoRe = INFO_NODE_PATTERN ? new RegExp(INFO_NODE_PATTERN) : null; } catch { infoRe = null; }

    let injected = 0;
    let stripped = 0;
    let rewritten = 0;
    for (const p of config.proxies) {
      if (!p || typeof p.name !== 'string' || !resiRe || !resiRe.test(p.name)) continue;
      if (infoRe && infoRe.test(p.name)) continue;
      const hasDialer = !!p['dialer-proxy'];
      const type = String(p.type || '').toLowerCase();
      const isHttp = type === 'http';

      if (injectMode === 'strip') {
        if (hasDialer) {
          delete p['dialer-proxy'];
          stripped++;
        }
        continue;
      }
      if (injectMode === 'override') {
        if (isHttp && !RESIDENTIAL.upstream.allowHttp) continue;
        if (p['dialer-proxy'] !== RESIDENTIAL.upstream.group) {
          p['dialer-proxy'] = RESIDENTIAL.upstream.group;
          if (hasDialer) rewritten++;
          else injected++;
        }
        continue;
      }
      if (hasDialer || !type || (isHttp && !RESIDENTIAL.upstream.allowHttp)) continue;
      p['dialer-proxy'] = RESIDENTIAL.upstream.group;
      injected++;
    }
    if (injected) console.log(`[住宅出口] 已为 ${injected} 个订阅住宅节点补上 dialer-proxy: ${RESIDENTIAL.upstream.group}`);
    if (rewritten) console.log(`[住宅出口] 已将 ${rewritten} 个订阅住宅节点的 dialer-proxy 统一改指 ${RESIDENTIAL.upstream.group}`);
    if (stripped) console.log(`[住宅出口] 已剥离 ${stripped} 个订阅住宅节点的 dialer-proxy（直连住宅网关）`);
  }

  // 无家宽模式：移除残留住宅节点防止悬空 dialer-proxy
  if (!residentialActive && Array.isArray(config.proxies)) {
    const chainTargets = new Set([RESIDENTIAL.group, RESIDENTIAL.upstream.group]);
    let nameRe = null;
    try { nameRe = new RegExp(RESIDENTIAL.nodePattern); } catch { nameRe = null; }
    const before = config.proxies.length;
    config.proxies = config.proxies.filter((p) => {
      if (!p || typeof p.name !== 'string') return true;
      const byName = nameRe ? nameRe.test(p.name) : false;
      return !byName && !chainTargets.has(p['dialer-proxy']);
    });
    const removed = before - config.proxies.length;
    if (removed) console.log(`[住宅出口] 未启用：已清理 ${removed} 个住宅链残留节点`);
  }

  // 桌面端系统级加固与窄 TUN 路由配置
  if (!FLCLASH_MODE) {
    if (!(Array.isArray(config.authentication) && config.authentication.length > 0)) {
      config['allow-lan'] = false;
      config['bind-address'] = '127.0.0.1';
    }
    config['ipv6'] = false;
    config['domain-strategy'] = 'UseIPv4';
    config['udp'] = true;

    if (NARROW_TUN.enabled) {
      const tun = Object.assign({}, config.tun);
      const addr = NARROW_TUN.routeAddress.slice();
      const needDnsFakeIp = NARROW_TUN.includeAI || WEBRTC_GUARD.enabled;
      if (NARROW_TUN.includeAI) {
        addr.push(...NARROW_TUN.aiRouteAddress);
      } else if (WEBRTC_GUARD.enabled) {
        addr.push('223.5.5.5/32', '119.29.29.29/32', '198.18.0.0/16');
      }
      tun.enable = true;
      tun.stack = NARROW_TUN.stack;
      tun['auto-route'] = true;
      tun['auto-detect-interface'] = true;
      tun['route-address'] = [...new Set(addr)];
      tun['dns-hijack'] = needDnsFakeIp ? ['any:53'] : [];
      config.tun = tun;
    }
  }

  const proxyCount = config?.proxies?.length ?? 0;
  if (proxyCount === 0 && proxyProviderCount === 0) {
    throw new Error('配置文件中未找到任何代理节点（订阅为空或拉取失败：请检查订阅 URL 与客户端日志）');
  }
  if (!config.proxies) config.proxies = [];

  const BUILTIN_POLICIES = new Set(['DIRECT', 'REJECT', 'REJECT-DROP', 'PASS', 'COMPATIBLE', 'GLOBAL']);
  function extractPolicyGroupName(ruleStr) {
    if (!ruleStr || typeof ruleStr !== 'string') return null;
    const ruleLine = ruleStr.trim();
    if (!ruleLine || ruleLine.startsWith('#')) return null;
    const parts = ruleLine.split(',').map((part) => part.trim());
    if (parts.length < 2) return null;
    const ruleType = parts[0].toUpperCase();
    if (ruleType === 'MATCH') {
      const p = parts[1];
      return p && !BUILTIN_POLICIES.has(p.toUpperCase()) ? p : null;
    }
    const last = parts[parts.length - 1] || '';
    const policy = last.toLowerCase() === 'no-resolve' ? parts[parts.length - 2] : last;
    if (!policy || BUILTIN_POLICIES.has(policy.toUpperCase())) return null;
    return policy;
  }

  const requiredGroupsFromRules = new Set();
  const rules = getRules();
  for (const rule of rules) {
    const policyGroup = extractPolicyGroupName(rule);
    if (policyGroup && smartGroups[policyGroup]) requiredGroupsFromRules.add(policyGroup);
  }
  if (!FLCLASH_MODE) {
    for (const item of APP_PROXY.ports) {
      if (!item || !item.proxy) continue;
      const portTarget = isResidentialGroupRef(item.proxy) ? residentialPolicy() : item.proxy;
      if (portTarget && smartGroups[portTarget]) requiredGroupsFromRules.add(portTarget);
    }
  }

  // DNS 装配：桌面端全量覆盖，手机端只将上游替换为 IP 型 DoH 且绝不碰 listen 端口
  if (!FLCLASH_MODE) {
    config.dns = WEBRTC_GUARD.enabled
      ? {
          ...dnsConfig,
          'fake-ip-filter': dnsConfig['fake-ip-filter'].filter((x) => x !== '+.stun.*'),
        }
      : dnsConfig;
  } else {
    const subDns = config.dns && typeof config.dns === 'object' ? config.dns : {};
    const isHostDoh = (s) =>
      typeof s === 'string' &&
      /^https?:\/\//i.test(s) &&
      !/^https?:\/\/\d{1,3}(\.\d{1,3}){3}(?::|\/)/.test(s);
    const fixDoh = (v) => {
      if (isHostDoh(v)) return DOH_CN_IP.slice();
      if (Array.isArray(v)) {
        const kept = v.filter((x) => !isHostDoh(x));
        return kept.length ? kept.concat(DOH_CN_IP) : DOH_CN_IP.slice();
      }
      return v;
    };
    const subPolicy = subDns['nameserver-policy'] || {};
    const policy = {};
    Object.keys(subPolicy).forEach((k) => {
      policy[k] = fixDoh(subPolicy[k]);
    });

    config.dns = {
      ...subDns,
      'enhanced-mode': 'fake-ip',
      'fake-ip-range': '198.18.0.1/16',
      'fake-ip-filter': [
        ...new Set([
          ...(subDns['fake-ip-filter'] || []),
          '*.lan',
          '*.local',
          '+.ts.net',
          ...(WEBRTC_GUARD.enabled ? [] : ['+.stun.*']),
          'rule-set:cn,private,directExtra',
          'geosite:cn',
        ]),
      ].filter((x) => !(WEBRTC_GUARD.enabled && x === '+.stun.*')),
      'default-nameserver': ['223.5.5.5', '119.29.29.29'],
      'proxy-server-nameserver': DOH_CN_IP,
      'direct-nameserver': DOH_CN_IP,
      nameserver: DOH_CN_IP,
      'nameserver-policy': policy,
      fallback: [],
      'fallback-filter': { geoip: false, ipcidr: ['240.0.0.0/4', '0.0.0.0/8'] },
    };
    delete config.dns.listen;
  }

  const groupBaseOption = {
    interval: 300,
    timeout: 10000,
    url: 'https://www.gstatic.com/generate_204',
    lazy: true,
    'max-failed-times': 5,
    hidden: false,
  };

  const allProxyNames = Array.isArray(config.proxies)
    ? config.proxies.map((p) => p && p.name).filter(Boolean)
    : [];
  const BUILTIN_PROXIES = ['DIRECT', 'REJECT', 'GLOBAL'];

  // 预编译全局共享排除正则（含未命中 nodePattern 的自备/锁定独享节点，防止被普通地区组当作日常流量烧掉）
  const infoOnlyRe = INFO_NODE_PATTERN ? new RegExp(INFO_NODE_PATTERN, 'i') : null;
  const hasNonDedicatedNodes =
    proxyProviderCount > 0 ||
    allProxyNames.some((n) => !dedicatedExitNames.has(n) && !(infoOnlyRe && infoOnlyRe.test(n)));
  const baseExcludeSuffix = [
    RESIDENTIAL.nodePattern,
    INFO_NODE_PATTERN,
    hasNonDedicatedNodes ? dedicatedExactExclude : '',
  ]
    .filter(Boolean)
    .join('|');
  const baseExcludeRe = baseExcludeSuffix ? new RegExp(baseExcludeSuffix, 'i') : null;

  // 判断是否为纯 proxy-providers 外部节点集合订阅（内联非住宅机场节点数为 0 且存在 proxy-providers）
  const nonResiInlineCount = baseExcludeRe
    ? allProxyNames.filter((n) => !baseExcludeRe.test(n)).length
    : allProxyNames.length;
  const providerOnlyMode = proxyProviderCount > 0 && nonResiInlineCount === 0;

  function getFilterMatchedNodes(groupConfig) {
    if (!groupConfig.filter) return [];
    const filterRegex = new RegExp(groupConfig.filter, 'i');
    const groupExRe = groupConfig['exclude-filter']
      ? new RegExp(groupConfig['exclude-filter'], 'i')
      : null;
    return allProxyNames.filter((pName) => {
      if (!filterRegex.test(pName)) return false;
      if (baseExcludeRe && baseExcludeRe.test(pName)) return false;
      if (groupExRe && groupExRe.test(pName)) return false;
      return true;
    });
  }

  const expandCache = new Map();
  function expandGroup(groupName, visiting = new Set()) {
    if (expandCache.has(groupName)) return expandCache.get(groupName);
    const groupConfig = smartGroups[groupName];
    if (!groupConfig) return [];

    if (groupConfig.keepRefs) {
      const refs = (groupConfig.proxies || []).filter(
        (p) => allProxyNames.includes(p) || BUILTIN_PROXIES.includes(p) || smartGroups[p],
      );
      expandCache.set(groupName, refs);
      return refs;
    }

    if (visiting.has(groupName)) return [];
    visiting.add(groupName);

    const result = [...getFilterMatchedNodes(groupConfig)];
    if (Array.isArray(groupConfig.proxies)) {
      for (const p of groupConfig.proxies) {
        if (allProxyNames.includes(p) || BUILTIN_PROXIES.includes(p)) {
          result.push(p);
        } else if (smartGroups[p]) {
          result.push(...expandGroup(p, visiting));
        }
      }
    }
    visiting.delete(groupName);
    const unique = [...new Set(result)];
    expandCache.set(groupName, unique);
    return unique;
  }

  // 全部声明地区组（TW/HK/JP/KR/SG/US/UK/FR/DE/CA/EU）与 OT 始终保留组名契约：
  // 当某份机场订阅缺少对应国家节点（如无英国 UK 节点）时，自动降级为 hidden: true 的 select[AUTO, REJECT]，
  // 既不在面板显示空分组、也不进入 AUTO/AI 引发循环，更防止后置覆写 +rules（如 DOMAIN-SUFFIX,co.uk,UK）报 proxy [UK] not found 导致订阅无法添加或更新
  const declaredContractRegions = new Set([
    ...Object.keys(REGION_GROUPS.declared),
    ...(REGION_PRIORITY && REGION_PRIORITY.othersGroup ? [REGION_PRIORITY.othersGroup] : []),
  ]);

  const activeGroups = new Set();
  const nonEmptyGroups = new Set();
  Object.keys(smartGroups).forEach((name) => {
    const g = smartGroups[name];
    const expanded = expandGroup(name);
    if (expanded.length > 0 || (providerOnlyMode && g && g.filter)) {
      nonEmptyGroups.add(name);
      activeGroups.add(name);
    } else if (requiredGroupsFromRules.has(name) || declaredContractRegions.has(name)) {
      activeGroups.add(name);
    }
  });

  const finalGroups = [];
  Object.entries(smartGroups).forEach(([name, groupConfig]) => {
    if (!activeGroups.has(name)) return;

    let combinedProxies = expandGroup(name);
    if (groupConfig.keepRefs) {
      combinedProxies = combinedProxies.filter(
        (p) =>
          p !== name &&
          (allProxyNames.includes(p) ||
            BUILTIN_PROXIES.includes(p) ||
            (smartGroups[p] && smartGroups[p].keepRefs ? activeGroups.has(p) : nonEmptyGroups.has(p))),
      );
    }

    // 纯 proxy-providers 模式下，交给内核 include-all-providers + filter 动态收编，并用 REJECT 防止下载前空组直连泄漏
    if (providerOnlyMode && groupConfig.filter && !groupConfig.keepRefs) {
      const exPattern = [groupConfig['exclude-filter'], baseExcludeSuffix].filter(Boolean).join('|');
      const providerGroup = {
        ...groupBaseOption,
        name,
        type: groupConfig.type || 'url-test',
        ...groupConfig,
        'include-all-providers': true,
        filter: groupConfig.filter,
        ...(exPattern ? { 'exclude-filter': exPattern } : {}),
        proxies: combinedProxies.length ? combinedProxies : ['REJECT'],
      };
      delete providerGroup.keepRefs;
      finalGroups.push(providerGroup);
      return;
    }

    let emptyFallbackSelect = false;
    const isEmptyRegionStub = declaredContractRegions.has(name);
    if (combinedProxies.length === 0) {
      if ((requiredGroupsFromRules.has(name) || isEmptyRegionStub) && smartGroups.AUTO && name !== 'AUTO') {
        combinedProxies = ['AUTO', 'REJECT'];
        emptyFallbackSelect = true;
      } else {
        combinedProxies = ['REJECT'];
        emptyFallbackSelect = true;
      }
    }

    const clashGroup = {
      ...groupBaseOption,
      name,
      type: groupConfig.type || (groupConfig.filter ? 'url-test' : 'select'),
      ...groupConfig,
      ...(emptyFallbackSelect
        ? { type: 'select', ...(isEmptyRegionStub ? { hidden: true } : {}) }
        : {}),
      proxies: combinedProxies,
      'include-all': false,
    };

    delete clashGroup.filter;
    delete clashGroup['exclude-filter'];
    delete clashGroup.keepRefs;
    finalGroups.push(clashGroup);
  });

  finalGroups.unshift({
    name: '🚀 全部节点',
    type: 'select',
    proxies: ['DIRECT', ...allProxyNames],
    ...(proxyProviderCount > 0 ? { 'include-all-providers': true } : {}),
  });

  // 住宅出口组：严格单节点锁定 [primary, REJECT] 或内核级动态收编
  if (isResidentialOn()) {
    config.profile = Object.assign(
      { 'store-selected': true, 'store-fake-ip': true },
      config.profile || {},
    );

    const primarySetting = primaryNameSetting();
    const primaryName = resolvePrimaryName(config.proxies);
    const primaryTarget = primarySetting || (primaryMisconfigured() ? '(不支持的写法)' : '');
    const hasResolvedPrimary = !!primaryName && allProxyNames.indexOf(primaryName) >= 0;
    const pinOk = RESIDENTIAL.pinOnly && hasResolvedPrimary;
    const pinMissCollect = RESIDENTIAL.pinMiss === 'collect';
    const pinFailedReject = RESIDENTIAL.pinOnly && !!primaryTarget && !pinOk && !pinMissCollect;
    if (RESIDENTIAL.pinOnly && primaryTarget && !pinOk) {
      console.log(
        `[住宅出口] 锁定目标「${primaryTarget}」未在本次节点列表命中（共 ${allProxyNames.length} 个）→ ` +
          (pinMissCollect
            ? '退回全收编模式（pinMiss: collect）'
            : '组成员只留 REJECT 阻断（pinMiss: reject，防换国登录）'),
      );
    }

    let preferredNames = [];
    if (!pinOk && !pinFailedReject && RESIDENTIAL.prefer) {
      try {
        const prefRe = new RegExp(RESIDENTIAL.prefer);
        const resiRe = new RegExp(RESIDENTIAL.nodePattern);
        const infoRe = INFO_NODE_PATTERN ? new RegExp(INFO_NODE_PATTERN) : null;
        preferredNames = (config.proxies || [])
          .filter(
            (p) =>
              p &&
              typeof p.name === 'string' &&
              resiRe.test(p.name) &&
              !(infoRe && infoRe.test(p.name)) &&
              prefRe.test(p.name),
          )
          .map((p) => p.name)
          .slice(0, 20);
      } catch {
        preferredNames = [];
      }
    }

    const injectedNames = INJECTED_RESI_NODES.map((n) => n && n.name).filter(Boolean);
    const headMembers = pinOk
      ? [primaryName]
      : pinFailedReject
        ? []
        : [
            ...new Set([
              ...(hasResolvedPrimary ? [primaryName] : []),
              ...preferredNames,
              ...injectedNames,
            ]),
          ];
    const resiGroup = {
      name: RESIDENTIAL.group,
      type: 'select',
      proxies: [...headMembers, 'REJECT', ...(RESIDENTIAL.escapeToAI ? ['AI'] : [])],
    };
    if (!pinOk && !pinFailedReject) {
      const explicitExclude = headMembers.length
        ? `^(?:${headMembers.map(escapeRegExpLiteral).join('|')})$`
        : '';
      resiGroup['include-all-proxies'] = true;
      if (proxyProviderCount > 0) resiGroup['include-all-providers'] = true;
      resiGroup.filter = RESIDENTIAL.nodePattern;
      resiGroup['exclude-filter'] = [INFO_NODE_PATTERN, explicitExclude].filter(Boolean).join('|');
      resiGroup['include-all'] = false;
    }
    finalGroups.splice(1, 0, resiGroup);
  }

  // 上游前置跳板组（HTTPS 探针防劫持，tolerance: 200 防频繁切换掐断 Claude/ChatGPT WebSocket）
  const upstreamGroupName = RESIDENTIAL.upstream && RESIDENTIAL.upstream.group;
  const upstreamReferenced =
    !!upstreamGroupName &&
    ((config.proxies || []).some((p) => p && p['dialer-proxy'] === upstreamGroupName) ||
      APP_PROXY.ports.some((p) => p && p.proxy === upstreamGroupName) ||
      APP_PROXY.processes.some((p) => p && p.proxy === upstreamGroupName));
  const skipStripUpstream =
    isResidentialOn() &&
    !!RESIDENTIAL.upstream &&
    RESIDENTIAL.upstream.enabled &&
    RESIDENTIAL.upstream.inject === 'strip' &&
    !upstreamReferenced;
  if (skipStripUpstream) {
    recordLinkage(`residential.upstream.inject='strip' 且无节点引用「${upstreamGroupName}」 → 跳过构建前置组省去后台测速`);
  }
  const buildUpstream =
    !!RESIDENTIAL.upstream && RESIDENTIAL.upstream.enabled && isResidentialOn() && !skipStripUpstream;
  if (buildUpstream) {
    const upFilter = RESIDENTIAL.upstream.filter || DEFAULT_SNAPSHOT.residential.upstream.filter;
    const upExclude = [RESIDENTIAL.nodePattern, INFO_NODE_PATTERN, dedicatedExactExclude]
      .filter(Boolean)
      .join('|');
    let hasUpstream = proxyProviderCount > 0;
    if (!hasUpstream) {
      try {
        const reIn = new RegExp(upFilter, 'i');
        const reOut = upExclude ? new RegExp(upExclude, 'i') : null;
        hasUpstream = (config.proxies || []).some(
          (p) => p && typeof p.name === 'string' && reIn.test(p.name) && !(reOut && reOut.test(p.name)),
        );
      } catch {
        hasUpstream = false;
      }
    }
    const upstreamGroup = {
      name: RESIDENTIAL.upstream.group,
      type: 'url-test',
      'include-all-proxies': true,
      ...(proxyProviderCount > 0 ? { 'include-all-providers': true } : {}),
      filter: upFilter,
      'exclude-filter': upExclude,
      url: 'https://www.gstatic.com/generate_204',
      interval: 300,
      tolerance: 200,
      'max-failed-times': 3,
      lazy: false,
    };
    if (!hasUpstream) {
      upstreamGroup.proxies = ['REJECT'];
    }
    const exitIdx = finalGroups.findIndex((g) => g.name === RESIDENTIAL.group);
    finalGroups.splice(exitIdx >= 0 ? exitIdx + 1 : 2, 0, upstreamGroup);
  }

  // FlClash 订阅尾部残留规则占位补齐（防 appendRules 引用缺失 provider/group 拒载）
  const finalProviders = Object.assign({}, ruleProviders);
  if (FLCLASH_MODE) {
    const subRules = Array.isArray(config.rules) ? config.rules : [];
    const subProviders = config['rule-providers'] || {};
    const legacyNames = new Set();
    subRules.forEach((r) => {
      const parts = String(r).split(',');
      if (parts[0].trim().toUpperCase() === 'RULE-SET' && parts[1] && parts[1].trim()) {
        legacyNames.add(parts[1].trim());
      }
    });
    Object.keys((config.dns && config.dns['nameserver-policy']) || {}).forEach((k) => {
      if (String(k).indexOf('rule-set:') === 0) {
        String(k)
          .slice('rule-set:'.length)
          .split(',')
          .forEach((n) => n.trim() && legacyNames.add(n.trim()));
      }
    });

    if (legacyNames.size > 0) {
      Object.keys(subProviders).forEach((n) => legacyNames.add(n));
      legacyNames.forEach((name) => {
        if (finalProviders[name]) return;
        if (subProviders[name]) {
          finalProviders[name] = subProviders[name];
        } else {
          finalProviders[name] = {
            type: 'http',
            behavior: 'classical',
            format: 'text',
            url: `${CDN_BASE}/uxiew/easy_proxy_rules@main/ruleset/empty.list`,
            path: `./ruleset/legacy/${name.replace(/[^A-Za-z0-9_-]/g, '_')}.list`,
            interval: 86400,
          };
        }
      });
    }

    if (subRules.length > 0) {
      const known = new Set(['DIRECT', 'REJECT', 'REJECT-DROP', 'PASS', 'COMPATIBLE', 'GLOBAL']);
      (config.proxies || []).forEach((p) => p && p.name && known.add(p.name));
      finalGroups.forEach((g) => g && g.name && known.add(g.name));
      subRules.forEach((r) => {
        const parts = String(r).split(',').map((s) => s.trim());
        let target = '';
        for (let i = parts.length - 1; i >= 1; i--) {
          if (parts[i] && parts[i].toLowerCase() !== 'no-resolve') {
            target = parts[i];
            break;
          }
        }
        if (!target || known.has(target)) return;
        known.add(target);
        finalGroups.push({ name: target, type: 'select', proxies: ['REJECT'] });
      });
    }
  }

  // 保留订阅自带策略组（切断对本脚本组的引用防环，兜住节点 dialer-proxy）
  if (KEEP_SUB_GROUPS) {
    const subGroups = Array.isArray(config['proxy-groups']) ? config['proxy-groups'] : [];
    if (subGroups.length) {
      const ownNames = new Set(finalGroups.map((g) => g && g.name).filter(Boolean));
      const targets = new Set(['DIRECT', 'REJECT', 'PASS', 'GLOBAL', 'REJECT-DROP', 'COMPATIBLE']);
      for (const p of config.proxies || []) {
        if (p && typeof p.name === 'string') targets.add(p.name);
      }
      for (const g of subGroups) {
        if (!g || typeof g.name !== 'string' || !g.name || ownNames.has(g.name)) continue;
        const raw = Array.isArray(g.proxies) ? g.proxies : [];
        const members = raw.filter((m) => targets.has(m));
        const dynamic = !!(g['include-all-proxies'] || g['include-all'] || g['include-all-providers'] || g.use);
        if (!members.length && !dynamic) continue;
        const copy = Object.assign({}, g);
        copy.proxies = members.length ? members : ['REJECT'];
        finalGroups.push(copy);
      }
    }
  }

  // 修复悬空 dialer-proxy
  {
    const names = new Set(finalGroups.map((g) => g && g.name).filter(Boolean));
    ['DIRECT', 'REJECT', 'PASS', 'GLOBAL'].forEach((n) => names.add(n));
    for (const p of config.proxies || []) {
      if (p && typeof p.name === 'string') names.add(p.name);
    }
    const upName = RESIDENTIAL.upstream && RESIDENTIAL.upstream.enabled ? RESIDENTIAL.upstream.group : '';
    const hasUp = !!(upName && names.has(upName));
    for (const p of config.proxies || []) {
      if (!p || typeof p !== 'object') continue;
      const dp = p['dialer-proxy'];
      if (!dp || typeof dp !== 'string' || names.has(dp)) continue;
      if (hasUp) p['dialer-proxy'] = upName;
      else delete p['dialer-proxy'];
    }
  }

  config['proxy-groups'] = finalGroups;
  config['rule-providers'] = finalProviders;
  config.rules = rules;

  // 桌面专用监听端口（listeners）
  if (!FLCLASH_MODE) {
    const listeners = Array.isArray(config.listeners) ? config.listeners : [];
    const visibleTargets = new Set([
      'DIRECT',
      'REJECT',
      'REJECT-DROP',
      'PASS',
      'COMPATIBLE',
      'GLOBAL',
      ...finalGroups.map((g) => g && g.name).filter(Boolean),
      ...(config.proxies || []).map((p) => p && p.name).filter(Boolean),
    ]);

    for (const item of APP_PROXY.ports) {
      const port = Number(item && item.port);
      if (!port || !Number.isInteger(port) || port < 1 || port > 65535) {
        recordConfigWarn(`appProxy.ports 条目「${(item && item.name) || '(未命名)'}」端口不合法（${item && item.port}），已跳过`);
        continue;
      }
      const target = isResidentialGroupRef(item.proxy)
        ? residentialPolicy()
        : !isResidentialOn() && isUpstreamGroupRef(item.proxy)
          ? 'AI'
          : item.proxy;
      if (target && !visibleTargets.has(target)) {
        recordConfigWarn(`专用端口 ${item.name}:${port} 目标「${target}」不在当前可见组/节点中`);
      }
      const dup = listeners.find((l) => l && (l.name === item.name || Number(l.port) === port));
      if (dup) {
        recordConfigWarn(`专用端口 ${item.name}:${port} 与已有的 ${dup.name}:${dup.port} 冲突，已跳过`);
        continue;
      }
      listeners.push({
        name: item.name,
        type: 'mixed',
        port,
        listen: '127.0.0.1',
        proxy: target,
      });
    }
    if (listeners.length) config.listeners = listeners;
  }

  // DFS 代理组防环断边兜底
  {
    const groups = Array.isArray(config['proxy-groups']) ? config['proxy-groups'] : [];
    const names = new Set(groups.map((g) => g && g.name).filter(Boolean));
    const adj = new Map();
    for (const g of groups) {
      if (!g || !g.name) continue;
      adj.set(g.name, Array.isArray(g.proxies) ? g.proxies.filter((m) => names.has(m)) : []);
    }
    const state = new Map();
    const dfs = (n) => {
      state.set(n, 1);
      for (const m of adj.get(n) || []) {
        const s = state.get(m) || 0;
        if (s === 1) {
          const g = groups.find((x) => x && x.name === n);
          if (g && Array.isArray(g.proxies)) {
            g.proxies = g.proxies.filter((x) => x !== m);
            if (!g.proxies.length) g.proxies = ['REJECT'];
          }
          adj.set(n, (adj.get(n) || []).filter((x) => x !== m));
        } else if (s === 0) {
          dfs(m);
        }
      }
      state.set(n, 2);
    };
    for (const n of adj.keys()) if (!(state.get(n) || 0)) dfs(n);
  }

  return config;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = main;
  module.exports.DEFAULT_CONFIG = DEFAULT_CONFIG;
  module.exports.REGION_GROUPS = REGION_GROUPS;
  module.exports.parseProxyNode = parseProxyNode;
  module.exports.getRegionRuntime = () => ({
    enabled: !!(REGION_PRIORITY && REGION_PRIORITY.enabled),
    targets: JSON.parse(JSON.stringify((REGION_PRIORITY && REGION_PRIORITY.targets) || {})),
    othersGroup: (REGION_PRIORITY && REGION_PRIORITY.othersGroup) || '',
  });
  module.exports.getConfigDiagnostics = () => ({
    linkages: CONFIG_DIAGNOSTICS.linkages.slice(),
    warnings: CONFIG_DIAGNOSTICS.warnings.slice(),
    errors: CONFIG_DIAGNOSTICS.errors.slice(),
    aiStaticToAI: AI_STATIC_TO_AI.slice(),
    residentialGroup: RESIDENTIAL.group,
    upstreamGroup: (RESIDENTIAL.upstream && RESIDENTIAL.upstream.group) || '',
    pinOnly: !!RESIDENTIAL.pinOnly,
    escapeToAI: !!RESIDENTIAL.escapeToAI,
    geminiToResidential: !!RESIDENTIAL.geminiToResidential,
  });
}
