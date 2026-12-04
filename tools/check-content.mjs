#!/usr/bin/env node
/*
 * 内容检查 — MediBridge China 网站
 * ---------------------------------------------------------------------
 *   node tools/check-content.mjs            日常检查（预览阶段：未填项只提醒）
 *   node tools/check-content.mjs --launch   上线检查（所有未填项、未就绪服务都算错误）
 *   node tools/check-content.mjs --all      列出每个未就绪服务在文案中的全部位置
 *
 * 多语言：每个启用的语言版本（如 content/zh-CN.js）都要和英文版结构一致——
 * 同样的条目、占位符、来源注释、链接和标记；中文版另有一套中文用语红线。
 *
 * 不需要安装任何依赖（Node.js 18 或更高版本）。
 * 有错误时退出码为 1，可直接放进 CI 或发布脚本。
 * 当 config.js 里 draftMode 改成 false 时，会自动按上线标准检查。
 */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const WEB = path.join(ROOT, "website");
const ARGS = new Set(process.argv.slice(2));
const SHOW_ALL = ARGS.has("--all");

const tty = process.stdout.isTTY;
const paint = (code) => (s) => (tty ? "\x1b[" + code + "m" + s + "\x1b[0m" : s);
const red = paint("31"), yellow = paint("33"), green = paint("32"), dim = paint("2"), bold = paint("1");

const errors = [];
const warnings = [];
const err = (m) => errors.push(m);
const warn = (m) => warnings.push(m);
const lines = [];
const out = (s) => lines.push(s === undefined ? "" : s);

const get = (obj, p) => p.split(".").reduce((o, k) => (o == null ? undefined : o[k]), obj);
const blank = (v) => v === undefined || v === null || (typeof v === "string" && v.trim() === "");
const clip = (s, n) => (s.length > n ? s.slice(0, n - 1) + "…" : s);
// config.js 里按语言分写的文字：{ "en-GB": "one month", "zh-CN": "一个月" }
const LANG_CODE = /^[a-z]{2}(-[A-Z]{2})?$/;
const isLangMap = (v) => !!v && typeof v === "object" && !Array.isArray(v) && Object.keys(v).length > 0 && Object.keys(v).every((k) => LANG_CODE.test(k));
const shown = (v) => (isLangMap(v) ? Object.entries(v).map(([k, x]) => k + "：" + (blank(x) ? "（空）" : x)).join(" / ") : blank(v) ? "（空）" : String(v));

// ---------------------------------------------------------------------------
// 1. 读取内容文件（与浏览器相同：按顺序执行，写入 window.*）
// ---------------------------------------------------------------------------
const sandbox = { window: {}, console: { warn() {}, log() {}, error() {} } };
vm.createContext(sandbox);

function load(rel) {
  const file = path.join(WEB, rel);
  if (!fs.existsSync(file)) { err("缺少文件 website/" + rel); return false; }
  try {
    new vm.Script(fs.readFileSync(file, "utf8"), { filename: rel }).runInContext(sandbox);
    return true;
  } catch (e) {
    const esc = rel.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const line = (String(e.stack).match(new RegExp(esc + ":(\\d+)")) || [])[1];
    err("website/" + rel + (line ? " 第 " + line + " 行" : "") + " 有语法错误：" + e.message +
      "（浏览器里整个网页会变成空白。常见原因：漏了逗号、引号或括号）");
    return false;
  }
}

const loadedConfig = load("content/config.js");
const loadedData = load("content/data.js");
const W = sandbox.window;
const CONFIG = W.MB_CONFIG || {};
const DATA = W.MB_DATA || {};

if (!loadedConfig || !W.MB_CONFIG) finish(true);

const LAUNCH = ARGS.has("--launch") || CONFIG.draftMode === false;

const languages = (CONFIG.languages || []).filter((l) => l && l.enabled);
if (!languages.length) err("config.js 的 languages 里没有启用任何语言");
for (const l of languages) {
  if (load("content/" + l.code + ".js") && !(W.MB_CONTENT || {})[l.code]) {
    err("content/" + l.code + ".js 没有定义 window.MB_CONTENT[\"" + l.code + "\"]");
  }
}
const ALL = W.MB_CONTENT || {};
const MAIN = ALL["en-GB"] ? "en-GB" : (languages[0] || {}).code;
if (!languages.some((l) => l.code === "en-GB")) err("config.js 的 languages 里必须启用 en-GB（英文是默认版本，其他语言缺内容时也回到英文）");
for (const l of languages) {
  if (blank(l.label)) err("config.js 的 languages 里 " + l.code + " 缺少 label（语言切换按钮上显示的名称）");
  const c = ALL[l.code];
  if (c && c.lang !== l.code) err("content/" + l.code + ".js 里的 lang 应为 \"" + l.code + "\"，现在是 \"" + c.lang + "\"");
}
const OTHER_LANGS = languages.filter((l) => l.code !== MAIN && ALL[l.code]);

// ---------------------------------------------------------------------------
// 2. 从 app.js 读取渲染器认识的占位符
// ---------------------------------------------------------------------------
const APP_FILE = path.join(WEB, "assets/js/app.js");
const APP = fs.existsSync(APP_FILE) ? fs.readFileSync(APP_FILE, "utf8") : "";
if (!APP) err("缺少文件 website/assets/js/app.js");
const TOKENS = {};
const tokenBlock = (APP.match(/var TOKENS = \{([\s\S]*?)\n {2}\};/) || [])[1] || "";
for (const m of tokenBlock.matchAll(/(\w+): \{ path: "([^"]+)", hint: "([^"]*)" \}/g)) TOKENS[m[1]] = { path: m[2], hint: m[3] };
if (APP && !Object.keys(TOKENS).length) err("无法从 app.js 读取占位符列表（TOKENS）——渲染器结构可能被改动过");
const SPECIAL = new Set([...APP.matchAll(/name === "(\w+)"/g)].map((m) => m[1]));
const CONTEXT = new Set([...APP.matchAll(/fmt\([^()]*,\s*\{\s*(\w+):/g)].map((m) => m[1]));
const SPECIAL_CONFIG = {
  whatsapp: ["contact.whatsappNumber"],
  email: ["contact.email"],
  refundPolicyLink: ["legal.refundPolicyUrl"],
  termsLink: ["legal.termsUrl"]
};
for (const [name, t] of Object.entries(TOKENS)) {
  if (get(CONFIG, t.path) === undefined) err("app.js 的占位符 {{" + name + "}} 指向 config.js 中不存在的设置 " + t.path);
}

// ---------------------------------------------------------------------------
// 3. 遍历文案中的每一段文字
// ---------------------------------------------------------------------------
function walk(node, p, acc) {
  if (typeof node === "string") acc.push({ path: p, text: node });
  else if (Array.isArray(node)) {
    node.forEach((v, i) => walk(v, p + "[" + (v && typeof v === "object" && typeof v.id === "string" ? v.id : i) + "]", acc));
  } else if (node && typeof node === "object") {
    for (const k of Object.keys(node)) walk(node[k], p ? p + "." + k : k, acc);
  }
  return acc;
}

const PAGE_OF = { rightsPage: "rights", complaintsPage: "complaints", sharePage: "share", privacyPage: "privacy" };
const pageOf = (p) => PAGE_OF[p.split(/[.[]/)[0]] || "home";

const SERVICES = CONFIG.services || {};
const readyUse = {};      // service -> [paths]
const tokenUse = {};      // config path -> [paths]
const literalMarkers = []; // [TO BE FILLED…] / [TO BE IMPLEMENTED…] typed into the copy
const cited = new Set();
const links = [];

const TOKEN_RE = /\{\{\s*([a-zA-Z]+)(?::([^{}]*))?\s*\}\}/g;
const FOOT_RE = /\[\^([\w-]+)\]/g;
const LINK_RE = /\[([^\]]+)\]\(([^)\s]+)\)/g;

for (const lang of languages) {
  const content = ALL[lang.code];
  if (!content) continue;
  const isMain = lang.code === MAIN;
  for (const { path: p, text } of walk(content, "", [])) {
    if (/\{\{(?![^{}]*\}\})/.test(text)) err("[" + lang.code + "] " + p + " 有未闭合的 {{ …（缺少 }}）");
    for (const m of text.matchAll(TOKEN_RE)) {
      const name = m[1], arg = m[2] || "";
      if (name === "ready") {
        const key = arg.split(":")[0];
        if (!SERVICES[key]) err("[" + lang.code + "] " + p + " 使用了不存在的服务开关 {{ready:" + key + "}}（config.js 的 services 里没有）");
        else if (isMain) (readyUse[key] = readyUse[key] || []).push(p);
      } else if (name === "money") {
        if (!/^\d+(\.\d+)?(-\d+(\.\d+)?)?:(GBP|EUR|USD|CNY)(:(about|over))?$/.test(arg)) err("[" + lang.code + "] " + p + " 金额格式不对：{{money:" + arg + "}}（应为 {{money:16700:USD}} 或 {{money:1000000-1300000:CNY}}）");
      } else if (TOKENS[name]) {
        if (isMain) (tokenUse[TOKENS[name].path] = tokenUse[TOKENS[name].path] || []).push(p);
      } else if (SPECIAL.has(name)) {
        if (isMain) for (const cp of SPECIAL_CONFIG[name] || []) (tokenUse[cp] = tokenUse[cp] || []).push(p);
      } else if (!CONTEXT.has(name)) {
        err("[" + lang.code + "] " + p + " 使用了渲染器不认识的占位符 {{" + name + "}}（页面上会原样显示）");
      }
    }
    if (isMain && !p.startsWith("ui.") && /\[[^\[\]]*TO BE (FILLED|IMPLEMENTED)[^\[\]]*\]/.test(text)) {
      literalMarkers.push({ path: p, text: (text.match(/\[[^\[\]]*TO BE (?:FILLED|IMPLEMENTED)[^\[\]]*\]/) || [""])[0] });
    }
    for (const m of text.matchAll(FOOT_RE)) {
      cited.add(m[1]);
      if (!(DATA.sources || {})[m[1]]) err("[" + lang.code + "] " + p + " 引用了不存在的来源注释 [^" + m[1] + "]（data.js 的 sources 里没有）");
    }
    for (const m of text.matchAll(LINK_RE)) links.push({ lang: lang.code, path: p, href: m[2], page: pageOf(p) });
    if (/(^|\.)href$/.test(p)) links.push({ lang: lang.code, path: p, href: text, page: pageOf(p) });
  }
}

// ---------------------------------------------------------------------------
// 4. 链接：页面文件和锚点是否存在
// ---------------------------------------------------------------------------
const main = ALL[MAIN] || {};
const idsOf = { home: new Set(["top", "main", "sample", "sample-contract"]), rights: new Set(["top", "main"]),
  complaints: new Set(["top", "main"]), share: new Set(["top", "main"]), privacy: new Set(["top", "main"]) };
for (const m of APP.matchAll(/sectionOpen(?:Split|Photo|Side)?\("([\w-]+)"/g)) idsOf.home.add(m[1]);
for (const m of APP.matchAll(/id="([\w-]+)"/g)) idsOf.home.add(m[1]);
for (const { path: p, text } of walk(main, "", [])) {
  if (/\.id$/.test(p)) {
    const page = pageOf(p);
    idsOf[page].add(text);
    if (page === "home" && p.startsWith("hospitals")) idsOf.home.add("hospital-" + text);
  }
}
const pageFile = { home: "index.html", rights: "rights.html", complaints: "complaints.html", share: "share.html", privacy: "privacy.html" };
const fileToPage = Object.fromEntries(Object.entries(pageFile).map(([k, v]) => [v, k]));
const external = new Set();
for (const l of links) {
  if (/^https?:\/\//i.test(l.href)) { external.add(l.href); continue; }
  if (/^mailto:/i.test(l.href)) continue;
  const m = l.href.match(/^([\w.-]+\.html)?(?:#([\w-]*))?$/);
  if (!m) { err("[" + l.lang + "] " + l.path + " 链接格式无法识别：" + l.href + "（页面上不会变成链接）"); continue; }
  const file = m[1], hash = m[2];
  if (file && !fs.existsSync(path.join(WEB, file))) { err("[" + l.lang + "] " + l.path + " 链接到不存在的页面 " + file); continue; }
  const page = hash === "sample" || hash === "sample-contract" ? "home" : file ? fileToPage[file] : l.page;
  if (hash && page && idsOf[page] && !idsOf[page].has(hash)) {
    warn("[" + l.lang + "] " + l.path + " 链接到 " + (file || pageFile[l.page]) + "#" + hash + "，但没找到这个锚点（请在浏览器里点一下确认）");
  }
}

// ---------------------------------------------------------------------------
// 5. 宣传用语复核（广告法规、医疗广告规则和项目自己的红线）
// ---------------------------------------------------------------------------
const NEGATION = /\b(no|not|never|nobody|no one|cannot|can[’']t|doesn[’']t|don[’']t|won[’']t|isn[’']t|aren[’']t|without|neither|nor)\b/i;
const CLAIMS = [
  { re: /\bcur(e|es|ed|ing)\b/i, neg: true, level: "error", why: "不得承诺或暗示治愈" },
  { re: /\bguarantee(d|s)?\b/i, neg: true, level: "error", why: "不得作出保证" },
  { re: /world[’']?s?\s+(no\.?\s*1|number one|best|first|largest|leading)|\bno\.\s?1\b|\bnumber one\b|#1\b/i, level: "error", why: "不得使用“世界第一”类说法" },
  { re: /partner hospitals?/i, neg: true, level: "error", why: "签订书面协议前不得称“合作医院”" },
  { re: /\b(24\/7|24-hour|24 hours|round[- ]the[- ]clock|around[- ]the[- ]clock)\b/i, neg: true, level: "warn", why: "只有真实排班才能写 24 小时服务" },
  { re: /visa[- ]free/i, level: "warn", why: "免签入境不能用于就医——请对照使领馆最新规定复核整句" },
  { re: /\b(jump the queue|queue[- ]jump\w*|skip the (queue|line)|fast[- ]track\w*|guanxi)\b/i, neg: true, level: "warn", why: "不得暗示插队或“关系”" },
  { re: /\b(risk[- ]free|painless|miracle|100\s?%|success rates?|survival rates?)\b/i, neg: true, level: "warn", why: "疗效或安全性说法需要来源，且不得夸大" },
  { re: /\b(testimonials?|five[- ]star|5[- ]star)\b/i, neg: true, level: "warn", why: "不得使用虚构评价" }
];
const claimHits = [];
for (const { path: p, text } of walk(main, "", [])) {
  for (const rule of CLAIMS) {
    const re = new RegExp(rule.re.source, rule.re.flags.includes("g") ? rule.re.flags : rule.re.flags + "g");
    for (const m of text.matchAll(re)) {
      const before = text.slice(Math.max(0, m.index - 45), m.index);
      if (rule.neg && NEGATION.test(before)) continue;
      const snippet = clip(text.slice(Math.max(0, m.index - 50), m.index + m[0].length + 50).replace(/\s+/g, " "), 130);
      claimHits.push({ level: rule.level, msg: p + "：“…" + snippet + "…” — " + rule.why });
    }
  }
}
for (const h of claimHits) (h.level === "error" ? err : warn)("用语：" + h.msg);

// ---------------------------------------------------------------------------
// 5b. 其他语言版本：结构必须与英文版一致，中文另有一套用语红线
// ---------------------------------------------------------------------------
// (lang here is an option’s own language, e.g. Deutsch → "de"; the file’s top-level lang is handled by LANG_KEYS first)
const SAME_KEYS = /(^|\.)(id|icon|href|tone|cat|style|kind|key|value|url|photoSrc|config|status|city|localName|lang|match)$/;
const LANG_KEYS = /^(lang|dir|numberLocale)$/;
const bagOf = (re, t, f = (m) => m[0]) => [...t.matchAll(re)].map(f).sort().join(" ");
const tokBag = (t) => bagOf(/\{\{\s*(\w+)(?::([^:{}]*))?(?::[^{}]*)?\s*\}\}/g, t, (m) => (m[1] === "ready" || m[1] === "money" ? m[1] + ":" + (m[2] || "") : m[1]));
const count = (re, t) => (t.match(re) || []).length;
const parity = {}; // code -> { texts, problems }
const mainLeaves = new Map(walk(main, "", []).map((x) => [x.path, x.text]));
for (const lang of OTHER_LANGS) {
  const code = lang.code;
  const tag = "[" + code + "] ";
  const other = new Map(walk(ALL[code], "", []).map((x) => [x.path, x.text]));
  const before = errors.length;
  let texts = 0;
  for (const p of mainLeaves.keys()) if (!other.has(p)) err(tag + "缺少 " + p + "（英文版有这一项，这个语言版本没有）");
  for (const p of other.keys()) if (!mainLeaves.has(p)) err(tag + "多出 " + p + "（英文版没有这一项——英文版删改后，其他语言要同步）");
  for (const [p, en] of mainLeaves) {
    if (!other.has(p) || LANG_KEYS.test(p)) continue;
    const t = other.get(p);
    if (SAME_KEYS.test(p)) { if (t !== en) err(tag + p + " 必须与英文版相同（“" + clip(en, 40) + "”），这里是“" + clip(t, 40) + "”"); continue; }
    if (!en.trim()) continue;
    texts++;
    if (tokBag(en) !== tokBag(t)) err(tag + p + " 的占位符与英文版不同：英文 {{" + (tokBag(en) || "无") + "}}，这里 {{" + (tokBag(t) || "无") + "}}");
    if (bagOf(/\{\{money:[^}]*\}\}/g, en) !== bagOf(/\{\{money:[^}]*\}\}/g, t)) err(tag + p + " 的金额 {{money:…}} 与英文版不同（金额和币种必须一字不差）");
    if (bagOf(FOOT_RE, en) !== bagOf(FOOT_RE, t)) err(tag + p + " 的来源注释 [^…] 与英文版不同");
    if (bagOf(/\]\(([^)\s]+)\)/g, en) !== bagOf(/\]\(([^)\s]+)\)/g, t)) err(tag + p + " 的链接地址与英文版不同");
    for (const k of ["TO BE FILLED", "TO BE IMPLEMENTED"]) if (count(new RegExp(k, "g"), en) !== count(new RegExp(k, "g"), t)) err(tag + p + " 的 [" + k + "] 标记数量与英文版不同（标记里的英文关键词不要翻译）");
    if (count(/\*\*/g, en) !== count(/\*\*/g, t)) warn(tag + p + " 的加粗 **…** 与英文版数量不同");
  }
  parity[code] = { texts, problems: errors.length - before };
}

// 中文用语红线：前面 14 个字以内有否定词（不、没、无、非、未、别、勿）时视为否定句，不报
const ZH_NEG = /[不没无非未别勿]/;
const ZH_CLAIMS = [
  { re: /治愈|根治|痊愈|药到病除/g, neg: true, level: "error", why: "不得承诺或暗示治愈" },
  { re: /保证|担保/g, neg: true, level: "error", why: "不得作出保证" },
  { re: /(世界|全球|全国|中国|亚洲)第一|第一名|首屈一指|No\.?\s?1/gi, level: "error", why: "不得使用“第一”类绝对化用语（广告法第九条）" },
  { re: /合作医院/g, neg: true, level: "error", why: "签订书面协议前不得称“合作医院”——请用“可协助联系的医院”" },
  { re: /24\s?小时|全天候|7\s?[×xX*]\s?24/g, neg: true, level: "warn", why: "只有真实排班才能写 24 小时服务" },
  { re: /免签/g, level: "warn", why: "免签入境不能用于就医——请对照使领馆最新规定复核整句" },
  { re: /插队|走关系|托关系|走后门|关系费|加急费|绿色通道/g, neg: true, level: "warn", why: "不得暗示插队或“关系”" },
  { re: /无风险|零风险|无痛|无副作用|奇迹|神奇|100\s?%|百分之百|成功率|治愈率|生存率|有效率/g, neg: true, level: "warn", why: "疗效或安全性说法需要来源，且不得夸大" },
  { re: /好评|五星|患者评价|真实案例|感谢信|锦旗/g, neg: true, level: "warn", why: "不得使用虚构评价或患者故事" },
  { re: /最好|最佳|最优|最先进|顶级|顶尖|领先|权威|一流/g, neg: true, level: "warn", why: "绝对化或夸大用语（广告法第九条）——请复核" }
];
for (const lang of OTHER_LANGS.filter((l) => /^zh/.test(l.code))) {
  for (const { path: p, text } of walk(ALL[lang.code], "", [])) {
    if (SAME_KEYS.test(p)) continue;
    for (const rule of ZH_CLAIMS) {
      for (const m of text.matchAll(rule.re)) {
        if (rule.neg && ZH_NEG.test(text.slice(Math.max(0, m.index - 14), m.index))) continue;
        const snippet = clip(text.slice(Math.max(0, m.index - 30), m.index + m[0].length + 30).replace(/\s+/g, " "), 90);
        (rule.level === "error" ? err : warn)("用语：[" + lang.code + "] " + p + "：“…" + snippet + "…” — " + rule.why);
      }
    }
  }
}

// ---------------------------------------------------------------------------
// 6. 设置项：哪些还没填
// ---------------------------------------------------------------------------
const OPTIONAL = new Set(["contact.videoCallBookingUrl", "contact.whatsappDisplay", "heroPhoto.webp"]);
// without a photo, its source and licence are not needed
if (blank((CONFIG.heroPhoto || {}).src)) for (const k of ["heroPhoto.src", "heroPhoto.source", "heroPhoto.licence"]) OPTIONAL.add(k);
// the same for the section photos (config.js sectionPhotos); the WebP versions are always optional
for (const [k, ph] of Object.entries(CONFIG.sectionPhotos || {})) {
  OPTIONAL.add("sectionPhotos." + k + ".webp");
  if (blank((ph || {}).src)) for (const f of ["src", "source", "licence"]) OPTIONAL.add("sectionPhotos." + k + "." + f);
}
const SKIP_TOP = new Set(["services", "languages", "analytics"]);
// 这些值在每种语言里都一样（名称、号码、地址、网址、价格），不需要分语言写
// heroPhoto, sectionPhotos: file names, and the source and licence notes, which are a record only and never shown on the page
const LANG_NEUTRAL = /^(brandName|siteUrl|sourcesLastReviewed|heroPhoto\.|sectionPhotos\.|contact\.|legal\.|packages\.|company\.(legalName|registrationNumber|registeredAddress)$)/;
const langCodes = languages.map((l) => l.code);
const emptyConfig = [];
const langMaps = [];          // 已按语言分写的设置
const missingTranslation = []; // { path, code }
const sameEverywhere = [];     // 只写了一种语言的文字
(function scan(node, p) {
  for (const k of Object.keys(node)) {
    const cp = p ? p + "." + k : k;
    if (!p && SKIP_TOP.has(k)) continue;
    const v = node[k];
    if (isLangMap(v)) {
      langMaps.push(cp);
      if (Object.values(v).every(blank)) emptyConfig.push(cp);
      else for (const code of langCodes) if (blank(v[code])) missingTranslation.push({ path: cp, code });
    } else if (v && typeof v === "object" && !Array.isArray(v)) scan(v, cp);
    else if (blank(v)) emptyConfig.push(cp);
    else if (typeof v === "string" && langCodes.length > 1 && /[A-Za-z]{2,}\s+[A-Za-z]{2,}/.test(v) && !LANG_NEUTRAL.test(cp)) sameEverywhere.push(cp);
  }
})(CONFIG, "");
for (const m of missingTranslation) (LAUNCH ? err : warn)("config.js：" + m.path + " 缺少 " + m.code + " 的文字（这个语言的页面会显示英文）");
for (const cp of sameEverywhere) warn("config.js：" + cp + " 只写了一段文字（“" + clip(String(get(CONFIG, cp)), 40) + "”），所有语言的页面都会显示它——请写成 { \"en-GB\": \"…\", \"zh-CN\": \"…\" }");
for (const l of languages) {
  if (l.code === "en-GB") continue;
  if (l.reviewed !== true) (LAUNCH ? err : warn)((LAUNCH ? "" : "预览期：") + l.label + "（" + l.code + "）是翻译初稿，尚未经专业医学翻译和律师审核——审核完成后在 config.js 的 languages 里写上 reviewed: true");
}

// ---------------------------------------------------------------------------
// 7. 其他上线条件
// ---------------------------------------------------------------------------
const serviceKeys = Object.keys(SERVICES);
for (const k of serviceKeys) {
  const s = SERVICES[k] || {};
  if (s.ready === true && blank(s.evidence)) err("服务开关 " + k + " 已设为 ready: true，但 evidence 是空的——请写明依据（人员、合同、测试日期）");
  if (s.ready !== true && s.ready !== false) err("服务开关 " + k + " 的 ready 必须是 true 或 false");
  if (!readyUse[k]) warn("服务开关 " + k + " 在文案中没有被使用（可以删除，或检查是否漏标）");
}

const pages = fs.readdirSync(WEB).filter((f) => f.endsWith(".html"));
const KNOWN_PAGES = new Set(["home", "rights", "complaints", "share", "privacy"]);
const htmlNoindex = [];
for (const f of pages) {
  const html = fs.readFileSync(path.join(WEB, f), "utf8");
  if (/<meta\s+name="robots"\s+content="[^"]*noindex/i.test(html)) htmlNoindex.push(f);
  if (!/http-equiv="Content-Security-Policy"/i.test(html)) warn(f + " 缺少内容安全策略（CSP）meta 标签");
  const page = (html.match(/<body[^>]*data-page="([\w-]+)"/) || [])[1];
  if (!page || !KNOWN_PAGES.has(page)) warn(f + " 的 <body data-page> 不是渲染器认识的页面名，会显示首页内容");
  const scripts = [...html.matchAll(/<script[^>]*src="([^"]+)"/g)].map((m) => m[1]);
  const want = ["content/config.js", "content/data.js", "content/" + MAIN + ".js", "assets/js/app.js"];
  if (want.join("|") !== scripts.filter((s) => want.includes(s)).join("|")) err(f + " 的 <script> 顺序应为：" + want.join(" → "));
  const title = (html.match(/<title>([^<]*)<\/title>/) || [])[1] || "";
  if (CONFIG.brandName && !title.includes(CONFIG.brandName)) warn(f + " 的 <title> 里没有当前品牌名“" + CONFIG.brandName + "”——改名后请同时改 HTML");
}
if (!fs.existsSync(path.join(WEB, ".nojekyll"))) warn("website/.nojekyll 不见了（GitHub Pages 需要它）");
for (const bad of ["internal", "tools"]) if (fs.existsSync(path.join(WEB, bad))) err("website/" + bad + " 不应存在——发布目录里只能有公开文件");
for (const f of fs.readdirSync(WEB)) if (/\.(md|docx?|xlsx?|csv|pdf)$/i.test(f)) err("website/" + f + " 是文档文件，不应放进发布目录");

for (const p of DATA.prices || []) for (const side of ["europe", "china"]) for (const v of p[side] || []) {
  if (!["GBP", "EUR", "USD", "CNY"].includes(v.cur)) err("data.js 价格 " + p.id + " 的币种不对：" + v.cur);
}
for (const id of Object.keys(DATA.sources || {})) if (!cited.has(id)) warn("data.js 的来源 " + id + " 没有在文案中被引用");
const rates = CONFIG.exchangeRates || {};
for (const k of ["usdPerGbp", "usdPerEur", "cnyPerUsd"]) if (!(typeof rates[k] === "number" && rates[k] > 0)) err("config.js 汇率 " + k + " 必须是正数");

// 照片规则（README 第 8 节）：首屏照片只能是授权的示意照片，并且必须标注；上线前写明来源和授权（config.js heroPhoto）
const HP = CONFIG.heroPhoto || {};
if (!blank(HP.src)) {
  const files = [HP.src].concat(String(HP.webp || "").split(",").map((x) => x.trim().split(/\s+/)[0]).filter(Boolean));
  for (const f of files) if (!fs.existsSync(path.join(WEB, f))) err("config.js 的 heroPhoto 指向不存在的文件 website/" + f);
  for (const [code, C] of Object.entries(ALL)) {
    if (blank(get(C, "hero.photoLabel"))) err("[" + code + "] 首屏用了照片，但 hero.photoLabel 是空的——示意照片必须标注（英文版写 “Illustrative photo”，中文版写“示意图”）");
    else if (/\bAI\b/i.test(String((CONFIG.heroPhoto || {}).source || "")) && !/\bAI\b/.test(get(C, "hero.photoLabel"))) err("[" + code + "] heroPhoto.source 写明照片是 AI 生成的，但 hero.photoLabel 没有说明——英文版写 “Illustrative image (AI-generated)”，中文版写“示意图（AI 生成）”");
  }
}
// 栏目照片（config.js sectionPhotos：首页各节标题旁、政策类子页面的标题旁）：文件必须存在，照片上必须标注“示意图”
const SP = CONFIG.sectionPhotos || {};
const usedSP = Object.keys(SP).filter((k) => !blank((SP[k] || {}).src));
for (const k of usedSP) {
  const ph = SP[k];
  const files = [ph.src].concat(String(ph.webp || "").split(",").map((x) => x.trim().split(/\s+/)[0]).filter(Boolean));
  for (const f of files) if (!fs.existsSync(path.join(WEB, f))) err("config.js 的 sectionPhotos." + k + " 指向不存在的文件 website/" + f);
  if (!APP.includes(', "' + k + '"') && !APP.includes('"sectionPhotos.' + k)) warn("config.js 设置了 sectionPhotos." + k + "，但 app.js 里没有哪一节用它（sectionOpenPhoto、sectionOpenSide 或子页面标题）");
}
if (usedSP.length) for (const [code, C] of Object.entries(ALL)) {
  if (blank(get(C, "ui.photoLabel"))) err("[" + code + "] 栏目用了照片，但 ui.photoLabel 是空的——示意照片必须标注（英文版写 “Illustrative photo”，中文版写“示意图”）");
  else if (usedSP.some((k) => /\bAI\b/i.test(String(SP[k].source || ""))) && !/\bAI\b/.test(get(C, "ui.photoLabel"))) err("[" + code + "] sectionPhotos 里有 AI 生成的照片，但 ui.photoLabel 没有说明——英文版写 “Illustrative image (AI-generated)”，中文版写“示意图（AI 生成）”");
}
// 用了照片，页脚就署上摄影师的名字（footer.photoCredit）；换照片时记得改
if (!blank(HP.src) || usedSP.length) for (const [code, C] of Object.entries(ALL)) {
  if (blank(get(C, "footer.photoCredit"))) warn("[" + code + "] 网站用了照片，但 footer.photoCredit 是空的——Unsplash 不强制署名，但我们署上摄影师的名字");
}
// 没有照片时，首屏显示我们自己画的线描插画（app.js 里写死的文件名）
if (blank(HP.src) && !fs.existsSync(path.join(WEB, "assets/img/hero/hero-scene.svg"))) err("首屏没有照片时显示线描插画 website/assets/img/hero/hero-scene.svg，但这个文件不见了");
for (const [code, C] of Object.entries(ALL)) {
  if (C && C.hero && "photoSrc" in C.hero) warn("[" + code + "] hero.photoSrc 已不再使用——首屏照片现在在 config.js 的 heroPhoto 里设置");
}

// 医院（README 第 7 节，2026-12-03 第五轮）：六座城市是选项卡，每座城市至少一张医院卡片；可协助联系的医院必须写优势；
// “同城其他医院”（alsoInCity）没有自己的来源链接，每条都要带来源注释 [^…]；选择题每个答案都要有结果文字，match 只写城市 id；
// 按委托方要求（2026-12-03），这一节不再出现“以上信息只来自公开资料”“目前还不能协助联系”之类的说明
const HOSP = main.hospitals || {};
const cityIds = (HOSP.cities || []).map((c) => c.id);
const hospIds = new Set();
for (const id of cityIds) if (cityIds.indexOf(id) !== cityIds.lastIndexOf(id)) { err("hospitals.cities 里城市 id “" + id + "” 重复"); break; }
for (const id of cityIds) if (!(HOSP.list || []).some((h) => h.city === id)) err("hospitals.cities 里的城市 “" + id + "” 没有医院卡片（hospitals.list 里没有 city: \"" + id + "\"）——这个选项卡点开是空的");
(HOSP.list || []).forEach((h, i) => {
  const at = "hospitals.list[" + (h.id || i) + "]";
  if (blank(h.id)) err(at + " 缺少 id（页面锚点 #hospital-… 用它）");
  else if (hospIds.has(h.id)) err(at + " 的 id 重复");
  else hospIds.add(h.id);
  if (!cityIds.includes(h.city)) err(at + " 的 city “" + h.city + "” 不在 hospitals.cities 里——这张卡片不会出现在任何选项卡下");
  if (!(HOSP.statuses || {})[h.status]) err(at + " 的 status “" + h.status + "” 不在 hospitals.statuses 里");
  if (h.status === "partner") warn(at + " 标为“正式合作（书面协议）”——只有签了书面协议才能这样标，请在 VERIFICATION_CHECKLIST 登记协议日期");
  if ((h.status === "contact" || h.status === "partner") && ![].concat(h.strengths || []).some((x) => !blank(x))) err(at + " 是可协助联系的医院，但没有写优势（strengths）");
  if (!h.source || blank(h.source.label) || !/^https?:\/\//.test(String(h.source.url || ""))) err(at + " 缺少官方来源（source.label 和以 http 开头的 source.url）——卡片上的事实要能让患者自己核对");
  (h.alsoInCity || []).forEach((a, j) => {
    if (!FOOT_RE.test(String(a.text || ""))) err(at + ".alsoInCity[" + j + "]（" + (a.name || "") + "）的 text 没有来源注释 [^…]——同城其他医院没有自己的来源链接，每条优势都要注明出处");
    FOOT_RE.lastIndex = 0;
  });
});
for (const o of (HOSP.chooser || {}).options || []) {
  for (const id of String(o.match || "").split(/\s+/).filter(Boolean)) if (!cityIds.includes(id)) err("hospitals.chooser.options[" + o.value + "] 的 match 里有 “" + id + "”，不是 hospitals.cities 里的城市 id");
}
const HOSP_QUIET = { en: /public information|only public (?:sources|information)|can[’']?t (?:yet )?help you|cannot (?:yet )?help you|not yet able|next cities we plan/i,
  zh: /公开资料|(?:还|暂|暂时|目前|尚)(?:不能|无法)协助|下一步计划覆盖|拟覆盖/ };
for (const [code, C] of Object.entries(ALL)) {
  const H = (C && C.hospitals) || {};
  const tag = code === MAIN ? "" : "[" + code + "] ";
  for (const o of (H.chooser || {}).options || []) if (blank(((H.chooser || {}).results || {})[o.value])) err(tag + "hospitals.chooser.results 里没有选项 “" + o.value + "” 的结果文字——选了这一项，页面上什么也不显示");
  (H.list || []).forEach((h, i) => {
    const at = tag + "hospitals.list[" + (h.id || i) + "]";
    [].concat(h.strengths || []).forEach((x, j) => { if (blank(x)) err(at + ".strengths[" + j + "] 是空的"); });
    (h.alsoInCity || []).forEach((a, j) => {
      const empty = ["name", "localName", "focus", "text"].filter((k) => blank(a[k]));
      if (empty.length) err(at + ".alsoInCity[" + j + "] 未填：" + empty.join("、"));
    });
  });
  const quiet = HOSP_QUIET[/^zh/.test(code) ? "zh" : "en"];
  for (const { path: hp, text } of walk(H, "hospitals", [])) {
    if (/^hospitals\.statuses\./.test(hp) || SAME_KEYS.test(hp)) continue;
    const m = text.match(quiet);
    if (m) err(tag + hp + "：“" + clip(text.slice(Math.max(0, m.index - 30), m.index + m[0].length + 30).replace(/\s+/g, " "), 90) + "” — 委托方要求（2026-12-03）医院一节不写“只来自公开资料”“还不能协助联系”“下一步计划覆盖”之类的说明");
  }
}

// 表单红线（README 第 11 节）：只问非敏感问题；偏好只是“希望”、陪伴服务只是“需求”，都必须保留说明
// language = 服务语言，destination = 意向城市，stay = 计划停留，services = 需要的陪伴服务（委托方最终指令第十四节）
// purpose, records and budget (round 11): what to help with first, roughly which records exist (never the records
// themselves) and a rough budget range — all optional, none of them sensitive
const FORM_OK = new Set(["purpose", "country", "language", "need", "records", "destination", "when", "stay", "budget", "party", "companions", "services", "prefs", "reply"]);
const formKeys = [...APP.matchAll(/\b(?:sel|checks)\("(\w+)"/g)].map((m) => m[1]);
for (const k of formKeys) {
  if (!FORM_OK.has(k)) err("表单新增了字段 “" + k + "”。表单只收非敏感信息（不收姓名、联系方式、病情、病历、护照等）；确认后把它加进 tools/check-content.mjs 的 FORM_OK，并同步隐私页面和 README 第 11 节");
  for (const [code, C] of Object.entries(ALL)) if (!get(C, "contact.form.fields." + k + ".label")) err("[" + code + "] 表单字段 " + k + " 在 contact.form.fields 里没有文案");
}
for (const [code, C] of Object.entries(ALL)) {
  if (!formKeys.includes("prefs")) break;
  if (blank(get(C, "contact.form.fields.prefs.note"))) err("[" + code + "] 偏好选项缺少说明（contact.form.fields.prefs.note）：必须写明这些只是希望，不是已包含的服务，以沟通确认为准");
  if (blank(get(C, "contact.form.summary.prefsNote"))) err("[" + code + "] 需求单缺少偏好说明（contact.form.summary.prefsNote）");
}
for (const [code, C] of Object.entries(ALL)) {
  if (!formKeys.includes("services")) break;
  if (blank(get(C, "contact.form.fields.services.note"))) err("[" + code + "] 陪伴服务选项缺少说明（contact.form.fields.services.note）：必须写明这些只是需求、不是预订，能否安排和费用以书面确认为准");
  if (blank(get(C, "contact.form.summary.servicesNote"))) err("[" + code + "] 需求单缺少陪伴服务说明（contact.form.summary.servicesNote）");
}

// ---------------------------------------------------------------------------
// 8. 输出
// ---------------------------------------------------------------------------
out(bold("MediBridge China — 内容检查"));
out(dim("模式：" + (LAUNCH ? "上线检查（draftMode = false 或 --launch）" : "预览（draftMode = true）——未填项只作提醒；上线前请运行 --launch")));
out();

const usedEmpty = emptyConfig.filter((cp) => tokenUse[cp]);
const otherEmpty = emptyConfig.filter((cp) => !tokenUse[cp]);
out(bold("一、尚未填写的设置（config.js）：" + emptyConfig.length + " 项"));
for (const cp of usedEmpty) out("  · " + cp + dim("  — 文案中 " + tokenUse[cp].length + " 处显示 [TO BE FILLED]"));
const APP_REST = APP.replace(tokenBlock, "");
const RECORD_ONLY = { "heroPhoto.source": "首屏照片从哪里来（只作记录，不显示在页面上）", "heroPhoto.licence": "首屏照片的商用授权和肖像授权（只作记录，不显示在页面上）" };
for (const k of Object.keys(CONFIG.sectionPhotos || {})) {
  RECORD_ONLY["sectionPhotos." + k + ".source"] = "栏目照片从哪里来（只作记录，不显示在页面上）";
  RECORD_ONLY["sectionPhotos." + k + ".licence"] = "栏目照片的商用授权和肖像授权（只作记录，不显示在页面上）";
}
for (const cp of otherEmpty) {
  const last = cp.split(".").pop();
  out("  · " + cp + dim(OPTIONAL.has(cp) ? "  — 可选" : RECORD_ONLY[cp] ? "  — " + RECORD_ONLY[cp] : APP_REST.includes(last) ? "  — 页面其他位置使用（页脚、套餐价格、分享链接等）" : "  — 文案中暂未使用"));
}
if (!emptyConfig.length) out(green("  全部已填写"));
out();

const notReady = serviceKeys.filter((k) => (SERVICES[k] || {}).ready !== true);
out(bold("二、服务就绪开关：共 " + serviceKeys.length + " 个，已就绪 " + (serviceKeys.length - notReady.length) + " 个"));
out(dim("  未就绪的服务在页面上显示 [TO BE IMPLEMENTED]。只有人员、合同、流程都真实到位，才能改成 ready: true 并写明依据。"));
for (const k of notReady.sort((a, b) => (readyUse[b] || []).length - (readyUse[a] || []).length)) {
  const where = readyUse[k] || [];
  out("  ✗ " + bold(k) + dim("（" + where.length + " 处）") + "  " + (SERVICES[k].what || ""));
  const show = SHOW_ALL ? where : where.slice(0, 3);
  for (const p of show) out(dim("      " + p));
  if (where.length > show.length) out(dim("      …另 " + (where.length - show.length) + " 处（加 --all 查看全部）"));
}
for (const k of serviceKeys.filter((x) => !notReady.includes(x))) out(green("  ✓ " + k) + dim("  依据：" + SERVICES[k].evidence));
out();

out(bold("三、文案中直接写着的占位标记：" + literalMarkers.length + " 处"));
for (const m of SHOW_ALL ? literalMarkers : literalMarkers.slice(0, 8)) out(dim("  · " + m.path + "  " + clip(m.text, 80)));
if (!SHOW_ALL && literalMarkers.length > 8) out(dim("  …另 " + (literalMarkers.length - 8) + " 处（加 --all 查看全部）"));
out();

const confirmSources = Object.entries(DATA.sources || {}).filter(([, s]) => s.status === "confirm").map(([id]) => id);
out(bold("四、来源与数字"));
out("  来源注释 " + Object.keys(DATA.sources || {}).length + " 条，其中待补来源（页面显示“正在核实”）：" + (confirmSources.join("、") || "无"));
out("  汇率日期：" + shown(rates.asOf) + dim("  —— 上线前更新，之后每月更新"));
out("  来源最近核对日期：" + (blank(CONFIG.sourcesLastReviewed) ? "（空）" : CONFIG.sourcesLastReviewed));
for (const s of Object.values(DATA.sources || {})) if (s && s.url) external.add(s.url);
out("  外部链接（文案和来源注释）：" + external.size + " 个" + dim("（上线前逐个打开确认）"));
out();

out(bold("五、语言版本：" + languages.map((l) => l.label + "（" + l.code + (l.code === MAIN ? "，默认" : "") + "）").join("、")));
for (const l of OTHER_LANGS) {
  const r = parity[l.code] || { texts: 0, problems: 0 };
  out("  " + (r.problems ? red("✗ ") : green("✓ ")) + l.label + "：" + r.texts + " 段文字与英文版逐项对照，" + (r.problems ? r.problems + " 处不一致（见下方错误）" : "结构、占位符、来源注释、链接和标记一致") +
    dim(l.reviewed === true ? "  已审核" : "  翻译初稿，未经专业审核"));
}
out("  config.js 里按语言分写的文字：" + (langMaps.length ? langMaps.join("、") : "无") + (missingTranslation.length ? red("；缺少翻译 " + missingTranslation.length + " 处") : ""));
out();

// 上线标准：未填 / 未就绪 / noindex 都是错误
if (LAUNCH) {
  for (const cp of emptyConfig) if (!OPTIONAL.has(cp)) err("上线前必须填写 config.js：" + cp);
  for (const k of notReady) if (readyUse[k]) err("服务 " + k + " 未就绪，但文案中有 " + readyUse[k].length + " 处承诺——改成 ready: true（附依据），或删除这些句子");
  for (const m of literalMarkers) err("文案中仍有占位标记：" + m.path + "  " + clip(m.text, 60));
  for (const f of htmlNoindex) err(f + " 仍有 noindex（搜索引擎不会收录）——上线时删除这一行");
  if (CONFIG.draftMode !== false) err("config.js 的 draftMode 仍是 true（页面顶部会显示“预览版”横幅）");
  // 团队和“就医体验”一节的场景照写在内容文件里，不在 config.js：留空时页面会显示 [TO BE FILLED] 或照片占位框
  for (const l of languages) {
    const c = ALL[l.code];
    if (!c) continue;
    const tag = l.code === MAIN ? "" : "[" + l.code + "] ";
    ((c.team || {}).members || []).forEach((m, i) => {
      const empty = ["name", "languages", "basedIn", "timeZone", "background", "why", "photo"].filter((k) => blank(m[k]));
      if (empty.length) err(tag + "团队成员 team.members[" + i + "]（" + (m.role || "") + "）未填：" + empty.join("、") + "——上线后页面会显示 [TO BE FILLED] 或照片占位框");
    });
    if (c.expect && blank(c.expect.photoSrc)) err(tag + "“就医体验”（What to expect）一节的场景照 expect.photoSrc 未填——上线后页面会显示照片占位框");
  }
  if (CONFIG.analytics && CONFIG.analytics.enabled) warn("已开启统计：请先更新隐私页面、Cookie 同意和 CSP，并删除“不使用 Cookie”的说法");
} else {
  if (htmlNoindex.length) warn("预览期：" + htmlNoindex.length + " 个页面带 noindex（正确；上线时删除）");
  if (CONFIG.draftMode) warn("预览期：draftMode = true（正确；上线时改为 false）");
}

finish(false);

function finish(early) {
  if (early) out(red("无法读取 config.js，检查中止。"));
  if (warnings.length) {
    out(bold(yellow("提醒（" + warnings.length + "）")));
    for (const w of warnings) out(yellow("  ! ") + w);
    out();
  }
  if (errors.length) {
    out(bold(red("错误（" + errors.length + "）")));
    for (const e of errors) out(red("  ✗ ") + e);
    out();
  }
  out(errors.length ? red(bold("结果：有 " + errors.length + " 个错误需要处理。")) : green(bold("结果：没有错误。")) + (warnings.length ? dim("（" + warnings.length + " 条提醒）") : ""));
  console.log(lines.join("\n"));
  process.exit(errors.length ? 1 : 0);
}
