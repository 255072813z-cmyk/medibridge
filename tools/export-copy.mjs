#!/usr/bin/env node
/*
 * 导出完整文案 → internal/COPY_DECK.md
 * ---------------------------------------------------------------------
 *   node tools/export-copy.mjs            导出英文（en-GB）
 *   node tools/export-copy.mjs zh-CN      导出其他语言 → internal/COPY_DECK.zh-CN.md
 *
 * 用途：法务审核、医疗广告合规审核、翻译和校对——不用打开网站就能逐句审阅。
 * 导出其他语言时，每一句下面附英文原文，方便译者和律师对照审核。
 * 每一句前面都标着它在 website/content/<语言>.js 中的位置，审核意见可以直接对应到源文件。
 * 不要手改导出的文件：改 content/<语言>.js 之后重新导出。
 */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const WEB = path.join(ROOT, "website");
const LANG = process.argv[2] || "en-GB";
const OUT = path.join(ROOT, "internal", LANG === "en-GB" ? "COPY_DECK.md" : "COPY_DECK." + LANG + ".md");

const sandbox = { window: {} };
vm.createContext(sandbox);
for (const f of ["content/config.js", "content/data.js", "content/en-GB.js"].concat(LANG === "en-GB" ? [] : ["content/" + LANG + ".js"])) {
  const file = path.join(WEB, f);
  if (!fs.existsSync(file)) { console.error("找不到 website/" + f); process.exit(1); }
  new vm.Script(fs.readFileSync(file, "utf8"), { filename: f }).runInContext(sandbox);
}
const CONFIG = sandbox.window.MB_CONFIG;
const DATA = sandbox.window.MB_DATA;
const C = (sandbox.window.MB_CONTENT || {})[LANG];
if (!C) { console.error("content/" + LANG + ".js 没有定义 window.MB_CONTENT[\"" + LANG + "\"]"); process.exit(1); }
const EN = LANG === "en-GB" ? null : (sandbox.window.MB_CONTENT || {})["en-GB"]; // English source shown under each line

const APP = fs.readFileSync(path.join(WEB, "assets/js/app.js"), "utf8");
const TOKENS = {};
const block = (APP.match(/var TOKENS = \{([\s\S]*?)\n {2}\};/) || [])[1] || "";
for (const m of block.matchAll(/(\w+): \{ path: "([^"]+)", hint: "([^"]*)" \}/g)) TOKENS[m[1]] = { path: m[2], hint: m[3] };

// config.js 里按语言分写的文字（{ "en-GB": "…", "zh-CN": "…" }）取这个语言的，没有时取英文
const isLangMap = (v) => !!v && typeof v === "object" && !Array.isArray(v) && Object.keys(v).length > 0 && Object.keys(v).every((k) => /^[a-z]{2}(-[A-Z]{2})?$/.test(k));
let inLang = LANG; // the language whose text is being resolved
const get = (o, p) => {
  const v = p.split(".").reduce((a, k) => (a == null ? undefined : a[k]), o);
  return isLangMap(v) ? (v[inLang] == null || String(v[inLang]).trim() === "" ? v["en-GB"] : v[inLang]) : v;
};
const blank = (v) => v === undefined || v === null || (typeof v === "string" && v.trim() === "");
const SYM = { GBP: "£", EUR: "€", USD: "US$", CNY: "¥" };
const num = (n) => Number(n).toLocaleString("en-GB");

let tbf = 0, tbi = 0;
const fill = (hint) => { tbf++; return "⟦TO BE FILLED" + (hint ? ": " + hint : "") + "⟧"; };

function resolve(text) {
  return String(text)
    .replace(/\{\{\s*ready:(\w+)(?::([^{}]*))?\s*\}\}/g, (m, key, t) => {
      if ((CONFIG.services[key] || {}).ready === true) return t || "";
      tbi++;
      return "⟦TO BE IMPLEMENTED: " + key + "⟧";
    })
    .replace(/\{\{\s*money:([^{}]*)\}\}/g, (m, arg) => {
      const [amt, cur = "USD", q = ""] = arg.split(":");
      const val = amt.split("-").map(num).join("–");
      return (q ? q + " " : "") + (SYM[cur] || cur + " ") + val;
    })
    .replace(/\{\{\s*(\w+)\s*\}\}/g, (m, name) => {
      if (name === "year") return String(new Date().getFullYear());
      if (name === "whatsapp") return blank(CONFIG.contact.whatsappDisplay || CONFIG.contact.whatsappNumber) ? fill("WhatsApp number") : (CONFIG.contact.whatsappDisplay || "+" + CONFIG.contact.whatsappNumber);
      if (name === "email") return blank(CONFIG.contact.email) ? fill("email address") : CONFIG.contact.email;
      if (name === "refundPolicyLink") return blank(CONFIG.legal.refundPolicyUrl) ? fill("refund policy") : "[refund policy](" + CONFIG.legal.refundPolicyUrl + ")";
      if (name === "termsLink") return blank(CONFIG.legal.termsUrl) ? fill("terms of service") : "[terms of service](" + CONFIG.legal.termsUrl + ")";
      const t = TOKENS[name];
      if (!t) return "{{" + name + "}}";
      const v = get(CONFIG, t.path);
      return blank(v) ? fill(t.hint) : String(v);
    })
    .replace(/\[([^\]]*TO BE (?:FILLED|IMPLEMENTED)[^\]]*)\]/g, (m, inner) => { if (/FILLED/.test(inner)) tbf++; else tbi++; return "⟦" + inner + "⟧"; })
    .replace(/\n/g, " ");
}

const TITLES = {
  meta: "Page titles and descriptions", ui: "Interface text (buttons, labels, messages)", nav: "Navigation",
  hero: "Home — first screen", empathy: "Home — “if you’re waiting”", withYou: "Home — with you (six moments)", suitability: "Home — is this right for you?",
  why: "Home — why China", waiting: "Home — waiting times", costs: "Home — costs", strengths: "Home — medical strengths",
  hospitals: "Home — hospitals we can help you contact", treatments: "Home — treatments", expect: "Home — what to expect",
  journey: "Home — sample itineraries", steps: "Home — how it works (seven steps)", family: "Home — for your family",
  contingency: "Home — if things go wrong", packages: "Home — our service packages", money: "Home — how we work and when we say no",
  rights: "Home — your rights (summary)", goingHome: "Home — going home", faq: "Home — FAQ", team: "Home — our team",
  contact: "Home — contact and enquiry form", sources: "Home — sources and notes", footer: "Footer (every page)",
  floating: "Quick-contact bar", sample: "Sample budget and sample contract terms (pop-up)",
  sharePage: "Page — share.html (for family and GP)", privacyPage: "Page — privacy.html",
  rightsPage: "Page — rights.html (your rights and our standards)", complaintsPage: "Page — complaints.html"
};
const ORDER = Object.keys(C).filter((k) => !["lang", "dir", "numberLocale", "ui"].includes(k)).concat(C.ui ? ["ui"] : []);

function leaves(node, p, acc) {
  if (typeof node === "string") acc.push([p, node]);
  else if (Array.isArray(node)) node.forEach((v, i) => leaves(v, p + "[" + (v && typeof v === "object" && typeof v.id === "string" ? v.id : i) + "]", acc));
  else if (node && typeof node === "object") for (const k of Object.keys(node)) leaves(node[k], p ? p + "." + k : k, acc);
  return acc;
}
const SKIP = /(^|\.)(id|icon|href|tone|cat|style|kind|key)$/;

// English lines are resolved without counting their markers, so the totals describe this language only
function resolveEnglish(text) {
  const keep = [tbf, tbi];
  inLang = "en-GB";
  const r = resolve(text);
  inLang = LANG;
  [tbf, tbi] = keep;
  return r;
}

const body = [];
for (const key of ORDER) {
  body.push("", "## " + (TITLES[key] || key) + "  `" + key + "`", "");
  const en = EN ? new Map(leaves(EN[key], "", [])) : null;
  for (const [p, text] of leaves(C[key], "", [])) {
    if (SKIP.test(p) || !text.trim()) continue;
    body.push("- `" + (p || key) + "` " + resolve(text));
    if (en) body.push("  <br>EN: " + (en.has(p) ? resolveEnglish(en.get(p)) : "（英文版没有这一项）"));
  }
}

const cited = new Set();
for (const line of body) for (const m of line.matchAll(/\[\^([\w-]+)\]/g)) cited.add(m[1]);
const notes = [...cited].filter((id) => DATA.sources[id]).map((id) => {
  const s = DATA.sources[id];
  return "[^" + id + "]: " + s.text + (s.url ? " " + s.url : "") + (s.status === "confirm" ? " — **source still to be confirmed; the page says the figure is being re-checked**" : "");
});

const head = [
  "# Copy deck — " + LANG,
  "",
  "> Generated by `node tools/export-copy.mjs` on " + new Date().toISOString().slice(0, 10) + ". **Do not edit this file** — edit `website/content/" + LANG + ".js` and export again.",
  "> Internal document: for legal, medical-advertising and translation review. Not for publication.",
  ">",
  "> ⟦TO BE FILLED⟧ = a value still to be supplied (" + "config.js). ⟦TO BE IMPLEMENTED: name⟧ = a service that is not in place yet (config.js → services.name).",
  "> Each line starts with its location in the content file, so review comments can point to it exactly.",
  ...(EN ? ["> Under each line, **EN:** is the English source it was translated from. The English version is the master copy: change it first, then this one."] : []),
  "",
  "**Draft mode:** " + (CONFIG.draftMode ? "on (preview banner shown)" : "off") + " · **Exchange rates as of:** " + get(CONFIG, "exchangeRates.asOf"),
  ""
];

const text = head.join("\n") + "\n**Markers in this deck:** " + tbf + " ⟦TO BE FILLED⟧ · " + tbi + " ⟦TO BE IMPLEMENTED⟧\n" + body.join("\n") +
  "\n\n## Sources\n\n" + notes.join("\n\n") + "\n";
fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, text);
console.log("已导出 " + path.relative(ROOT, OUT) + "（" + body.filter((l) => l.startsWith("- ")).length + " 段文字；" + tbf + " 处 TO BE FILLED，" + tbi + " 处 TO BE IMPLEMENTED）");
