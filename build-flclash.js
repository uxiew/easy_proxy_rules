#!/usr/bin/env node
/**
 * build-flclash.js —— 生成 FlClash 单文件覆写并执行全量架构契约自检
 * ------------------------------------------------------------
 * 用法：
 *   node build-flclash.js            # 生成 flclash.js（公开占位符版）与 flclash-private.js（若有凭据）
 *   node build-flclash.js --public   # 仅生成公开占位符版并执行全套自检（CI 使用）
 *   node build-flclash.js --check    # 仅执行全套静态+沙箱自检与配置器同源校验，不改写磁盘文件
 */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const vm = require('vm');
const { execSync } = require('child_process');

const ROOT = __dirname;
const SMART_PATH = path.join(ROOT, 'smart.js');
const CONFIGURATOR_PATH = path.join(ROOT, 'tools', 'smart-configurator.html');
const smart = fs.readFileSync(SMART_PATH, 'utf8');

const PLACEHOLDER_NODE = {
  name: '🏠 住宅-示例',
  type: 'http',
  server: 'YOUR_HOST',
  port: 0,
  username: 'YOUR_USERNAME',
  password: 'YOUR_PASSWORD',
};

function gitHead() {
  try {
    return execSync('git rev-parse --short HEAD', {
      cwd: ROOT,
      stdio: ['ignore', 'pipe', 'ignore'],
    })
      .toString()
      .trim();
  } catch {
    try {
      const head = fs.readFileSync(path.join(ROOT, '.git', 'HEAD'), 'utf8').trim();
      if (!head.startsWith('ref:')) return head.slice(0, 7) || 'unknown';
      const refPath = path.join(ROOT, '.git', head.replace(/^ref:\s*/, ''));
      if (fs.existsSync(refPath)) {
        return fs.readFileSync(refPath, 'utf8').trim().slice(0, 7) || 'unknown';
      }
    } catch {
      // ignore
    }
    return 'unknown';
  }
}

function meta() {
  const sha = crypto.createHash('sha256').update(smart).digest('hex').slice(0, 12);
  const now = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  const stamp =
    `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ` +
    `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
  return {
    stamp,
    sha,
    lines: smart.split('\n').length,
    bytes: Buffer.byteLength(smart, 'utf8'),
    commit: gitHead(),
  };
}

function maskHost(host) {
  const s = String(host || '');
  if (!s || s === PLACEHOLDER_NODE.server) return PLACEHOLDER_NODE.server;
  if (s.length <= 7) return s;
  return `${s.slice(0, 3)}***${s.slice(-3)}`;
}

function renderConfigComment(obj) {
  return JSON.stringify(obj, null, 2)
    .split('\n')
    .map((l) => `// ${l}`)
    .join('\n');
}

const smartModule = require('./smart.js');
const DEFAULTS = smartModule.DEFAULT_CONFIG || {};
const parseProxyNode = smartModule.parseProxyNode;

function normalizeCred(raw) {
  const src = JSON.parse(JSON.stringify(raw || {}));
  const cfg = src.config && typeof src.config === 'object' && !Array.isArray(src.config) ? src.config : {};
  const legacyNodes = Array.isArray(src.nodes) && src.nodes.length ? src.nodes : src.server ? [src] : [];
  let legacy = false;
  if (legacyNodes.length) {
    legacy = true;
    if (!Array.isArray(cfg.residential && cfg.residential.nodes) && !(cfg.residential || {}).nodes) {
      cfg.residential = Object.assign({}, cfg.residential, { nodes: legacyNodes });
    }
    if (src.primary && !(cfg.residential || {}).primary) {
      cfg.residential = Object.assign({}, cfg.residential, { primary: src.primary });
    }
  }
  if (!cfg.mode) cfg.mode = 'flclash';
  return { cfg, legacy };
}

function header(cfg, m) {
  const resi = cfg.residential || {};
  const nodes = (Array.isArray(resi.nodes) ? resi.nodes : [])
    .map((n) => {
      if (typeof n !== 'string') return n;
      const parsed = parseProxyNode(n);
      return parsed.error ? null : parsed.node;
    })
    .filter((n) => n && n.name && n.server && n.port);
  const isPublic = !nodes.length || nodes.some((n) => n.server === PLACEHOLDER_NODE.server);
  const primary = nodes.filter((n) => n.name === resi.primary)[0] || nodes[0] || null;
  const credLine = !primary
    ? '住宅节点    : （未配置）AI 走 AI 组'
    : isPublic
      ? `住宅节点    : ${primary.name}  ->  ${PLACEHOLDER_NODE.server}:${PLACEHOLDER_NODE.port}   (占位符，使用前请填真实凭据)`
      : `住宅节点    : ${primary.name}  ->  ${maskHost(primary.server)}:${primary.port}` +
        (nodes.length > 1 ? `   (+${nodes.length - 1} 台备用，只注入、不参与自动选择)` : '');
  const stamp = `构建：${m.stamp}  |  smart.js sha256:${m.sha}  ${m.lines} 行  |  提交 ${m.commit}`;

  if (!isPublic) {
    return `/**
 * FlClash 私有覆写（含真实凭据，勿提交勿分享）
 * ${stamp}
 * ${credLine.replace(/\s+/g, ' ').trim()}
 * 由 build-flclash.js 生成；要改配置请改 flclash-credentials.json 后重新构建
 * 安装：FlClash → 工具 → 覆写 → 新建 → 类型「脚本」→ 粘贴全文 → 对订阅启用 → 开 TUN
 * ⚠️ 保持「规则模式」：全局模式的 GLOBAL 首位是 DIRECT，切过去等于关掉代理
 */

// ===== 配置（唯一可改处；键名与桌面端 x-smart 相同）=====
const USER_CONFIG = ${JSON.stringify(cfg, null, 2)};
// ===== 配置结束，以下是 smart.js 逻辑，不用改 =====

`;
  }

  const defaultsComment = renderConfigComment(DEFAULTS);
  return `/**
 * FlClash 覆写脚本（占位符版 / 可提交仓库）
 * ================================================================
 * 由 build-flclash.js 自动生成 —— 请勿手改，改 smart.js 后重新构建
 *
 * 构建时间    : ${m.stamp}
 * 源文件      : smart.js  sha256:${m.sha}  ${m.lines} 行 / ${m.bytes} 字节
 * 源码提交    : ${m.commit}
 * 构建命令    : node build-flclash.js
 * ${credLine}
 *
 * 安装：FlClash -> 工具 -> 覆写 -> 新建 -> 类型「脚本」-> 粘贴全文 -> 对订阅启用 -> 开 TUN
 * 完整说明见 docs/flclash.md 与 docs/custom-config.md
 * ================================================================
 */

const USER_CONFIG = ${JSON.stringify(cfg, null, 2)};

// ---------- 可用键与默认值快照（仅供参考） ----------
${defaultsComment}

// ================= smart.js 全文（勿手改） =================

`;
}

const USER_CONFIG_DECL = /^const USER_CONFIG = \{\};[^\n]*$/m;

function build(cfg, m) {
  if (!USER_CONFIG_DECL.test(smart)) {
    throw new Error('smart.js 里找不到 `const USER_CONFIG = {};`，无法注入顶部配置');
  }
  const body = smart.replace(USER_CONFIG_DECL, '// USER_CONFIG 已定义在本文件顶部（构建注入）');
  return header(cfg, m) + body;
}

// ---------- 构建期全量契约自检 ----------

const BUILTIN_POLICIES = new Set(['DIRECT', 'REJECT', 'REJECT-DROP', 'PASS', 'COMPATIBLE', 'GLOBAL']);

const MUST_NOT_DIRECT = [
  'claude.ai',
  'api.anthropic.com',
  'challenges.cloudflare.com',
  'chatgpt.com',
  'chat.com',
  'api.openai.com',
  'gemini.google.com',
  'aistudio.google.com',
  'generativelanguage.googleapis.com',
  'notebooklm.google.com',
  'google.co.jp',
  'gstatic.com',
  'googleapis.com',
  'raw.githubusercontent.com',
];

const LOCAL_SETS = {
  aiStrict: 'ruleset/ai-strict.list',
  geminiLocal: 'ruleset/gemini.list',
  residential: 'ruleset/residential.list',
  directExtra: 'ruleset/direct-extra.list',
  webrtcGuard: 'ruleset/webrtc-guard.list',
  forNSFW: 'ruleset/nsfw.list',
};

const MIN_ENTRIES = {
  'ruleset/ai-strict.list': 75,
  'ruleset/gemini.list': 24,
  'ruleset/residential.list': 3,
  'ruleset/direct-extra.list': 6,
  'ruleset/webrtc-guard.list': 10,
  'ruleset/nsfw.list': 12,
};

const REGION_INFO = smartModule.REGION_GROUPS || {};
const DECLARED_REGIONS = Object.keys(REGION_INFO.declared || {});
const CANONICAL_ORDER = Array.isArray(REGION_INFO.order) ? REGION_INFO.order : [];
const EXCLUDED_BY_TARGET = REGION_INFO.excludedByTarget || {};
const OMIT_OTHERS_TARGETS = new Set(REGION_INFO.omitOthersTargets || []);
const OTHERS_GROUP = REGION_INFO.othersGroup || '';

if (!DECLARED_REGIONS.length || !CANONICAL_ORDER.length) {
  console.error('✗ smart.js 未正确导出 REGION_GROUPS.declared 或 REGION_GROUPS.order');
  process.exit(1);
}
const UNDECLARED_IN_ORDER = CANONICAL_ORDER.filter((k) => !DECLARED_REGIONS.includes(k));
const NOT_IN_ORDER = DECLARED_REGIONS.filter((k) => !CANONICAL_ORDER.includes(k));
if (UNDECLARED_IN_ORDER.length || NOT_IN_ORDER.length) {
  console.error(
    `✗ REGION_GROUPS.declared 与 order 不一致（多余: ${UNDECLARED_IN_ORDER.join(',')}，缺失: ${NOT_IN_ORDER.join(',')}）`,
  );
  process.exit(1);
}

function readList(file) {
  const full = path.join(ROOT, file);
  if (!fs.existsSync(full)) return null;
  return fs
    .readFileSync(full, 'utf8')
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith('#'))
    .map((line) => line.split(',').map((part) => part.trim()));
}

function readYamlPayloadList(file) {
  const full = path.join(ROOT, file);
  if (!fs.existsSync(full)) return [];
  return fs
    .readFileSync(full, 'utf8')
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line.startsWith('- '))
    .map((line) => line.slice(2).trim().split(',').map((p) => p.trim()));
}

function buildLocalSets() {
  const sets = {};
  for (const [name, file] of Object.entries(LOCAL_SETS)) sets[name] = readList(file) || [];
  sets.forAI = readYamlPayloadList('ruleset/ai.yaml');
  return sets;
}

function domainMatches(kind, value, domain) {
  if (kind === 'DOMAIN') return domain === value;
  if (kind === 'DOMAIN-SUFFIX') return domain === value || domain.endsWith('.' + value);
  if (kind === 'DOMAIN-KEYWORD') return domain.includes(value);
  return false;
}

function firstHit(rules, sets, domain) {
  for (const rule of rules) {
    const parts = String(rule).split(',').map((part) => part.trim());
    const kind = (parts[0] || '').toUpperCase();
    if (kind === 'MATCH') return { rule, policy: parts[1] };
    if (kind === 'RULE-SET') {
      const set = sets[parts[1]];
      if (!set) continue;
      for (const entry of set) {
        if (entry.length >= 2 && domainMatches((entry[0] || '').toUpperCase(), entry[1], domain)) {
          return { rule, policy: parts[2], via: entry.join(',') };
        }
      }
      continue;
    }
    if (['DOMAIN', 'DOMAIN-SUFFIX', 'DOMAIN-KEYWORD'].includes(kind) && parts.length >= 3) {
      if (domainMatches(kind, parts[1], domain)) return { rule, policy: parts[2] };
    }
  }
  return null;
}

function policyOf(rule) {
  const parts = String(rule).split(',').map((part) => part.trim());
  if ((parts[0] || '').toUpperCase() === 'MATCH') return parts[1];
  const last = parts[parts.length - 1] || '';
  return last.toLowerCase() === 'no-resolve' ? parts[parts.length - 2] : last;
}

function checkStaticRulesetHygiene() {
  const errs = [];
  for (const strictFile of ['ruleset/ai-strict.list', 'ruleset/gemini.list']) {
    const entries = readList(strictFile);
    if (!entries) {
      errs.push(`缺少核心规则集：${strictFile}`);
      continue;
    }
    entries.forEach((parts, idx) => {
      const kind = (parts[0] || '').toUpperCase();
      const val = parts[1] || '';
      if (kind !== 'DOMAIN' && kind !== 'DOMAIN-SUFFIX') {
        errs.push(`${strictFile} 第 ${idx + 1} 条违规使用了 ${kind}（铁律仅允许 DOMAIN / DOMAIN-SUFFIX）`);
      }
      if (val.includes('#') || /\s/.test(val)) {
        errs.push(`${strictFile} 第 ${idx + 1} 条疑似含行尾注释或空白字符「${val}」`);
      }
    });
  }

  // 检查全部本地规则集在 FlClash 下不得夹带 IP-ASN（防止缺 ASN.mmdb 卡死 75 秒）
  for (const file of [...Object.values(LOCAL_SETS), 'ruleset/ai.yaml']) {
    const full = path.join(ROOT, file);
    if (!fs.existsSync(full)) continue;
    const rawLines = fs.readFileSync(full, 'utf8').split('\n');
    rawLines.forEach((line, i) => {
      const t = line.trim().replace(/^-\s*/, '');
      if (!t || t.startsWith('#')) return;
      if (/^IP-ASN\s*,/i.test(t)) {
        errs.push(`${file}:${i + 1} 含有 IP-ASN 规则，会导致无 ASN.mmdb 的移动端 FlClash 启动失败`);
      }
    });
  }
  return errs;
}

function checkWebrtcParity() {
  const src = fs.readFileSync(SMART_PATH, 'utf8');
  const block = src.match(/const WEBRTC_GUARD_RULES = \[([\s\S]*?)\];/);
  if (!block) return ['smart.js 里找不到 WEBRTC_GUARD_RULES'];
  const inline = [...block[1].matchAll(/'([^']+)'/g)].map((m) => m[1].trim());
  const file = (readList('ruleset/webrtc-guard.list') || []).map((parts) => parts.join(','));
  if (!inline.length) return ['WEBRTC_GUARD_RULES 为空'];
  if (inline.length !== file.length || inline.some((v, i) => v !== file[i])) {
    return [`WEBRTC_GUARD_RULES（${inline.length} 条）与 ruleset/webrtc-guard.list（${file.length} 条）不一致`];
  }
  return [];
}

function checkConfiguratorParity() {
  if (!fs.existsSync(CONFIGURATOR_PATH)) return ['缺少 tools/smart-configurator.html'];
  const html = fs.readFileSync(CONFIGURATOR_PATH, 'utf8');
  const errs = [];

  // 1. 校验内置进程清单与 smart.js DEFAULT_CONFIG.appProxy.processes 完全一致
  const block = html.match(/var BUILTIN_PROCESSES = \[([\s\S]*?)\];/);
  if (!block) {
    errs.push('smart-configurator.html 缺少 BUILTIN_PROCESSES 声明');
  } else {
    const htmlItems = [];
    const itemRe = /group:\s*'([^']+)',\s*value:\s*'((?:\\.|[^'])*)',\s*type:\s*'([^']*)'/g;
    let m;
    while ((m = itemRe.exec(block[1])) !== null) {
      const unescapedVal = m[2].replace(/\\\\/g, '\\');
      htmlItems.push(`${m[1]}|${m[3]}|${unescapedVal}`);
    }
    const smartItems = [];
    for (const [grp, list] of Object.entries((DEFAULTS.appProxy && DEFAULTS.appProxy.processes) || {})) {
      for (const it of list) {
        if (typeof it === 'string') smartItems.push(`${grp}||${it}`);
        else if (it && typeof it === 'object') smartItems.push(`${grp}|${it.type || ''}|${it.value}`);
      }
    }
    if (JSON.stringify(htmlItems) !== JSON.stringify(smartItems)) {
      errs.push(
        `smart-configurator.html 的 BUILTIN_PROCESSES（${htmlItems.length} 条）与 smart.js DEFAULT_CONFIG（${smartItems.length} 条）不同步`,
      );
    }
  }

  // 2. 校验配置器默认禁止明文密码自动落盘到 localStorage
  if (!/rememberPasswords:\s*false/.test(html)) {
    errs.push('smart-configurator.html 未默认关闭 localStorage 明文密码持久化（rememberPasswords: false）');
  }

  // 3. 校验关键新增字段均被配置器支持（避免导入导出静默丢字段）
  for (const field of ['geminiToResidential', 'cfgUpRegion', 'allowHttp', 'aiRouteAddress', 'routeAddress']) {
    if (!html.includes(field)) {
      errs.push(`smart-configurator.html 未覆盖 smart.js 字段「${field}」，导入再导出会丢失配置`);
    }
  }
  return errs;
}

function inspect(text, options) {
  const problems = [];
  const sandbox = {
    module: { exports: {} },
    exports: {},
    console: { log() {}, warn() {}, error() {} },
  };
  vm.createContext(sandbox);
  try {
    vm.runInContext(text, sandbox, { filename: options.label });
  } catch (error) {
    return [`脚本加载失败：${error.message}`];
  }
  const main = sandbox.module.exports;
  if (typeof main !== 'function') return ['module.exports 不是 main()'];

  const config = {
    proxies: [
      { name: '🇯🇵 JP-01', type: 'ss', server: '192.0.2.1', port: 1 },
      { name: '🇸🇬 SG-01', type: 'ss', server: '192.0.2.2', port: 2 },
      { name: '🇭🇰 HK-01', type: 'ss', server: '192.0.2.4', port: 4 },
      { name: '🇺🇸 US-01', type: 'ss', server: '192.0.2.3', port: 3 },
    ],
    'proxy-groups': [],
    rules: [],
    dns: {},
    tun: {},
    'rule-providers': {},
  };
  try {
    main(config);
  } catch (error) {
    return [`main() 执行失败：${error.message}`];
  }

  const runtimeRegion =
    typeof main.getRegionRuntime === 'function'
      ? main.getRegionRuntime()
      : { enabled: true, targets: {}, othersGroup: OTHERS_GROUP };
  const diagnostics =
    typeof main.getConfigDiagnostics === 'function'
      ? main.getConfigDiagnostics()
      : {
          linkages: [],
          warnings: [],
          errors: [],
          aiStaticToAI: [],
          residentialGroup: '住宅出口',
          upstreamGroup: '前置-亚洲',
          pinOnly: true,
          escapeToAI: false,
          geminiToResidential: false,
        };
  for (const err of diagnostics.errors || []) {
    problems.push(`配置校验拦截：${err}`);
  }
  const regionOverridden =
    JSON.stringify(runtimeRegion.targets) !== JSON.stringify(REGION_INFO.targets || {}) ||
    runtimeRegion.othersGroup !== OTHERS_GROUP;

  const rules = (config.rules || []).map(String);
  const groups = config['proxy-groups'] || [];
  const providers = config['rule-providers'] || {};
  const names = groups.map((group) => group.name);
  const nameSet = new Set(names);
  const proxySet = new Set((config.proxies || []).map((proxy) => proxy && proxy.name).filter(Boolean));

  if (rules.length < 40) problems.push(`规则只有 ${rules.length} 条，疑似规则集丢失`);
  if (!rules.length || !/^MATCH\s*,/.test(rules[rules.length - 1])) {
    problems.push('最后一条不是 MATCH 兜底');
  }
  if (new Set(names).size !== names.length) problems.push('存在重名策略组');

  // 所有 11 个声明地区组（含当前夹具无节点的 UK/DE/FR/CA/EU/KR/TW）必须始终存在，
  // 且 0 节点地区组须降级为 hidden: true 的 select[AUTO, REJECT]，防用户后置 +rules 报 proxy [UK] not found
  for (const reg of DECLARED_REGIONS) {
    const rg = groups.find((g) => g.name === reg);
    if (!rg) {
      problems.push(`缺少声明地区组「${reg}」（订阅缺该国节点时会导致后置 +rules 报 proxy [${reg}] not found）`);
      continue;
    }
    if (!['JP', 'SG', 'HK', 'US'].includes(reg)) {
      if (rg.type !== 'select' || (rg.proxies || [])[0] !== 'AUTO' || rg.hidden !== true) {
        problems.push(`0 节点地区组「${reg}」未降级为 hidden: true 的 select[AUTO, REJECT]`);
      }
    }
  }

  // FlClash 模式下生成的规则不得出现任何 IP-ASN
  if (options.isFlclash && rules.some((r) => /^IP-ASN\s*,/i.test(r))) {
    problems.push('FlClash 产物包含 IP-ASN 规则，缺 ASN.mmdb 的手机会启动失败');
  }

  for (const rule of rules) {
    const policy = policyOf(rule);
    const known = !policy || BUILTIN_POLICIES.has(policy) || nameSet.has(policy) || proxySet.has(policy);
    if (!known) {
      const hint = /🏠|IP-/.test(policy || '') ? '（节点未注入？检查 residential.nodes）' : '';
      problems.push(`悬空落点「${policy}」${hint}：${rule}`);
    }
    const parts = String(rule).split(',');
    const policyRaw = parts[parts.length - 1];
    if (policyRaw !== policyRaw.trim() && /^PROCESS-/.test(rule)) {
      problems.push(`进程规则落点含首尾空格「${policyRaw}」`);
    }
    if ((parts[0] || '').trim().toUpperCase() === 'RULE-SET' && parts[1] && !providers[parts[1].trim()]) {
      problems.push(`规则集未定义：${parts[1].trim()}`);
    }
  }
  for (const name of names) {
    if (name !== name.trim()) problems.push(`策略组名含首尾空格「${name}」`);
  }

  // 规则优先级顺序防回归断言（P0-1 永久护栏）
  const idxPort22 = rules.findIndex((r) => /^DST-PORT,22,DIRECT$/i.test(r));
  const idxAdobe = rules.findIndex((r) => /^DOMAIN-KEYWORD,adobe\.io,REJECT$/i.test(r));
  const idxAds = rules.findIndex((r) => /^RULE-SET,ads,/i.test(r));
  const idxAiStrict = rules.findIndex((r) => /^RULE-SET,aiStrict,/i.test(r));
  const idxGeminiLocal = rules.findIndex((r) => /^RULE-SET,geminiLocal,/i.test(r));
  const idxCn = rules.findIndex((r) => /^(RULE-SET,cn|GEOSITE,cn),/i.test(r));
  const idxNsfw = rules.findIndex((r) => /^RULE-SET,forNSFW,/i.test(r));
  const idxProxy = rules.findIndex((r) => /^RULE-SET,proxy,/i.test(r));
  const idxTldNotCn = rules.findIndex((r) => /^RULE-SET,tld-not-cn,/i.test(r));

  if (idxPort22 < 0 || (idxTldNotCn >= 0 && idxPort22 > idxTldNotCn)) {
    problems.push('DST-PORT,22,DIRECT 缺失或排在 tld-not-cn 之后（会被泛域名截胡）');
  }
  if (idxGeminiLocal < 0 || (idxCn >= 0 && idxGeminiLocal > idxCn)) {
    problems.push('Gemini 规则集缺失或排在 cn 直连之后（google.co.jp / gstatic 有被直连截胡风险）');
  }
  if (idxAds < 0 || (idxAiStrict >= 0 && idxAds < idxAiStrict) || (idxGeminiLocal >= 0 && idxAds < idxGeminiLocal)) {
    problems.push('广告拦截排在 AI 规则集之前（可能误拦 Claude/ChatGPT/Gemini 的遥测与验证域名）');
  }
  if (idxCn >= 0 && idxAds > idxCn) {
    problems.push('广告拦截排在 cn 直连之后（国内站点广告无法被拦截）');
  }
  if (idxTldNotCn >= 0 && (idxAds > idxTldNotCn || idxAdobe > idxTldNotCn)) {
    problems.push('广告拦截或 adobe.io 排在 tld-not-cn 之后（会被非中国顶级域名抢先放行）');
  }
  if (idxNsfw < 0 || (idxProxy >= 0 && idxNsfw > idxProxy) || (idxTldNotCn >= 0 && idxNsfw > idxTldNotCn)) {
    problems.push('forNSFW 排在 proxy / tld-not-cn 之后（会被通用海外代理抢先截胡）');
  }

  const sets = buildLocalSets();
  for (const domain of MUST_NOT_DIRECT) {
    const hit = firstHit(rules, sets, domain);
    if (hit && hit.policy === 'DIRECT') {
      problems.push(`${domain} 被 DIRECT 截胡：${hit.rule}${hit.via ? `（${hit.via}）` : ''}`);
    }
  }

  // 验证 adobe.io 真正命中 REJECT，且 NSFW 域名真正命中 NSFW
  const adobeHit = firstHit(rules, sets, 'genuine.adobe.io');
  if (!adobeHit || adobeHit.policy !== 'REJECT') {
    problems.push(`genuine.adobe.io 未命中 REJECT（当前：${adobeHit ? adobeHit.policy : '无'}）`);
  }
  const nsfwSample = (sets.forNSFW || []).find((e) => (e[0] || '').toUpperCase() === 'DOMAIN-SUFFIX');
  if (nsfwSample && nsfwSample[1]) {
    const nsfwHit = firstHit(rules, sets, nsfwSample[1]);
    if (!nsfwHit || nsfwHit.policy !== 'NSFW') {
      problems.push(`NSFW 域名样本未能命中 NSFW 组（当前：${nsfwHit ? nsfwHit.policy : '无'}）`);
    }
  }

  const resiGroupName = diagnostics.residentialGroup || '住宅出口';
  const upGroupName = diagnostics.upstreamGroup || '前置-亚洲';
  const residential = groups.find((group) => group.name === resiGroupName);
  const upstream = groups.find((group) => group.name === upGroupName);

  if (upstream && upstream.url !== 'https://www.gstatic.com/generate_204') {
    problems.push(`${upGroupName} 测速探针未使用 HTTPS（当前：${upstream.url}）`);
  }
  if (residential && !diagnostics.escapeToAI && (residential.proxies || []).includes('AI')) {
    problems.push(`${resiGroupName}组成员含 AI（破坏只走家宽或阻断契约）`);
  }
  if (residential) {
    const members = residential.proxies || [];
    if (!members.includes('REJECT')) problems.push(`${resiGroupName}组缺少 REJECT 兜底`);
    const resiMembers = members.filter((name) => !['REJECT', 'DIRECT', 'AI'].includes(name));
    if (diagnostics.pinOnly !== false && resiMembers.length > 1) {
      problems.push(`${resiGroupName}组在 pinOnly=true 下出现多台住宅节点：${resiMembers.join(', ')}`);
    }
    if (options.expectPin) {
      if (members[0] !== options.expectPin) {
        problems.push(`${resiGroupName}首成员是「${members[0]}」，应为「${options.expectPin}」`);
      }
      if (residential['include-all-proxies']) {
        problems.push('锁定模式仍带 include-all-proxies');
      }
    }
  }
  if (upstream && (upstream.proxies || []).includes('DIRECT')) {
    problems.push(`${upGroupName}组成员含 DIRECT`);
  }
  if (options.expectNoResidential && residential) {
    problems.push(`无家宽构建仍生成了「${resiGroupName}」组`);
  }

  // AUTO / AI 地区顺序与受限地区（HK/OT）隔离断言
  for (const name of ['AUTO', 'AI']) {
    const group = groups.find((g) => g.name === name);
    if (!group) {
      problems.push(`缺少 ${name} 组`);
      continue;
    }
    if (group.type !== 'fallback') {
      problems.push(`${name} 的类型是 ${group.type}，应为 fallback`);
      continue;
    }
    const members = group.proxies || [];
    const isRealRegionGroup = (k) => {
      const rg = groups.find((g) => g.name === k);
      return !!(rg && !(rg.type === 'select' && Array.isArray(rg.proxies) && rg.proxies[0] === 'AUTO'));
    };
    const targetExcluded = new Set(regionOverridden ? [] : EXCLUDED_BY_TARGET[name] || []);
    const defaultOrderForTarget = CANONICAL_ORDER.filter((k) => !targetExcluded.has(k));
    const defaultCoverageForTarget = DECLARED_REGIONS.filter((k) => !targetExcluded.has(k));
    const effectiveOrder = regionOverridden ? runtimeRegion.targets[name] || [] : defaultOrderForTarget;
    const coverageKeys = regionOverridden ? effectiveOrder : defaultCoverageForTarget;
    const missing = coverageKeys.filter((k) => isRealRegionGroup(k) && !members.includes(k));
    if (missing.length) problems.push(`${name} 未覆盖地区组：${missing.join(', ')}`);
    for (const banned of targetExcluded) {
      if (members.includes(banned)) {
        problems.push(`${name} 组误含受限地区「${banned}」（会导致 Claude/GPT/Gemini 403）`);
      }
    }
    const expectOrder = effectiveOrder.filter((k) => isRealRegionGroup(k));
    const ordered = members.filter((m) => expectOrder.includes(m));
    if (expectOrder.length && ordered.join(',') !== expectOrder.join(',')) {
      problems.push(`${name} 地区顺序应为 ${expectOrder.join(' → ')}，实际是 ${ordered.join(' → ')}`);
    }
    const effectiveOthers = regionOverridden ? runtimeRegion.othersGroup : OTHERS_GROUP;
    if (effectiveOthers) {
      const ot = members.indexOf(effectiveOthers);
      if (OMIT_OTHERS_TARGETS.has(name) && !regionOverridden && ot >= 0) {
        problems.push(`${name} 组不应包含兜底组 ${effectiveOthers}`);
      } else if (ot >= 0 && ot !== members.length - 1) {
        problems.push(`${name} 里的 ${effectiveOthers} 不在队尾`);
      }
    }
  }

  // AI 三巨头（Claude + GPT + Gemini）首条命中精确断言
  const expectedClaudeGptPolicy = residential && !options.expectNoResidential ? resiGroupName : 'AI';
  const expectedGeminiPolicy =
    residential && !options.expectNoResidential && diagnostics.geminiToResidential
      ? resiGroupName
      : 'AI';

  const claudeGptCoreDomains = [
    'claude.ai',
    'api.anthropic.com',
    'claudemcpclient.com',
    'challenges.cloudflare.com',
    'chatgpt.com',
    'chat.com',
    'api.openai.com',
    'openaicomproductionae4b.blob.core.windows.net',
    'www.datadoghq-browser-agent.com',
    'browser.sentry-cdn.com',
  ];
  for (const domain of claudeGptCoreDomains) {
    const hit = firstHit(rules, sets, domain);
    if (!hit || hit.policy !== expectedClaudeGptPolicy) {
      problems.push(
        `Claude/GPT 核心域 ${domain} 未命中「${expectedClaudeGptPolicy}」（当前：${hit ? hit.policy : '无'}）`,
      );
    }
  }

  const geminiCoreDomains = [
    'gemini.google.com',
    'aistudio.google.com',
    'generativelanguage.googleapis.com',
    'notebooklm.google.com',
    'ai.google.dev',
    'accounts.google.com',
    'google.co.jp',
    'gstatic.com',
    'googleapis.com',
    'googleusercontent.com',
  ];
  for (const domain of geminiCoreDomains) {
    const hit = firstHit(rules, sets, domain);
    if (!hit || hit.policy !== expectedGeminiPolicy) {
      problems.push(
        `Gemini 核心域 ${domain} 未命中「${expectedGeminiPolicy}」（当前：${hit ? hit.policy : '无'}）`,
      );
    }
  }

  if (residential && !options.expectNoResidential) {
    const staticAssetDomains = [
      'downloads.claude.ai',
      'oaistatic.com',
      'openaicom.imgix.net',
      'downloads.cursor.com',
      'cursor-cdn.com',
      'poecdn.net',
    ];
    const configuredStaticRules = Array.isArray(diagnostics.aiStaticToAI) ? diagnostics.aiStaticToAI : [];
    const isExplicitlyStaticToAI = (domain) =>
      configuredStaticRules.some((r) => {
        const parts = String(r).split(',').map((s) => s.trim());
        return parts.length >= 2 && domainMatches(parts[0].toUpperCase(), parts[1], domain);
      });
    for (const domain of staticAssetDomains) {
      const hit = firstHit(rules, sets, domain);
      const expectedPolicy = isExplicitlyStaticToAI(domain) ? 'AI' : resiGroupName;
      if (!hit || hit.policy !== expectedPolicy) {
        problems.push(`静态同源断言失败：${domain} 期望「${expectedPolicy}」，实际「${hit ? hit.policy : '无'}」`);
      }
    }
  }

  // 纯 proxy-providers 外部订阅兼容性沙箱验证
  {
    const providerCfg = {
      proxies: [],
      'proxy-providers': {
        airport: { type: 'http', url: 'https://example.com/sub.yaml', path: './providers/airport.yaml' },
      },
      'proxy-groups': [],
      rules: [],
      dns: {},
    };
    try {
      main(providerCfg);
      const pGroups = providerCfg['proxy-groups'] || [];
      const jpGrp = pGroups.find((g) => g.name === 'JP');
      const aiGrp = pGroups.find((g) => g.name === 'AI');
      if (!jpGrp || !jpGrp['include-all-providers']) {
        problems.push('纯 proxy-providers 订阅模式下地区组 JP 被误删或未启用 include-all-providers');
      }
      if (!aiGrp || !(aiGrp.proxies || []).includes('JP')) {
        problems.push('纯 proxy-providers 订阅模式下 AI 组丢失地区组成员');
      }
    } catch (e) {
      problems.push(`纯 proxy-providers 订阅模式执行报错：${e.message}`);
    }
  }

  // 多地区 / 纯机场 / 自建独享 VPS 去硬编码契约验证（仅在桌面 smart.js 主脚本执行一次）
  if (!options.isFlclash) {
    // 场景 A：US 家宽节点 → 自动匹配「前置-美洲」跳板组，不再硬锁亚洲
    try {
      const usCfg = {
        'x-smart': {
          residential: {
            enabled: true,
            nodes: ['198.51.100.10:7012:u:p#🏠IP-US'],
          },
        },
        proxies: [
          { name: '🇯🇵 JP-01', type: 'ss', server: '192.0.2.1', port: 1 },
          { name: '🇺🇸 US-01', type: 'ss', server: '192.0.2.3', port: 3 },
        ],
        'proxy-groups': [],
        rules: [],
        dns: {},
      };
      main(usCfg);
      const usResi = (usCfg.proxies || []).find((p) => p.name === '🏠IP-US');
      const amHop = (usCfg['proxy-groups'] || []).find((g) => g.name === '前置-美洲');
      if (!usResi || usResi['dialer-proxy'] !== '前置-美洲' || !amHop) {
        problems.push('US 家宽节点未能自动匹配「前置-美洲」跳板组');
      }
    } catch (e) {
      problems.push(`US 家宽自适应跳板验证报错：${e.message}`);
    }

    // 场景 B：US 家宽 + 纯亚洲单洲机场订阅 → 自动放宽跳板至「前置-全球」，绝不误摘除 dialer-proxy 直连被阻断
    try {
      const singleContinentCfg = {
        'x-smart': {
          residential: {
            enabled: true,
            nodes: ['198.51.100.11:7012:u:p#🏠IP-US'],
          },
        },
        proxies: [
          { name: '🇯🇵 JP-01', type: 'ss', server: '192.0.2.1', port: 1 },
          { name: '🇸🇬 SG-01', type: 'ss', server: '192.0.2.2', port: 2 },
        ],
        'proxy-groups': [],
        rules: [],
        dns: {},
      };
      main(singleContinentCfg);
      const usResi2 = (singleContinentCfg.proxies || []).find((p) => p.name === '🏠IP-US');
      const glHop = (singleContinentCfg['proxy-groups'] || []).find((g) => g.name === '前置-全球');
      if (!usResi2 || usResi2['dialer-proxy'] !== '前置-全球' || !glHop) {
        problems.push('单洲机场配跨洲家宽时未能自动放宽跳板至「前置-全球」');
      }
    } catch (e) {
      problems.push(`单洲机场跨洲家宽回退验证报错：${e.message}`);
    }

    // 场景 C：自建独享 VPS（名称不含 🏠/IP-） → 严禁漏进同国地区组与前置组导致自环或流量偷跑
    try {
      const vpsCfg = {
        'x-smart': {
          residential: {
            enabled: true,
            nodes: [{ name: 'My-DE-Clean-VPS', type: 'ss', server: '198.51.100.20', port: 8388, cipher: 'aes-128-gcm', password: 'p' }],
          },
        },
        proxies: [
          { name: '🇩🇪 DE-Airport-01', type: 'ss', server: '192.0.2.5', port: 5 },
          { name: '🇯🇵 JP-Airport-01', type: 'ss', server: '192.0.2.1', port: 1 },
        ],
        'proxy-groups': [],
        rules: [],
        dns: {},
      };
      main(vpsCfg);
      const deGrp = (vpsCfg['proxy-groups'] || []).find((g) => g.name === 'DE');
      const euHop = (vpsCfg['proxy-groups'] || []).find((g) => g.name === '前置-欧洲');
      const resiGrp = (vpsCfg['proxy-groups'] || []).find((g) => g.name === '住宅出口');
      if (!resiGrp || (resiGrp.proxies || [])[0] !== 'My-DE-Clean-VPS') {
        problems.push('自建 VPS 未被锁定进「住宅出口」首位');
      }
      if (deGrp && (deGrp.proxies || []).includes('My-DE-Clean-VPS')) {
        problems.push('自建独享 VPS 泄漏进普通 DE 地区组（会被日常流量烧掉）');
      }
      if (!euHop || !String(euHop['exclude-filter'] || '').includes('My\-DE\-Clean\-VPS') && !String(euHop['exclude-filter'] || '').includes('My-DE-Clean-VPS')) {
        problems.push('自建独享 VPS 未写入「前置-欧洲」exclude-filter（存在 dialer-proxy 自环风险）');
      }
    } catch (e) {
      problems.push(`自建独享 VPS 防环隔离验证报错：${e.message}`);
    }

    // 场景 D：纯机场无家宽（residential.enabled: false） → Claude / GPT / Gemini 全部无缝走无 HK 的 AI 组
    try {
      const noResiCfg = {
        'x-smart': { residential: { enabled: false } },
        proxies: [
          { name: '🇯🇵 JP-01', type: 'ss', server: '192.0.2.1', port: 1 },
          { name: '🇭🇰 HK-01', type: 'ss', server: '192.0.2.4', port: 4 },
        ],
        'proxy-groups': [],
        rules: [],
        dns: {},
      };
      main(noResiCfg);
      const noResiRules = (noResiCfg.rules || []).map(String);
      for (const dom of ['claude.ai', 'chatgpt.com', 'gemini.google.com']) {
        const hit = firstHit(noResiRules, sets, dom);
        if (!hit || hit.policy !== 'AI') {
          problems.push(`纯机场模式（enabled: false）下 ${dom} 未落入 AI 组（实际：${hit ? hit.policy : '无'}）`);
        }
      }
    } catch (e) {
      problems.push(`纯机场模式验证报错：${e.message}`);
    }
  }

  for (const [file, min] of Object.entries(MIN_ENTRIES)) {
    const entries = readList(file);
    if (entries === null) {
      if (file.includes('webrtc-guard')) continue;
      problems.push(`规则集文件缺失：${file}`);
    } else if (entries.length < min) {
      problems.push(`${file} 只有 ${entries.length} 条（下限 ${min}）`);
    }
  }

  for (const file of ['ruleset/direct-extra.list', 'ruleset/residential.list']) {
    for (const entry of readList(file) || []) {
      if (MUST_NOT_DIRECT.includes(entry[1])) problems.push(`${file} 误收关键域名 ${entry[1]}`);
    }
  }

  return problems;
}

function assertGenerated(targets) {
  const failures = [
    ...checkStaticRulesetHygiene(),
    ...checkWebrtcParity(),
    ...checkConfiguratorParity(),
  ];
  for (const target of targets) {
    const problems = inspect(target.text, target);
    for (const problem of problems) failures.push(`[${target.label}] ${problem}`);
  }
  if (failures.length) {
    console.error('✗ 构建自检失败，未写出任何产物：');
    for (const failure of failures) console.error('  - ' + failure);
    process.exit(1);
  }
  console.log(
    `✓ 构建与契约自检通过（${targets.length} 份产物：Claude/GPT/Gemini 零串组、规则顺序正常、移动端零 IP-ASN、配置器完全同源）`,
  );
}

// ---------- 主流程 ----------

const m = meta();
const checkOnly = process.argv.includes('--check');

const publicCfg = {
  mode: 'flclash',
  residential: {
    enabled: 'auto',
    primary: '',
    nodes: [PLACEHOLDER_NODE],
  },
};
const publicText = build(publicCfg, m);
const targets = [
  { label: 'flclash.js（占位符版）', text: publicText, expectNoResidential: true, isFlclash: true },
  { label: 'smart.js（桌面默认态）', text: smart, expectNoResidential: false, isFlclash: false },
];

const credPath = path.join(ROOT, 'flclash-credentials.json');
let privateText = null;
if (fs.existsSync(credPath) && !process.argv.includes('--public') && !checkOnly) {
  const cred = JSON.parse(fs.readFileSync(credPath, 'utf8'));
  const { cfg, legacy } = normalizeCred(cred);
  if (legacy) {
    console.log('· flclash-credentials.json 为旧版顶层结构 → 已自动归一化至 config.residential');
  }
  const resi = cfg.residential || {};
  const all = Array.isArray(resi.nodes) ? resi.nodes : [];
  const nodes = [];
  const broken = [];
  for (const n of all) {
    if (typeof n === 'string') {
      const parsed = parseProxyNode(n);
      if (parsed.error) broken.push(`「${n}」：${parsed.error}`);
      else nodes.push(parsed.node);
      continue;
    }
    if (n && n.name && n.server && n.port) nodes.push(n);
    else broken.push(`${JSON.stringify(n)}：缺 name / server / port`);
  }
  if (!nodes.length || broken.length) {
    console.error('✗ flclash-credentials.json 节点配置无效：');
    for (const b of broken) console.error(`  - ${b}`);
    process.exit(1);
  }
  const defaultPinOnly = !!(DEFAULTS.residential && DEFAULTS.residential.pinOnly);
  const pinOnlyOn = resi.pinOnly !== undefined ? !!resi.pinOnly : defaultPinOnly;
  const pinned = resi.primary ? nodes.filter((n) => n.name === resi.primary)[0] : nodes[0];
  privateText = build(cfg, m);
  targets.push({
    label: 'flclash-private.js（私有版）',
    text: privateText,
    expectPin: pinOnlyOn && pinned ? pinned.name : '',
    isFlclash: cfg.mode === 'flclash',
  });
}

assertGenerated(targets);

if (!checkOnly) {
  fs.writeFileSync(path.join(ROOT, 'flclash.js'), publicText, 'utf8');
  console.log(`✓ flclash.js（占位符版，可提交）  源指纹 ${m.sha}`);

  if (privateText) {
    fs.writeFileSync(path.join(ROOT, 'flclash-private.js'), privateText, 'utf8');
    console.log(`✓ flclash-private.js（私有版，勿提交）→ 粘贴到手机  源指纹 ${m.sha}`);
  } else {
    console.log('（未生成私有版）');
  }
}
