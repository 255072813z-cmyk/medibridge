/*
 * Page renderer and behaviours.
 * Plain JavaScript (ES2017), no libraries, no build step.
 *
 * Reads   window.MB_CONFIG              content/config.js
 *         window.MB_DATA                content/data.js
 *         window.MB_CONTENT[language]   content/<language>.js
 *
 * Privacy: no cookies, no localStorage/sessionStorage, no network requests.
 * The enquiry form only builds text on screen; the visitor sends it themselves.
 */
(function () {
  "use strict";

  var CONFIG = window.MB_CONFIG || {};
  var DATA = window.MB_DATA || {};
  var ALL = window.MB_CONTENT || {};
  var root = document.getElementById("app");
  if (!root) return;

  // ---------------------------------------------------------------------------
  // Language and region
  // ---------------------------------------------------------------------------
  function queryParam(name) {
    var m = new RegExp("[?&]" + name + "=([^&#]*)").exec(window.location.search);
    return m ? decodeURIComponent(m[1].replace(/\+/g, " ")) : "";
  }

  var enabledLangs = (CONFIG.languages || [])
    .filter(function (l) { return l.enabled; })
    .map(function (l) { return l.code; });
  var LANG = queryParam("lang");
  if (enabledLangs.indexOf(LANG) === -1) LANG = "en-GB";
  var C = null;

  function detectRegion() {
    var p = queryParam("region");
    if (p === "uk" || p === "eu" || p === "usd") return p;
    var langs = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ""];
    var first = String(langs[0] || "").toLowerCase();
    if (/^en-us/.test(first)) return "usd";
    if (/^en-(gb|uk)/.test(first)) return "uk";
    if (/^(de|fr|nl|it|es|pt|el|fi|et|lv|lt|sk|sl|hr|mt|ga|lb)(-|$)/.test(first)) return "eu";
    if (/-(de|fr|at|nl|be|it|es|pt|ie|fi|lu|gr|sk|si|ee|lv|lt|mt|cy|hr)$/.test(first)) return "eu";
    return "uk";
  }

  var state = {
    region: detectRegion(),
    regionChosen: !!queryParam("region"), // kept when the visitor switches language
    page: document.body.getAttribute("data-page") || "home"
  };
  var PAGE_FILES = { home: "index.html", share: "share.html", privacy: "privacy.html", rights: "rights.html", complaints: "complaints.html" };
  var fn = { order: [], num: {} }; // footnote numbering, in document order

  // ---------------------------------------------------------------------------
  // Small helpers
  // ---------------------------------------------------------------------------
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function blank(v) { return v == null || String(v).trim() === ""; }
  // A config text may be given once per language: { "en-GB": "one month", "zh-CN": "一个月" }.
  // The page shows the text for its own language, or the English one while that is still empty
  // (node tools/check-content.mjs lists the missing ones).
  function isLangMap(v) {
    if (!v || typeof v !== "object" || Array.isArray(v)) return false;
    var keys = Object.keys(v);
    return keys.length > 0 && keys.every(function (k) { return /^[a-z]{2}(-[A-Z]{2})?$/.test(k); });
  }
  function cfg(path) {
    var v = path.split(".").reduce(function (o, k) { return o == null ? undefined : o[k]; }, CONFIG);
    if (isLangMap(v)) return blank(v[LANG]) ? v["en-GB"] : v[LANG];
    return v;
  }
  function each(list, fnc) { Array.prototype.forEach.call(list, fnc); }
  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return (ctx || document).querySelectorAll(sel); }
  function closest(el, sel) {
    while (el && el.nodeType === 1) {
      if (el.matches ? el.matches(sel) : el.msMatchesSelector(sel)) return el;
      el = el.parentNode;
    }
    return null;
  }
  var LB = "\uE000", RB = "\uE001"; // temporary bracket stand-ins while formatting

  // ---------------------------------------------------------------------------
  // Icons (inline SVG, decorative)
  // ---------------------------------------------------------------------------
  var ICONS = {
    alert: '<path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><path d="M12 9v4M12 17h.01"/>',
    clipboard: '<path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1"/><path d="M9 12h6M9 16h4"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    tag: '<path d="M20.59 13.41 13.42 20.58a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><path d="M7 7h.01"/>',
    compass: '<circle cx="12" cy="12" r="10"/><path d="m16.24 7.76-2.12 6.36-6.36 2.12 2.12-6.36 6.36-2.12z"/>',
    users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    user: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    flask: '<path d="M9 3h6M10 3v6L4.5 18.5A2 2 0 0 0 6.2 21.5h11.6a2 2 0 0 0 1.7-3L14 9V3"/><path d="M7.5 15h9"/>',
    leaf: '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>',
    cpu: '<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/>',
    plane: '<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>',
    smile: '<circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01"/>',
    activity: '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
    eye: '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>',
    target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
    heart: '<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>',
    building: '<path d="M4 21V5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v16M2 21h20M12 7v4M10 9h4M9 21v-4h6v4"/>',
    chat: '<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    send: '<path d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7z"/>',
    home: '<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>',
    video: '<path d="m23 7-7 5 7 5V7z"/><rect x="1" y="5" width="15" height="14" rx="2"/>',
    phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
    arrow: '<path d="M5 12h14M12 5l7 7-7 7"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8"/>',
    printer: '<path d="M6 9V2h12v7"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>',
    share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.59 13.51 6.83 3.98M15.41 6.51l-6.82 3.98"/>',
    copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    mail: '<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><path d="m22 6-10 7L2 6"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
    pin: '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
    camera: '<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/>',
    lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    chevron: '<path d="m6 9 6 6 6-6"/>',
    globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
    back: '<path d="M19 12H5M12 19l-7-7 7-7"/>'
  };
  function icon(name, cls) {
    var p = ICONS[name];
    if (!p) return "";
    return '<svg class="icon icon--' + name + (cls ? " " + cls : "") + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + p + "</svg>";
  }

  // Decorative line drawing behind the hero: a globe and a route from Europe to China.
  // Presentation attributes only (the CSP blocks inline styles). Hidden from assistive tech.
  var HERO_ART = (function () {
    var g = '<svg class="hero__art" viewBox="0 0 800 800" aria-hidden="true" focusable="false" fill="none">' +
      '<g stroke="#e3c98f" stroke-width="1" opacity=".16">' +
      '<circle cx="400" cy="400" r="380"/>';
    [-60, -30, 0, 30, 60].forEach(function (lat) {
      var r = Math.PI * lat / 180, y = 400 - 380 * Math.sin(r), w = 380 * Math.cos(r);
      g += '<ellipse cx="400" cy="' + y.toFixed(1) + '" rx="' + w.toFixed(1) + '" ry="' + (w * 0.16).toFixed(1) + '"/>';
    });
    [20, 50, 75].forEach(function (lon) {
      g += '<ellipse cx="400" cy="400" rx="' + (380 * Math.sin(Math.PI * lon / 180)).toFixed(1) + '" ry="380"/>';
    });
    return g + "</g>" +
      '<path d="M178 498C268 300 470 214 626 318" stroke="#e3c98f" stroke-width="1.6" stroke-dasharray="2 9" stroke-linecap="round" opacity=".75"/>' +
      '<circle cx="178" cy="498" r="5" fill="#e3c98f"/>' +
      '<circle cx="626" cy="318" r="6" fill="#e3c98f"/>' +
      '<circle cx="626" cy="318" r="17" stroke="#e3c98f" stroke-width="1" opacity=".5"/>' +
      '<circle cx="626" cy="318" r="32" stroke="#e3c98f" stroke-width="1" opacity=".22"/>' +
      "</svg>";
  })();
  var BRAND_MARK =
    '<svg class="brand__mark" viewBox="0 0 32 32" aria-hidden="true" focusable="false">' +
    '<rect width="32" height="32" rx="9" fill="#0f4a45"/>' +
    '<path d="M6 21c3.2-6.2 6.8-9.2 10-9.2s6.8 3 10 9.2" fill="none" stroke="#e2b864" stroke-width="2.4" stroke-linecap="round"/>' +
    '<path d="M5.5 21.5h21M11 21.5v-4.4M16 21.5v-6.4M21 21.5v-4.4" fill="none" stroke="#f7f2e8" stroke-width="2" stroke-linecap="round"/></svg>';

  // ---------------------------------------------------------------------------
  // Tokens: {{name}} values from config. Empty values show [TO BE FILLED].
  // ---------------------------------------------------------------------------
  var TOKENS = {
    brand: { path: "brandName", hint: "brand name" },
    tagline: { path: "brandTagline", hint: "tagline" },
    wechat: { path: "contact.wechatId", hint: "WeChat ID" },
    responseTime: { path: "operations.responseTime", hint: "response time" },
    officeHours: { path: "operations.officeHours", hint: "office hours" },
    inChinaHours: { path: "operations.inChinaContactHours", hint: "contact hours in China" },
    emergencyArrangement: { path: "operations.emergencyArrangement", hint: "how the emergency contact works" },
    familyUpdates: { path: "operations.familyUpdateFrequency", hint: "how often" },
    companyName: { path: "company.legalName", hint: "company name" },
    countryOfRegistration: { path: "company.countryOfRegistration", hint: "country" },
    registrationNumber: { path: "company.registrationNumber", hint: "number" },
    registeredAddress: { path: "company.registeredAddress", hint: "registered address" },
    liabilityInsurance: { path: "company.liabilityInsurance", hint: "insurer and cover" },
    complaintsContact: { path: "company.complaintsContact", hint: "complaints contact" },
    dataProtectionContact: { path: "company.dataProtectionContact", hint: "data protection contact" },
    trackRecord: { path: "company.trackRecord", hint: "patients helped, from which countries, counted on which date" },
    sourcesReviewed: { path: "sourcesLastReviewed", hint: "date" },
    siteUrl: { path: "siteUrl", hint: "website address" },
    ratesAsOf: { path: "exchangeRates.asOf", hint: "date" },
    usdPerGbp: { path: "exchangeRates.usdPerGbp", hint: "rate" },
    usdPerEur: { path: "exchangeRates.usdPerEur", hint: "rate" },
    cnyPerUsd: { path: "exchangeRates.cnyPerUsd", hint: "rate" },
    tripIssueResponse: { path: "serviceLevels.tripIssueResponse", hint: "response time during your trip" },
    complaintAcknowledge: { path: "serviceLevels.complaintAcknowledge", hint: "time to acknowledge" },
    complaintResponse: { path: "serviceLevels.complaintResponse", hint: "time for a full answer" },
    staffChangeTime: { path: "serviceLevels.staffChange", hint: "time to change staff" },
    budgetUpdate: { path: "serviceLevels.budgetUpdate", hint: "time to revise the budget" },
    documentsTurnaround: { path: "serviceLevels.documentsTurnaround", hint: "time to translate documents" },
    postReturnCheckins: { path: "serviceLevels.postReturnCheckins", hint: "when we call" },
    dataRequests: { path: "serviceLevels.dataRequests", hint: "response time" },
    complaintsLead: { path: "people.complaintsLead", hint: "complaints lead" },
    complaintsEscalation: { path: "people.complaintsEscalation", hint: "who reviews it" },
    externalComplaintsBody: { path: "people.externalComplaintsBody", hint: "independent complaints body" },
    policyVersion: { path: "legal.policyVersion", hint: "version" },
    policyEffectiveDate: { path: "legal.policyEffectiveDate", hint: "date it takes effect" }
  };

  // {{ready:key}} or {{ready:key:text}} — a promise that depends on a service being in place.
  // Not ready: a visible [TO BE IMPLEMENTED] marker. Ready: nothing, or the optional text.
  function readyValue(arg, mode) {
    var parts = String(arg || "").split(":");
    var key = parts[0], readyText = parts.slice(1).join(":");
    var svc = (CONFIG.services || {})[key];
    if (svc && svc.ready === true) return mode === "text" ? readyText : esc(readyText);
    if (!svc && window.console) console.warn("Unknown service in {{ready:" + key + "}}");
    if (mode === "text") return "[" + C.ui.tbi + "]";
    return '<span class="tbi" title="' + esc(C.ui.tbiTitle) + '">' + LB + esc(C.ui.tbi) + RB + "</span>";
  }

  function waNumber() { return String(cfg("contact.whatsappNumber") || "").replace(/\D/g, ""); }
  function waLink(text) {
    var n = waNumber();
    if (!n) return "";
    return "https://wa.me/" + n + (text ? "?text=" + encodeURIComponent(text) : "");
  }
  function emailAddr() {
    var e = String(cfg("contact.email") || "").trim();
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e) ? e : "";
  }
  function mailLink(subject, body) {
    var e = emailAddr();
    if (!e) return "";
    return "mailto:" + e + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
  }

  function tbfHTML(hintEscaped) {
    return '<span class="tbf">' + LB + esc(C.ui.tbf) + (hintEscaped ? ": " + hintEscaped : "") + RB + "</span>";
  }

  // value of a token as HTML (mode "html") or plain text (mode "text")
  function tokenValue(name, arg, ctx, mode) {
    var html = mode !== "text";
    if (name === "money") return html ? moneyHTML(arg) : moneyText(arg);
    if (ctx && Object.prototype.hasOwnProperty.call(ctx, name)) return html ? esc(ctx[name]) : String(ctx[name]);
    if (name === "year") return String(new Date().getFullYear());
    if (name === "whatsapp") {
      var shown = cfg("contact.whatsappDisplay") || (waNumber() ? "+" + waNumber() : "");
      if (blank(shown)) return html ? tbfHTML("WhatsApp number") : "[" + C.ui.tbf + "]";
      if (!html) return shown;
      var link = waLink("");
      return link ? '<a href="' + esc(link) + '" target="_blank" rel="noopener noreferrer">' + esc(shown) + "</a>" : esc(shown);
    }
    if (name === "email") {
      var e = emailAddr();
      if (!e) return html ? tbfHTML("email address") : "[" + C.ui.tbf + "]";
      return html ? '<a href="mailto:' + esc(e) + '">' + esc(e) + "</a>" : e;
    }
    if (name === "ready") return readyValue(arg, mode);
    if (name === "refundPolicyLink" || name === "termsLink") {
      var refund = name === "refundPolicyLink";
      var label = refund ? C.ui.refundPolicy : C.ui.terms;
      var u = cfg("legal." + (refund ? "refundPolicyUrl" : "termsUrl"));
      if (blank(u)) return html ? tbfHTML(esc(label)) : "[" + C.ui.tbf + "]";
      return html ? '<a href="' + esc(u) + '">' + esc(label) + "</a>" : label + ": " + u;
    }
    var t = TOKENS[name];
    if (!t) return html ? esc("{{" + name + "}}") : "{{" + name + "}}";
    var v = cfg(t.path);
    if (blank(v)) return html ? tbfHTML(esc(t.hint || "")) : "[" + C.ui.tbf + "]";
    return html ? esc(v) : String(v);
  }

  // ---------------------------------------------------------------------------
  // Text formatting: **bold**, [label](href), [^source], {{token}}, [TO BE FILLED]
  // ---------------------------------------------------------------------------
  function linkHTML(labelHtml, href) {
    var raw = String(href).replace(/&amp;/g, "&");
    if (!/^(#[\w-]*|[\w.-]+\.html(#[\w-]*)?|https?:\/\/\S+|mailto:\S+)$/i.test(raw)) return labelHtml;
    // the sample documents only exist on the home page
    if (state.page !== "home" && (raw === "#sample" || raw === "#sample-contract")) raw = "index.html" + raw;
    if (raw === "#sample" || raw === "#sample-contract") {
      return '<a href="' + esc(raw) + '" data-open-sample="' + (raw === "#sample-contract" ? "contract" : "estimate") + '">' + labelHtml + "</a>";
    }
    if (/^https?:/i.test(raw)) {
      return '<a href="' + esc(raw) + '" target="_blank" rel="noopener noreferrer">' + labelHtml +
        '<span class="sr-only"> ' + esc(C.ui.opensInNewTab) + "</span></a>";
    }
    return '<a href="' + esc(raw) + '">' + labelHtml + "</a>";
  }

  function footnoteHTML(id) {
    var src = (DATA.sources || {})[id];
    if (!src) return "";
    if (!fn.num[id]) { fn.order.push(id); fn.num[id] = fn.order.length; }
    var n = fn.num[id];
    return '<sup class="fn"><a href="#src-' + esc(id) + '" aria-label="' + esc(C.ui.sourceNote + " " + n) + '">' + n + "</a></sup>";
  }

  function fmt(s, ctx) {
    if (s == null) return "";
    var h = esc(s);
    // placeholders: any [... TO BE FILLED ...] or [... TO BE IMPLEMENTED ...]
    h = h.replace(/\[([^\[\]]*TO BE (FILLED|IMPLEMENTED)[^\[\]]*)\]/g, function (m, inner, kind) {
      return '<span class="' + (kind === "FILLED" ? "tbf" : "tbi") + '">' + LB + inner + RB + "</span>";
    });
    // source notes
    h = h.replace(/\[\^([a-z0-9-]+)\]/gi, function (m, id) { return footnoteHTML(id); });
    // links
    h = h.replace(/\[([^\[\]]+)\]\(([^()\s]+)\)/g, function (m, label, href) { return linkHTML(label, href); });
    // other bracketed notes in sample documents, e.g. [removed]
    h = h.replace(/\[([^\[\]]+)\]/g, function (m, inner) { return '<span class="ph">' + LB + inner + RB + "</span>"; });
    // bold
    h = h.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    // tokens
    h = h.replace(/\{\{([a-zA-Z]+)(?::([^}]*))?\}\}/g, function (m, name, arg) { return tokenValue(name, arg, ctx, "html"); });
    return h.split(LB).join("[").split(RB).join("]");
  }

  function plain(s, ctx) {
    if (s == null) return "";
    return String(s)
      .replace(/\[\^[a-z0-9-]+\]/gi, "")
      .replace(/\[([^\[\]]+)\]\(([^()\s]+)\)/g, "$1")
      .replace(/\*\*([^*]+)\*\*/g, "$1")
      .replace(/\{\{([a-zA-Z]+)(?::([^}]*))?\}\}/g, function (m, name, arg) { return tokenValue(name, arg, ctx, "text"); });
  }

  // ---------------------------------------------------------------------------
  // Money: show the published figure and convert it to the visitor's currency
  // ---------------------------------------------------------------------------
  var SYM = { GBP: "£", EUR: "€", USD: "US$", CNY: "¥" };
  function rates() { return CONFIG.exchangeRates || {}; }
  function ratesOK() { var r = rates(); return r.usdPerGbp > 0 && r.usdPerEur > 0 && r.cnyPerUsd > 0; }
  function toUSD(v, cur) {
    var r = rates();
    if (cur === "GBP") return v * r.usdPerGbp;
    if (cur === "EUR") return v * r.usdPerEur;
    if (cur === "CNY") return v / r.cnyPerUsd;
    return v;
  }
  function fromUSD(v, cur) {
    var r = rates();
    if (cur === "GBP") return v / r.usdPerGbp;
    if (cur === "EUR") return v / r.usdPerEur;
    if (cur === "CNY") return v * r.cnyPerUsd;
    return v;
  }
  function roundNice(v) {
    var a = Math.abs(v);
    var step = a < 100 ? 5 : a < 1000 ? 10 : a < 10000 ? 50 : a < 100000 ? 100 : 1000;
    return Math.round(v / step) * step;
  }
  var numberFormat = null;
  function num(v) {
    if (!numberFormat) {
      try { numberFormat = new Intl.NumberFormat(C.numberLocale || LANG, { maximumFractionDigits: 0 }); }
      catch (e) { numberFormat = { format: function (x) { return String(Math.round(x)); } }; }
    }
    return numberFormat.format(v);
  }
  function displayCur() { return (DATA.regionCurrency || {})[state.region] || "GBP"; }
  function amountText(amount, cur) {
    return SYM[cur] + num(amount[0]) + (amount.length > 1 ? "–" + num(amount[1]) : "");
  }
  function originalText(amount, cur, q) {
    var s = amountText(amount, cur) + (q === "over" ? "+" : "");
    return q === "about" ? C.ui.about + " " + s : s;
  }
  function convertedText(amount, cur, q) {
    var to = displayCur();
    var vals = amount.map(function (v) { return roundNice(fromUSD(toUSD(v, cur), to)); });
    return "≈ " + amountText(vals, to) + (q === "over" ? "+" : "");
  }
  function needsConversion(cur) { return cur !== displayCur() && ratesOK(); }

  function parseMoney(arg) {
    var parts = String(arg || "").split(":");
    var amount = parts[0].split("-").map(Number);
    var cur = (parts[1] || "USD").toUpperCase();
    var q = parts[2] || "";
    if (!SYM[cur] || amount.some(function (n) { return isNaN(n); })) return null;
    return { amount: amount, cur: cur, q: q };
  }
  function moneyInner(arg) {
    var m = parseMoney(arg);
    if (!m) return esc(arg);
    var h = esc(amountText(m.amount, m.cur) + (m.q === "over" ? "+" : ""));
    if (needsConversion(m.cur)) h += ' <span class="money__conv">(' + esc(convertedText(m.amount, m.cur, m.q)) + ")</span>";
    return h;
  }
  function moneyHTML(arg) { return '<span class="money" data-money="' + esc(arg) + '">' + moneyInner(arg) + "</span>"; }
  function moneyText(arg) {
    var m = parseMoney(arg);
    if (!m) return String(arg);
    return amountText(m.amount, m.cur) + (needsConversion(m.cur) ? " (" + convertedText(m.amount, m.cur, m.q) + ")" : "");
  }

  function priceItem(id) {
    var list = DATA.prices || [];
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }
  function europeOrdered(item) {
    var order = (DATA.regionOrder || {})[state.region] || [];
    return item.europe.slice().sort(function (a, b) { return order.indexOf(a.where) - order.indexOf(b.where); });
  }
  function priceEntryHTML(e, labelText, whereText) {
    var conv = needsConversion(e.cur);
    var h = '<div class="price">';
    if (whereText) h += '<span class="price__where">' + esc(whereText) + "</span>";
    if (labelText) h += '<span class="price__label">' + esc(labelText) + "</span>";
    h += '<span class="price__main">' + esc(conv ? convertedText(e.amount, e.cur, e.q) : originalText(e.amount, e.cur, e.q)) + "</span>";
    if (conv) h += '<span class="price__orig">' + esc(C.ui.published) + " " + esc(originalText(e.amount, e.cur, e.q)) + "</span>";
    return h + "</div>";
  }

  // ---------------------------------------------------------------------------
  // Building blocks
  // ---------------------------------------------------------------------------
  function list(items, cls, itemIcon) {
    return '<ul class="' + (cls || "list") + '">' + items.map(function (x) {
      return "<li>" + (itemIcon ? icon(itemIcon, "li-icon") : "") + "<span>" + fmt(x) + "</span></li>";
    }).join("") + "</ul>";
  }
  function paras(arr, cls) {
    return (arr || []).map(function (p) { return '<p' + (cls ? ' class="' + cls + '"' : "") + ">" + fmt(p) + "</p>"; }).join("");
  }
  function sectionHead(id, eyebrow, title, intro) {
    return '<div class="section__head' + (intro ? "" : " section__head--solo") + '"><div class="section__head-main">' +
      (eyebrow ? '<p class="eyebrow">' + fmt(eyebrow) + "</p>" : "") +
      '<h2 id="' + id + '-title" class="section__title">' + fmt(title) + "</h2></div>" +
      (intro ? '<p class="section__intro">' + fmt(intro) + "</p>" : "") + "</div>";
  }
  function sectionOpen(id, cls, eyebrow, title, intro) {
    return '<section id="' + id + '" class="section ' + (cls || "") + '" aria-labelledby="' + id + '-title"><div class="container">' +
      sectionHead(id, eyebrow, title, intro);
  }
  var sectionClose = "</div></section>";
  // Real photos (config.js heroPhoto and sectionPhotos; README, section 8): decorative (empty alt), never behind text,
  // always labelled "Illustrative photo" / "示意图". The box is set in CSS; width and height only reserve the space.
  function photoPicture(key, sizes, first) {
    var src = cfg(key + ".src"), webp = cfg(key + ".webp");
    return "<picture>" + (blank(webp) ? "" : '<source type="image/webp" srcset="' + esc(webp) + '" sizes="' + sizes + '">') +
      '<img src="' + esc(src) + '" alt="" width="1600" height="1000" decoding="async"' + (first ? ' fetchpriority="high"' : ' loading="lazy"') + "></picture>";
  }
  function anyPhoto() {
    var sp = CONFIG.sectionPhotos || {};
    return !blank(cfg("heroPhoto.src")) || Object.keys(sp).some(function (k) { return !blank(cfg("sectionPhotos." + k + ".src")); });
  }
  // A section that opens with its heading on teal beside a photo (config.js sectionPhotos). On wide screens the photo
  // fills the rest of the band to the edge of the window and fades into the teal; on phones it is a band above the
  // heading. Without a photo, the section gets its usual plain heading.
  function sectionOpenPhoto(id, cls, eyebrow, title, intro, key) {
    var k = "sectionPhotos." + key;
    if (blank(cfg(k + ".src"))) return sectionOpen(id, cls, eyebrow, title, intro);
    return '<section id="' + id + '" class="section section--photo ' + (cls || "") + '" aria-labelledby="' + id + '-title">' +
      '<div class="sphoto"><div class="sphoto__media" aria-hidden="true">' + photoPicture(k, "(min-width: 980px) 62vw, 100vw") +
      '<p class="photo-label">' + esc(C.ui.photoLabel) + "</p></div>" +
      '<div class="container sphoto__inner"><div class="sphoto__panel">' + sectionHead(id, eyebrow, title, intro) + "</div></div></div>" +
      '<div class="container">';
  }
  // A section whose heading sits beside a framed photo (config.js sectionPhotos), on the section's own light background.
  // Wide screens: the heading on one side and the photo on the other (flip puts the photo on the left); phones and
  // tablets: the photo above the heading. Without a photo, the section gets its usual plain heading.
  function sectionOpenSide(id, cls, eyebrow, title, intro, key, flip) {
    var k = "sectionPhotos." + key;
    if (blank(cfg(k + ".src"))) return sectionOpen(id, cls, eyebrow, title, intro);
    return '<section id="' + id + '" class="section section--side ' + (cls || "") + '" aria-labelledby="' + id + '-title"><div class="container">' +
      '<div class="sidehead' + (flip ? " sidehead--flip" : "") + '">' + sectionHead(id, eyebrow, title, intro) +
      '<div class="sidehead__media" aria-hidden="true">' + photoPicture(k, "(min-width: 1240px) 544px, (min-width: 1024px) 45vw, calc(100vw - 32px)") +
      '<p class="photo-label">' + esc(C.ui.photoLabel) + "</p></div></div>";
  }
  // Two columns on wide screens: the heading stays in view on the left while the content scrolls on the right.
  function sectionOpenSplit(id, cls, eyebrow, title, intro, aside) {
    return '<section id="' + id + '" class="section section--split ' + (cls || "") + '" aria-labelledby="' + id + '-title">' +
      '<div class="container split"><div class="split__aside">' + sectionHead(id, eyebrow, title, intro) + (aside || "") + "</div>" +
      '<div class="split__body">';
  }
  var sectionCloseSplit = "</div></div></section>";
  function indicative() {
    return '<p class="indicative">' + icon("info") + "<span>" + esc(C.ui.indicative) + "</span></p>";
  }
  function meetHref() {
    var u = cfg("contact.videoCallBookingUrl");
    return !blank(u) && /^https?:\/\//i.test(u) ? u : "";
  }
  function meetLink(cls, inner) {
    var u = meetHref();
    if (u) return '<a class="' + cls + '" href="' + esc(u) + '" target="_blank" rel="noopener noreferrer">' + inner + '<span class="sr-only"> ' + esc(C.ui.opensInNewTab) + "</span></a>";
    return '<a class="' + cls + '" href="#contact" data-action="meet">' + inner + "</a>";
  }

  // ---------------------------------------------------------------------------
  // Shared page chrome
  // ---------------------------------------------------------------------------
  function renderDraftBanner() {
    if (!CONFIG.draftMode) return "";
    return '<section class="draft-banner" aria-label="' + esc(C.ui.draftLabel) + '"><div class="container">' + fmt(C.ui.draftBanner) + "</div></section>";
  }

  // ---- language versions ----
  function siteLanguages() {
    return (CONFIG.languages || []).filter(function (l) { return l.enabled && l.code && l.label; });
  }
  // The same page in another language. English is the default, so its address carries no ?lang.
  function langHref(code, hash) {
    var q = [];
    if (code !== "en-GB") q.push("lang=" + encodeURIComponent(code));
    if (state.regionChosen) q.push("region=" + encodeURIComponent(state.region));
    return (PAGE_FILES[state.page] || "index.html") + (q.length ? "?" + q.join("&") : "") + (hash ? "#" + hash : "");
  }
  // Every language by its own name; the current one is marked, the others are links.
  function langItems() {
    return siteLanguages().map(function (l) {
      var code = esc(l.code);
      if (l.code === LANG) return '<li class="lang-switch__item--current"><span class="lang-switch__current" aria-current="true" lang="' + code + '">' + esc(l.label) + "</span></li>";
      return '<li><a href="' + esc(langHref(l.code)) + '" hreflang="' + code + '" lang="' + code + '" data-lang-link="' + code + '">' + esc(l.label) + "</a></li>";
    }).join("");
  }

  // Slim bar above the header on every page: language versions, and on the home page the price region.
  function renderTopBar(withRegion) {
    var langs = siteLanguages().length > 1
      ? '<nav class="lang-switch" aria-label="' + esc(C.ui.language) + '">' + icon("globe", "lang-switch__icon") + "<ul>" + langItems() + "</ul></nav>"
      : "";
    var region = "";
    if (withRegion) {
      var opts = ["uk", "eu", "usd"].map(function (r) {
        return '<label class="seg__opt"><input type="radio" name="region" value="' + r + '"' +
          (state.region === r ? " checked" : "") + "><span>" + esc(C.ui.regions[r]) + "</span></label>";
      }).join("");
      region = '<section class="region-bar" aria-label="' + esc(C.ui.regionLabel) + '">' +
        '<div class="seg" role="radiogroup" aria-labelledby="region-label"><span class="seg__label" id="region-label">' +
        esc(C.ui.regionLabel) + "</span>" + opts + "</div></section>";
    }
    if (!langs && !region) return "";
    return '<div class="top-bar' + (region ? " top-bar--region" : "") + '"><div class="container top-bar__inner">' + region + langs + "</div></div>";
  }

  function brandHTML(href) {
    return '<a class="brand" href="' + href + '">' + BRAND_MARK +
      '<span class="brand__text"><span class="brand__name">' + fmt("{{brand}}") + "</span>" +
      '<span class="brand__tag">' + fmt("{{tagline}}") + "</span></span></a>";
  }

  // The header carries no "free assessment" button: the page first shows the whole service, and the assessment
  // form comes at the end (the menu's last link, "Contact", still goes straight there).
  function renderHeader() {
    var nav = C.nav;
    var links = nav.items.map(function (it) {
      return '<li><a href="' + esc(it.href) + '">' + fmt(it.label) + "</a></li>";
    }).join("");
    return '<header class="site-header" id="top"><div class="container site-header__inner">' +
      brandHTML("#top") +
      '<nav class="site-nav" id="site-nav" aria-label="' + esc(nav.label) + '"><ul>' + links +
      // phones and tablets: the language versions are in the menu too, so they can be reached from anywhere on the page
      (siteLanguages().length > 1 ? '<li class="site-nav__lang">' + icon("globe") + '<span class="site-nav__lang-label">' + esc(C.ui.language) +
        '</span><ul class="site-nav__lang-list">' + langItems() + "</ul></li>" : "") +
      "</ul></nav>" +
      '<button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav">' + icon("menu") +
      '<span class="nav-toggle__label">' + esc(C.ui.menu) + "</span></button>" +
      "</div></header>";
  }

  function renderSubHeader() {
    return '<header class="site-header site-header--sub"><div class="container site-header__inner">' +
      brandHTML("index.html") +
      '<a class="btn btn--ghost btn--sm no-print back-home" href="index.html">' + icon("back") +
      '<span class="back-home__long">' + esc(C.ui.backHome) + '</span><span class="back-home__short">' +
      esc(C.ui.backHomeShort || C.ui.backHome) + "</span></a>" +
      "</div></header>";
  }

  function renderFooter() {
    var F = C.footer;
    var sub = state.page !== "home";
    var cols = F.columns.map(function (col) {
      var links = col.links.map(function (l) {
        if (l.config) {
          var u = cfg("legal." + l.config);
          if (blank(u)) return "<li>" + esc(l.label) + " " + tbfHTML("") .split(LB).join("[").split(RB).join("]") + "</li>";
          return '<li><a href="' + esc(u) + '">' + esc(l.label) + "</a></li>";
        }
        var href = l.href;
        if (href === "#sample" && !sub) return '<li><a href="#sample" data-open-sample="estimate">' + esc(l.label) + "</a></li>";
        if (sub && href.charAt(0) === "#") href = "index.html" + href;
        return '<li><a href="' + esc(href) + '">' + esc(l.label) + "</a></li>";
      }).join("");
      return '<div class="footer__col"><h2 class="footer__title">' + esc(col.title) + "</h2><ul>" + links + "</ul></div>";
    }).join("");
    return '<footer class="site-footer"><div class="container">' +
      '<div class="footer__top"><div class="footer__brand">' + brandHTML(sub ? "index.html" : "#top") +
      '<p class="footer__verify">' + fmt(C.hero.verify) + "</p>" +
      (siteLanguages().length > 1 ? '<div class="footer__lang">' + icon("globe") + '<span class="footer__lang-label">' + esc(C.ui.language) +
        '</span><ul class="footer__lang-list">' + langItems() + "</ul></div>" : "") +
      "</div>" + cols + "</div>" +
      '<div class="footer__legal">' + paras(F.disclaimer) +
      '<p class="footer__notrack">' + icon("lock") + "<span>" + fmt(F.noTracking) + "</span></p>" +
      '<p class="footer__company">' + fmt(F.company) + "</p>" +
      (anyPhoto() && !blank(F.photoCredit) ? '<p class="footer__credit">' + fmt(F.photoCredit) + "</p>" : "") +
      '<p class="footer__copy">' + fmt(F.copyright) + "</p></div>" +
      "</div></footer>";
  }

  function renderDock() {
    var wa = waLink("");
    var waBtn = wa
      ? '<a class="dock__btn dock__btn--wa" href="' + esc(wa) + '" target="_blank" rel="noopener noreferrer">' + icon("chat") + "<span>" + esc(C.floating.whatsapp) + "</span></a>"
      : '<a class="dock__btn dock__btn--wa" href="#contact">' + icon("chat") + "<span>" + esc(C.floating.fallback) + "</span></a>";
    return '<nav class="dock no-print" data-dock aria-label="' + esc(C.ui.dockLabel) + '"><a class="dock__btn dock__btn--primary" href="#contact">' +
      esc(C.nav.cta.label) + "</a>" + waBtn + "</nav>";
  }

  // ---------------------------------------------------------------------------
  // Home page sections
  // ---------------------------------------------------------------------------
  // Hero photo (config.js heroPhoto): a real photo that fills the right of the first screen to the edge of the window
  // and fades into the teal, so the text stays on solid teal; on phones, a band above the headline. Decorative (empty
  // alt) and labelled. Without a photo, a frame beside the headline holds our own line drawing of a laboratory bench:
  // instruments only, no people, and plainly a drawing, so it carries no label (README, section 8).
  function renderHeroPhoto() {
    if (blank(cfg("heroPhoto.src"))) {
      return '<div class="hero__visual hero__visual--art" aria-hidden="true"><picture>' +
        '<img src="assets/img/hero/hero-scene.svg" alt="" width="1200" height="900" decoding="async" fetchpriority="high"></picture></div>';
    }
    return '<div class="hero__visual hero__visual--bg" aria-hidden="true">' + photoPicture("heroPhoto", "(min-width: 980px) 62vw, 100vw", true) +
      '<p class="photo-label">' + fmt(C.hero.photoLabel) + "</p></div>";
  }

  function renderHero() {
    var h = C.hero;
    var photo = renderHeroPhoto();
    return '<section class="hero' + (photo ? " hero--photo" : "") + (blank(cfg("heroPhoto.src")) ? "" : " hero--bg") + '" aria-labelledby="hero-title">' + HERO_ART +
      '<div class="container hero__grid">' +
      '<div class="hero__main">' +
      '<p class="eyebrow">' + fmt(h.eyebrow) + "</p>" +
      '<h1 id="hero-title" class="hero__title">' + fmt(h.title) + "</h1>" +
      '<p class="hero__lead">' + fmt(h.lead) + "</p>" +
      '<div class="hero__actions">' +
      '<a class="btn btn--primary btn--lg" href="' + esc(h.primary.href) + '">' + fmt(h.primary.label) + icon("arrow") + "</a>" +
      "</div>" +
      "</div>" +
      photo +
      '<div class="hero__panel">' +
      '<p class="hero__panel-title" id="hero-panel-title">' + fmt(h.panelTitle) + "</p>" +
      list(h.panelItems, "checklist", "check") +
      '<p class="hero__verify">' + fmt(h.verify) + "</p>" +
      "</div>" +
      '<div class="hero__foot">' +
      '<p class="hero__trust">' + fmt(h.trust) + "</p>" +
      '<p class="hero__note">' + icon("info") + "<span>" + fmt(h.notHospital) + "</span></p>" +
      "</div>" +
      "</div>" +
      "</section>";
  }

  function renderEmpathy() {
    var e = C.empathy;
    return '<section id="if-youre-waiting" class="section section--white empathy deco deco--ginkgo" aria-labelledby="empathy-title"><div class="container">' +
      '<div class="empathy__text"><h2 id="empathy-title" class="section__title">' + fmt(e.title) + "</h2>" +
      paras(e.paragraphs, "empathy__p") + "</div>" +
      "</div></section>";
  }

  // Links that end a section ("what we actually do →"), each with an arrow that stays with its last word.
  function moreLinks(items) {
    if (!items || !items.length) return "";
    return '<p class="more-links">' + items.map(function (m) {
      return '<a class="arrow-link" href="' + esc(m.href) + '">' + keepArrow(m.label) + "</a>";
    }).join("") + "</p>";
  }

  // A comparison: a table on wide screens, labelled blocks on phones. Each row has a heading (the first key); each
  // cell carries its column name, visible on phones and kept for screen readers on wide screens, where the column
  // names are shown once above the rows instead.
  function matrix(cls, head, keys, rows, level) {
    var h = "h" + (level || 3);
    return '<div class="matrix ' + cls + '"><div class="matrix__head" aria-hidden="true">' +
      keys.map(function (k) { return '<p class="matrix__col matrix__col--' + k + '">' + fmt(head[k]) + "</p>"; }).join("") + "</div>" +
      '<ul class="matrix__rows">' + rows.map(function (r) {
        return '<li class="matrix__row"><' + h + ' class="matrix__topic">' + fmt(r[keys[0]]) + "</" + h + ">" +
          keys.slice(1).map(function (k) {
            return '<div class="matrix__cell matrix__cell--' + k + '"><p class="matrix__label">' + fmt(head[k]) + "</p><p>" + fmt(r[k]) + "</p></div>";
          }).join("") + "</li>";
      }).join("") + "</ul></div>";
  }

  // Stage 1 — "Who we are, and why we do this": what we are (and are not), the problems we exist to solve, our purpose
  // in one sentence, and the five principles we work by.
  function renderAbout() {
    var A = C.about;
    if (!A) return "";
    var problems = '<h3 class="subhead about__sub">' + fmt(A.problemsTitle) + "</h3>" + '<p class="about__lead">' + fmt(A.problemsIntro) + "</p>" +
      '<ul class="problems">' + A.problems.map(function (p) {
        return '<li class="problem">' + icon(p.icon, "problem__icon") + '<h4 class="problem__title">' + fmt(p.title) + "</h4><p>" + fmt(p.text) + "</p></li>";
      }).join("") + "</ul>" + '<p class="about__closing">' + fmt(A.problemsClosing) + "</p>";
    var mission = '<div class="mission"><h3 class="mission__label">' + fmt(A.missionTitle) + '</h3><p class="mission__text">' + fmt(A.mission) + "</p></div>";
    var values = '<h3 class="subhead about__sub">' + fmt(A.valuesTitle) + '</h3><dl class="values">' + A.values.map(function (v) {
      return '<div class="value"><dt class="value__title">' + fmt(v.title) + "</dt><dd>" + fmt(v.text) + "</dd></div>";
    }).join("") + "</dl>";
    return sectionOpen("about", "section--paper", A.eyebrow, A.title, A.intro) + problems + mission + values + moreLinks(A.more) + sectionClose;
  }

  // Stage 2 — what we do ourselves, what we arrange (provided or decided by others), and what we never do.
  function renderServices() {
    var V = C.services;
    if (!V) return "";
    var cols = '<div class="scope">' + V.columns.map(function (c) {
      return '<article class="scope__col scope__col--' + esc(c.id) + '"><div class="scope__head">' + icon(c.icon, "scope__icon") +
        '<h3 class="scope__title">' + fmt(c.title) + "</h3></div>" + list(c.items, "list list--dots scope__list") + "</article>";
    }).join("") + "</div>";
    return sectionOpen("services", "section--white", V.eyebrow, V.title, V.intro) + cols +
      '<p class="scope__note">' + icon("info") + "<span>" + fmt(V.note) + "</span></p>" + moreLinks(V.more) + sectionClose;
  }

  // Stage 2 — "You can go on your own": the honest difference, what doesn't change either way, and what it costs.
  function renderOnYourOwn() {
    var O = C.onYourOwn;
    if (!O) return "";
    var same = '<div class="same"><h3 class="same__title">' + fmt(O.sameTitle) + "</h3>" + list(O.same, "list list--check", "check") + "</div>";
    return sectionOpen("on-your-own", "section--paper", O.eyebrow, O.title, O.intro) +
      matrix("matrix--compare", O.head, ["topic", "alone", "withUs"], O.rows, 3) +
      '<div class="compare-foot">' + same + '<p class="compare-foot__cost">' + icon("tag") + "<span>" + fmt(O.costNote) + "</span></p></div>" + sectionClose;
  }

  // Stage 4 — "Why us": what we actually have and the rules we keep, each with something the reader can check.
  function renderWhyUs() {
    var W = C.whyUs;
    if (!W) return "";
    var cards = W.cards.map(function (c) {
      return '<article class="card why-card"><div class="card__icon">' + icon(c.icon) + '</div><h3 class="card__title">' + fmt(c.title) + "</h3><p>" + fmt(c.text) + "</p>" +
        (c.more ? '<p class="why-card__more"><a class="arrow-link" href="' + esc(c.more.href) + '">' + keepArrow(c.more.label) + "</a></p>" : "") + "</article>";
    }).join("");
    return sectionOpen("why-us", "section--paper", W.eyebrow, W.title, W.intro) + '<div class="grid grid--3 why-grid">' + cards + "</div>" +
      '<p class="why-verify">' + icon("check") + "<span>" + fmt(W.verify) + "</span></p>" + sectionClose;
  }

  // Stage 6 — the ten worries patients raise most often, each answered plainly, each linking to the detail.
  function renderConcerns() {
    var K = C.concerns;
    if (!K) return "";
    var items = '<ol class="worries">' + K.items.map(function (w, i) {
      return '<li class="worry"><h3 class="worry__q"><span class="worry__num" aria-hidden="true">' + (i < 9 ? "0" : "") + (i + 1) + "</span>" +
        "<span>" + fmt(w.q) + "</span></h3>" + '<p class="worry__a">' + fmt(w.a) + "</p>" +
        (w.more ? '<a class="arrow-link worry__more" href="' + esc(w.more.href) + '">' + keepArrow(w.more.label) + "</a>" : "") + "</li>";
    }).join("") + "</ol>";
    return sectionOpen("concerns", "section--white", K.eyebrow, K.title, K.intro) + items + sectionClose;
  }

  // Stage 8 — "Your next step", after everything else and right before the form. Most choices fill in the form's
  // first question ("What would you like us to help with first?") and take the reader there; nothing is sent.
  function renderChoose() {
    var K = C.choose;
    if (!K || !K.items || !K.items.length) return "";
    var items = '<ul class="choose__grid">' + K.items.map(function (q) {
      var attrs = q.purpose ? ' data-purpose="' + esc(q.purpose) + '"' : (q.href === "#sample" ? ' data-open-sample="estimate"' : "");
      return '<li><a class="choose__link" href="' + esc(q.href) + '"' + attrs + ">" + icon(q.icon) +
        "<span><strong>" + fmt(q.label) + "</strong>" + (blank(q.note) ? "" : '<span class="choose__note">' + fmt(q.note) + "</span>") + "</span></a></li>";
    }).join("") + "</ul>";
    var more = K.more && K.more.length ? '<div class="choose__more"><p class="choose__more-title">' + fmt(K.moreTitle) + '</p><ul class="choose__more-list">' +
      K.more.map(function (m) {
        if (m.meet) return "<li>" + meetLink("arrow-link", keepArrow(m.label)) + "</li>";
        var sample = m.href === "#sample" ? ' data-open-sample="estimate"' : "";
        return '<li><a class="arrow-link" href="' + esc(m.href) + '"' + sample + ">" + keepArrow(m.label) + "</a></li>";
      }).join("") + "</ul></div>" : "";
    return sectionOpen("your-choices", "section--paper", K.eyebrow, K.title, K.intro) + items + more + sectionClose;
  }

  // A link label followed by an arrow that never wraps onto a line of its own: the last word travels with it.
  function keepArrow(label) {
    var s = String(label), i = s.lastIndexOf(" ");
    return fmt(s.slice(0, i + 1)) + '<span class="nowrap">' + fmt(s.slice(i + 1)) + icon("arrow") + "</span>";
  }

  // “With you”: six moments on the dark band, each linking to the section that makes the commitment in full.
  function renderWithYou() {
    var W = C.withYou;
    if (!W || !W.items || !W.items.length) return "";
    var items = '<ol class="moments">' + W.items.map(function (m) {
      return '<li class="moment"><div class="moment__head">' + icon(m.icon, "moment__icon") +
        '<p class="moment__when">' + fmt(m.when) + "</p></div>" +
        '<h3 class="moment__title">' + fmt(m.title) + '</h3><p class="moment__text">' + fmt(m.text) + "</p>" +
        '<a class="moment__more" href="' + esc(m.href) + '">' + keepArrow(m.more) + "</a></li>";
    }).join("") + "</ol>";
    return sectionOpen("with-you", "section--band section--with-you", W.eyebrow, W.title, W.intro) + items + sectionClose;
  }

  function renderSuitability() {
    var s = C.suitability;
    var cards = s.cards.map(function (c) {
      return '<article class="card' + (c.tone === "urgent" ? " card--urgent" : "") + '">' +
        '<div class="card__icon">' + icon(c.icon) + "</div>" +
        '<h3 class="card__title">' + fmt(c.title) + "</h3>" +
        (c.text ? "<p>" + fmt(c.text) + "</p>" : "") +
        (c.list ? list(c.list, "list list--dots") : "") +
        (c.note ? '<p class="card__note">' + fmt(c.note) + "</p>" : "") +
        "</article>";
    }).join("");
    return sectionOpen("right-for-you", "section--white deco deco--clouds-white", s.eyebrow, s.title, s.intro) +
      '<div class="grid grid--3">' + cards + "</div>" + sectionClose;
  }

  function renderWhyCost() {
    var cost = C.why.cost;
    var item = priceItem("implant");
    if (!item) return "";
    var china = item.china[0];
    var home = europeOrdered(item)[0];
    var cConv = needsConversion(china.cur), hConv = needsConversion(home.cur);
    var countryName = (C.costs.countryNames || {})[home.where] || home.where;
    return '<div class="stat__figure">' + esc(cConv ? convertedText(china.amount, china.cur, china.q) : originalText(china.amount, china.cur, china.q)) + "</div>" +
      '<p class="stat__note">' + fmt(cost.chinaLine) + (cConv ? ' <span class="muted">(' + esc(C.ui.published) + " " + esc(originalText(china.amount, china.cur, china.q)) + ")</span>" : "") + "</p>" +
      '<p class="stat__vs">' + fmt(cost.homeLine, { country: countryName }) + ": <strong>" +
      esc(hConv ? convertedText(home.amount, home.cur, home.q) : originalText(home.amount, home.cur, home.q)) + "</strong>" +
      (hConv ? ' <span class="muted">(' + esc(C.ui.published) + " " + esc(originalText(home.amount, home.cur, home.q)) + ")</span>" : "") + "</p>" +
      indicative();
  }

  function renderWhy() {
    var w = C.why;
    var t = w.time, c = w.cost, ch = w.choice;
    var time = '<article class="stat">' +
      '<p class="stat__label">' + icon(t.icon) + fmt(t.label) + "</p>" +
      '<div class="stat__figure">' + fmt(t.figure) + "</div>" +
      '<p class="stat__note">' + fmt(t.figureNote) + "</p>" +
      "<p>" + fmt(t.text) + "</p>" +
      '<p class="stat__human">' + fmt(t.human) + "</p></article>";
    var cost = '<article class="stat">' +
      '<p class="stat__label">' + icon(c.icon) + fmt(c.label) + "</p>" +
      '<div data-slot="whyCost">' + renderWhyCost() + "</div>" +
      "<p>" + fmt(c.text) + "</p>" +
      '<p><a class="arrow-link" href="' + esc(c.link.href) + '">' + fmt(c.link.label) + icon("arrow") + "</a></p></article>";
    var choice = '<article class="stat">' +
      '<p class="stat__label">' + icon(ch.icon) + fmt(ch.label) + "</p>" +
      '<div class="stat__figure">' + fmt(ch.figure) + "</div>" +
      '<p class="stat__note">' + fmt(ch.figureNote) + "</p>" +
      "<p>" + fmt(ch.text) + "</p></article>";
    return sectionOpenSide("why-china", "section--white", w.eyebrow, w.title, w.intro, "whyChina", true) +
      '<div class="grid grid--3 stats">' + time + cost + choice + "</div>" +
      '<div class="companion">' + icon("users") + "<div><h3>" + fmt(w.companion.title) + "</h3><p>" + fmt(w.companion.text) + "</p></div></div>" +
      sectionClose;
  }

  function renderCountry() {
    var w = C.waiting;
    var items = w.country[state.region] || [];
    return '<h3 class="country__title">' + icon("pin") + "<span>" + fmt(w.countryTitle, { region: C.ui.regionNames[state.region] }) + "</span></h3>" +
      '<dl class="country__list">' + items.map(function (i) {
        return '<div class="country__item"><dt>' + fmt(i.label) + "</dt><dd>" + fmt(i.text) + "</dd></div>";
      }).join("") + "</dl>" +
      '<p class="country__hint">' + esc(C.ui.regionNote) + "</p>";
  }

  function renderWaiting() {
    var w = C.waiting;
    var rows = w.rows.map(function (r) {
      return '<tr><th scope="row">' + fmt(r.topic) + "</th>" +
        '<td data-label="' + esc(w.colEurope) + '">' + fmt(r.europe) + "</td>" +
        '<td class="compare__china" data-label="' + esc(w.colChina) + '">' + fmt(r.china) + "</td></tr>";
    }).join("");
    var table = '<div class="table-wrap"><table class="compare"><thead><tr>' +
      '<th scope="col">' + esc(w.colTopic) + '</th><th scope="col">' + esc(w.colEurope) + '</th><th scope="col">' + esc(w.colChina) + "</th>" +
      "</tr></thead><tbody>" + rows + "</tbody></table></div>";
    return sectionOpenSide("waiting", "section--paper deco deco--hills", w.eyebrow, w.title, w.intro, "waiting") +
      table +
      '<blockquote class="human"><p>' + fmt(w.human) + "</p></blockquote>" +
      '<div class="country" data-slot="country">' + renderCountry() + "</div>" +
      sectionClose;
  }

  function renderCostTable() {
    var c = C.costs;
    var rows = (DATA.prices || []).map(function (item) {
      var meta = c.items[item.id] || {};
      var eu = europeOrdered(item).map(function (e) {
        return priceEntryHTML(e, null, (c.countryNames || {})[e.where] || e.where);
      }).join("");
      var cn = item.china.map(function (e) {
        var label = typeof e.label === "number" && meta.chinaLabels ? meta.chinaLabels[e.label] : null;
        return priceEntryHTML(e, label, null);
      }).join("");
      return '<tr><th scope="row"><span class="compare__name">' + fmt(meta.name || item.id) + "</span>" +
        (meta.note ? '<span class="compare__note">' + fmt(meta.note) + "</span>" : "") + "</th>" +
        '<td data-label="' + esc(c.colEurope) + '">' + eu + "</td>" +
        '<td class="compare__china" data-label="' + esc(c.colChina) + '">' + cn + "</td></tr>";
    }).join("");
    return '<div class="table-wrap"><table class="compare compare--prices"><thead><tr>' +
      '<th scope="col">' + esc(c.colTreatment) + '</th><th scope="col">' + esc(c.colEurope) + '</th><th scope="col">' + esc(c.colChina) + "</th>" +
      "</tr></thead><tbody>" + rows + "</tbody></table></div>" +
      '<p class="rates-note">' + fmt(c.ratesNote) + "</p>";
  }

  function renderCosts() {
    var c = C.costs;
    return sectionOpen("costs", "section--paper", c.eyebrow, c.title, c.intro) +
      indicative() +
      '<div data-slot="costTable">' + renderCostTable() + "</div>" +
      '<div class="grid grid--2 cost-notes">' +
      '<article class="card card--soft"><h3 class="card__title">' + fmt(c.whyTitle) + "</h3><p>" + fmt(c.whyText) + "</p></article>" +
      '<article class="card card--soft"><h3 class="card__title">' + fmt(c.travelTitle) + "</h3><p>" + fmt(c.travelText) + "</p>" +
      '<p class="card__links"><a class="arrow-link" href="#sample" data-open-sample="estimate">' + fmt(C.money.sampleCta) + icon("arrow") + "</a>" +
      '<a class="arrow-link" href="' + esc(c.moneyLink.href) + '">' + fmt(c.moneyLink.label) + icon("arrow") + "</a></p></article>" +
      "</div>" + sectionClose;
  }

  function renderStrengths() {
    var s = C.strengths;
    var items = '<ul class="facts-grid">' + s.items.map(function (i) {
      return '<li class="fact"><h3 class="fact__title">' + fmt(i.title) + "</h3><p>" + fmt(i.text) + "</p></li>";
    }).join("") + "</ul>";
    var more = '<div class="grid grid--3 more">' + s.more.map(function (m) {
      if (m.is) {
        return '<article class="card card--wide"><div class="card__icon">' + icon(m.icon) + "</div>" +
          '<h3 class="card__title">' + fmt(m.title) + "</h3>" +
          '<div class="isnt"><div class="isnt__col isnt__col--is"><h4>' + fmt(m.isLabel) + "</h4><p>" + fmt(m.is) + "</p></div>" +
          '<div class="isnt__col isnt__col--isnt"><h4>' + fmt(m.isntLabel) + "</h4><p>" + fmt(m.isnt) + "</p></div></div></article>";
      }
      return '<article class="card"><div class="card__icon">' + icon(m.icon) + "</div>" +
        '<h3 class="card__title">' + fmt(m.title) + "</h3><p>" + fmt(m.text) + "</p></article>";
    }).join("") + "</div>";
    return sectionOpenPhoto("experience", "section--paper deco deco--hills", s.eyebrow, s.title, s.intro, "experience") +
      items + '<h3 class="subhead">' + fmt(s.moreTitle) + "</h3>" + more + sectionClose;
  }

  // the Chinese name under the English one; skipped when the name already contains it (the Chinese version)
  function localNameHTML(name, localName, cls) {
    return localName && String(name).indexOf(localName) === -1 ? '<span class="' + cls + '" lang="zh-CN">' + esc(localName) + "</span>" : "";
  }

  // Other hospitals in the same city (hospitals.list[].alsoInCity): public information, each with its strengths and source
  function renderAlsoInCity(items, hl) {
    if (!items || !items.length) return "";
    var Lb = C.hospitals.labels;
    return '<div class="also"><' + hl + ' class="hcard__label">' + icon("building") + esc(Lb.alsoInCity) + "</" + hl + ">" +
      (Lb.alsoNote ? '<p class="also__note">' + fmt(Lb.alsoNote) + "</p>" : "") +
      '<ul class="also__list">' + items.map(function (o) {
        var ln = localNameHTML(o.name, o.localName, "also__local");
        // a plain space, not a margin, so a Chinese name that wraps to the next line starts flush left
        return '<li class="also__item"><p class="also__name"><strong>' + fmt(o.name) + "</strong>" + (ln ? " " + ln : "") + "</p>" +
          (o.focus ? '<p class="also__focus">' + fmt(o.focus) + "</p>" : "") +
          '<p class="also__text">' + fmt(o.text) + "</p></li>";
      }).join("") + "</ul></div>";
  }

  // nested: a card under a sub-heading (planned cities, when there are any), so its headings sit one level lower.
  // Strengths come first and stay visible; practical details (international service, languages, fees, process, source)
  // sit behind "Show details". On wide screens the first card spans both columns when the number of cards is odd.
  function renderHospitalCard(h, nested) {
    var Lb = C.hospitals.labels;
    var hn = nested ? "h4" : "h3", hl = nested ? "h5" : "h4";
    var label = function (key, ic) { return "<" + hl + ' class="hcard__label">' + (ic ? icon(ic) : "") + esc(Lb[key]) + "</" + hl + ">"; };
    var rows = [["international", h.international], ["languages", h.languages], ["fees", h.fees], ["process", h.process]]
      .filter(function (x) { return x[1]; })
      .map(function (x) { return '<div class="facts__row"><dt>' + esc(Lb[x[0]]) + "</dt><dd>" + fmt(x[1]) + "</dd></div>"; })
      .join("");
    if (h.source) {
      rows += '<div class="facts__row"><dt>' + esc(Lb.source) + "</dt><dd>" + linkHTML(esc(h.source.label), h.source.url) + "</dd></div>";
    }
    var strengths = h.strengths ? [].concat(h.strengths) : [];
    // "Worth knowing" sits with the strengths when the card also lists other hospitals, so the two columns of a wide
    // card come out about even; otherwise it heads the second column
    var honest = h.honest ? '<div class="honest">' + label("honest", "info") + list(h.honest, "list list--dots") + "</div>" : "";
    var hasAlso = !!(h.alsoInCity && h.alsoInCity.length);
    return '<article class="hcard" id="hospital-' + esc(h.id) + '" data-city="' + esc(h.city) + '">' +
      '<div class="hcard__head"><p class="hcard__city">' + icon("pin") + fmt(h.cityName) + "</p>" +
      "<" + hn + ' class="hcard__name">' + fmt(h.name) + "</" + hn + ">" +
      (localNameHTML(h.name, h.localName, "hcard__local") ? '<p class="hcard__local" lang="zh-CN">' + esc(h.localName) + "</p>" : "") +
      '<p class="status status--' + esc(h.status) + '">' + esc(C.hospitals.statuses[h.status] || "") + "</p></div>" +
      '<div class="hcard__body"><div class="hcard__main">' +
      (strengths.length ? '<div class="hcard__strengths">' + label("strengths") + list(strengths, "list list--check", "check") + "</div>" : "") +
      label("known") + list(h.known, "list list--dots") +
      (h.bestFor ? '<p class="hcard__best"><strong>' + esc(Lb.bestFor) + ":</strong> " + fmt(h.bestFor) + "</p>" : "") +
      (hasAlso ? honest : "") +
      '</div><div class="hcard__side">' +
      (hasAlso ? "" : honest) +
      renderAlsoInCity(h.alsoInCity, hl) +
      (rows ? '<details class="hcard__more"><summary>' + esc(C.ui.showDetails) + icon("chevron") + '</summary><dl class="facts">' + rows + "</dl></details>" : "") +
      "</div></div></article>";
  }

  // What the designations on the cards mean (hospitals.terms)
  function renderTerms(T) {
    if (!T || !T.list || !T.list.length) return "";
    return '<div class="terms"><h3 class="terms__title">' + fmt(T.title) + "</h3>" +
      '<dl class="terms__list">' + T.list.map(function (t) {
        return '<div class="terms__item"><dt>' + fmt(t.term) + "</dt><dd>" + fmt(t.text) + "</dd></div>";
      }).join("") + "</dl>" +
      (T.note ? '<p class="terms__note">' + fmt(T.note) + "</p>" : "") + "</div>";
  }

  function renderHospitals() {
    var H = C.hospitals;
    var ch = H.chooser;
    var chooser = '<div class="chooser" id="city-chooser">' +
      '<h3 class="chooser__title">' + fmt(ch.title) + "</h3>" +
      '<fieldset class="chooser__set"><legend class="chooser__q">' + fmt(ch.question) + "</legend>" +
      ch.options.map(function (o) {
        return '<label class="choice"><input type="radio" name="city" value="' + esc(o.value) + '"><span>' + fmt(o.label) + "</span></label>";
      }).join("") + "</fieldset>" +
      '<div class="chooser__result" aria-live="polite" data-chooser-result></div>' +
      '<p class="chooser__note">' + fmt(ch.note) + "</p></div>";
    // The city tiles are tabs: each shows that city's hospitals in the panel below (the first city to begin with)
    var cities = '<div class="cities-col"><p class="cities__hint" id="cities-hint">' + fmt(H.citiesHint) + "</p>" +
      '<div class="cities" role="tablist" aria-label="' + esc(H.citiesLabel) + '" aria-describedby="cities-hint">' +
      H.cities.map(function (cy, i) {
        return '<button type="button" role="tab" class="city" id="hosp-tab-' + esc(cy.id) + '" aria-controls="hosp-panel-' + esc(cy.id) + '"' +
          ' aria-selected="' + (i === 0 ? "true" : "false") + '" tabindex="' + (i === 0 ? "0" : "-1") + '" data-city="' + esc(cy.id) + '">' +
          '<span class="city__name">' + icon("pin") + fmt(cy.name) + "</span>" +
          '<span class="city__focus">' + fmt(cy.focus) + '</span><span class="city__hosp">' + fmt(cy.hospitals) + "</span></button>";
      }).join("") + "</div></div>";
    var panels = H.cities.map(function (cy, i) {
      var hs = H.list.filter(function (h) { return h.city === cy.id; });
      return '<div role="tabpanel" class="tabpanel city-panel" id="hosp-panel-' + esc(cy.id) + '" aria-labelledby="hosp-tab-' + esc(cy.id) + '"' +
        (i === 0 ? "" : " hidden") + '><div class="hospitals">' + hs.map(function (h) { return renderHospitalCard(h); }).join("") + "</div></div>";
    }).join("");
    return sectionOpen("hospitals", "section--white", H.eyebrow, H.title, H.intro) +
      '<p class="note-box">' + icon("shield") + "<span>" + fmt(H.noContacts) + "</span></p>" +
      '<div class="city-wrap">' + chooser + cities + "</div>" +
      panels +
      renderTerms(H.terms) +
      renderPlannedCities(H.planned) +
      sectionClose;
  }

  // Cities we don't cover yet, if any (hospitals.planned): one hospital each, from public information. Since 3 December
  // 2026 all six cities in the form are covered, so there is no hospitals.planned and nothing is shown.
  function renderPlannedCities(P) {
    if (!P || !P.list || !P.list.length) return "";
    return '<div class="planned" id="planned-cities"><h3 class="subhead">' + fmt(P.title) + "</h3>" +
      '<p class="planned__intro">' + fmt(P.intro) + "</p>" +
      '<div class="hospitals">' + P.list.map(function (h) { return renderHospitalCard(h, true); }).join("") + "</div></div>";
  }

  function renderTreatments() {
    var T = C.treatments;
    var cards = T.list.map(function (t) {
      return '<article class="card treat"><div class="card__icon">' + icon(t.icon) + "</div>" +
        '<h3 class="card__title">' + fmt(t.title) + "</h3>" +
        '<dl class="treat__dl"><div><dt>' + esc(T.labels.suits) + "</dt><dd>" + fmt(t.suits) + "</dd></div>" +
        "<div><dt>" + esc(T.labels.stay) + "</dt><dd>" + fmt(t.stay) + "</dd></div>" +
        "<div><dt>" + esc(T.labels.where) + "</dt><dd>" + fmt(t.where) + "</dd></div></dl></article>";
    }).join("");
    return sectionOpenPhoto("treatments", "section--paper deco deco--hills", T.eyebrow, T.title, T.intro, "treatments") +
      '<div class="grid grid--3">' + cards + "</div>" + sectionClose;
  }

  function renderExpect() {
    var X = C.expect;
    var blocks = X.blocks.map(function (b) {
      var inner = '<div class="card__icon">' + icon(b.icon) + "</div><h3 class=\"card__title\">" + fmt(b.title) + "</h3>";
      if (b.text) inner += "<p>" + fmt(b.text) + "</p>";
      if (b.questions) inner += '<ul class="chips">' + b.questions.map(function (q) { return "<li>" + fmt(q) + "</li>"; }).join("") + "</ul>";
      if (b.list) inner += list(b.list, "list list--check", "check");
      if (b.after) inner += '<p class="card__note">' + fmt(b.after) + "</p>";
      return '<article class="card">' + inner + "</article>";
    }).join("");
    return sectionOpen("what-to-expect", "section--white deco deco--imaging", X.eyebrow, X.title, X.intro) +
      '<div class="grid grid--2 expect">' + blocks +
      (blank(X.photoSrc)
        ? '<figure class="photo-ph">' + icon("camera") + "<figcaption>" + fmt(X.photo) + "</figcaption></figure>"
        : '<figure class="photo"><img src="' + esc(X.photoSrc) + '" alt="' + esc(X.photoAlt || "") + '" loading="lazy" decoding="async">' +
          (blank(X.photoCaption) ? "" : "<figcaption>" + fmt(X.photoCaption) + "</figcaption>") + "</figure>") + "</div>" +
      sectionClose;
  }

  function tabsHTML(group, label, tabs, panelFn) {
    var buttons = '<div class="tabs" role="tablist" aria-label="' + esc(label) + '">' + tabs.map(function (t, i) {
      return '<button type="button" role="tab" class="tab" id="' + group + "-tab-" + esc(t.id) + '" aria-controls="' + group + "-panel-" + esc(t.id) +
        '" aria-selected="' + (i === 0 ? "true" : "false") + '" tabindex="' + (i === 0 ? "0" : "-1") + '">' + fmt(t.label) +
        (t.count != null ? ' <span class="tab__count" aria-hidden="true">' + t.count + "</span>" : "") + "</button>";
    }).join("") + "</div>";
    var panels = tabs.map(function (t, i) {
      return '<div role="tabpanel" class="tabpanel" id="' + group + "-panel-" + esc(t.id) + '" aria-labelledby="' + group + "-tab-" + esc(t.id) + '"' +
        (i === 0 ? "" : " hidden") + ">" + panelFn(t) + "</div>";
    }).join("");
    return buttons + panels;
  }

  function renderJourney() {
    var J = C.journey;
    var body = tabsHTML("journey", J.tabsLabel, J.tabs, function (t) {
      return '<ol class="timeline">' + t.days.map(function (d) {
        return '<li class="timeline__item"><div class="timeline__when">' + fmt(d.when) + "</div>" +
          '<div class="timeline__body"><h3 class="timeline__title">' + fmt(d.title) + ' <span class="mood">' + fmt(d.mood) + "</span></h3>" +
          "<p>" + fmt(d.text) + "</p></div></li>";
      }).join("") + "</ol>";
    });
    return sectionOpenSide("journey", "section--paper deco deco--route", J.eyebrow, J.title, J.intro, "journey", true) +
      body +
      '<p class="stop-note">' + icon("shield") + "<span>" + fmt(J.stopNote) + "</span></p>" +
      '<p class="muted">' + fmt(J.extraNote) + "</p>" + sectionClose;
  }

  function renderSteps() {
    var S = C.steps;
    var R = S.roles || {};
    var items = S.list.map(function (s, i) {
      // who does what at this step, always in the same order: you, us, the hospital or others
      var who = ["you", "we", "others"].filter(function (k) { return !blank(s[k]); }).map(function (k) {
        return '<div class="step__role step__role--' + k + '"><dt>' + esc(R[k]) + "</dt><dd>" + fmt(s[k]) + "</dd></div>";
      }).join("");
      return '<li class="step"><div class="step__num" aria-hidden="true">' + (i + 1) + "</div>" +
        '<div class="step__body"><h3 class="step__title"><span class="sr-only">' + esc(C.ui.step) + " " + (i + 1) + ": </span>" + fmt(s.title) + "</h3>" +
        (blank(s.text) ? "" : "<p>" + fmt(s.text) + "</p>") +
        (who ? '<dl class="step__roles">' + who + "</dl>" : "") +
        '<div class="step__get"><p class="step__get-label">' + icon("check") + esc(C.ui.youGet) + "</p><p>" + fmt(s.get) + "</p></div></div></li>";
    }).join("");
    return sectionOpenSplit("how-it-works", "section--white", S.eyebrow, S.title, S.intro) +
      '<ol class="steps">' + items + "</ol>" + sectionCloseSplit;
  }

  function renderFamily() {
    var F = C.family;
    var items = F.items.map(function (i) {
      return '<article class="card"><div class="card__icon">' + icon(i.icon) + "</div><h3 class=\"card__title\">" + fmt(i.title) + "</h3><p>" + fmt(i.text) + "</p></article>";
    }).join("");
    return sectionOpenSide("family", "section--paper deco deco--moon", F.eyebrow, F.title, F.intro, "family") +
      '<div class="grid grid--3">' + items + "</div>" + sectionClose;
  }

  function renderContingency() {
    var K = C.contingency;
    var items = K.items.map(function (i, n) {
      return '<li class="plan__item' + (n === 0 ? " plan__item--urgent" : "") + '"><h3 class="plan__title">' + fmt(i.title) + "</h3><p>" + fmt(i.text) + "</p></li>";
    }).join("");
    return sectionOpen("if-things-go-wrong", "section--white", K.eyebrow, K.title, K.intro) +
      '<ul class="plan">' + items + "</ul>" + sectionClose;
  }

  function renderPackages() {
    var P = C.packages;
    var cards = P.list.map(function (p) {
      var price = cfg("packages." + p.id + ".price");
      return '<article class="pkg' + (p.highlight ? " pkg--featured" : "") + '">' +
        (p.highlight ? '<p class="pkg__flag">' + fmt(p.highlight) + "</p>" : "") +
        '<h3 class="pkg__name">' + fmt(p.name) + "</h3>" +
        '<p class="pkg__sub">' + fmt(p.subtitle) + "</p>" +
        '<p class="pkg__price"><span class="pkg__price-label">' + esc(P.priceLabel) + "</span> " +
        (blank(price) ? fmt("[TO BE FILLED]") : '<strong>' + esc(price) + "</strong>") + "</p>" +
        list(p.features, "list list--check", "check") +
        '<p class="pkg__note">' + fmt(p.note) + "</p>" +
        '<div class="pkg__soft">' +
        '<a class="arrow-link" href="#sample" data-open-sample="estimate">' + icon("file") + fmt(P.sampleLink) + "</a>" +
        meetLink("arrow-link", icon("video") + fmt(P.meetLink)) +
        "</div></article>";
    }).join("");
    return sectionOpen("packages", "section--paper", P.eyebrow, P.title, P.intro) +
      '<div class="pkgs">' + cards + "</div>" +
      '<p class="muted center">' + fmt(P.addOns) + "</p>" + sectionClose;
  }

  function renderMoney() {
    var M = C.money;
    var price = '<div class="money-col"><h3 class="subhead">' + fmt(M.priceTitle) + '</h3><dl class="dl-stack">' +
      M.price.map(function (p) { return "<div><dt>" + fmt(p.title) + "</dt><dd>" + fmt(p.text) + "</dd></div>"; }).join("") +
      '</dl><p><a class="btn btn--secondary" href="#sample" data-open-sample="estimate">' + icon("file") + fmt(M.sampleCta) + "</a></p></div>";
    var earn = '<div class="money-col"><h3 class="subhead">' + fmt(M.earnTitle) + '</h3><dl class="dl-stack">' +
      M.earn.map(function (p) { return "<div><dt>" + fmt(p.title) + "</dt><dd>" + fmt(p.text) + "</dd></div>"; }).join("") +
      '</dl><div class="say-no"><h3 class="say-no__title">' + fmt(M.noTitle) + '</h3><ol class="say-no__list">' +
      M.no.map(function (n) { return "<li><strong>" + fmt(n.title) + "</strong><span>" + fmt(n.text) + "</span></li>"; }).join("") +
      '</ol><p class="say-no__closing">' + fmt(M.noClosing) + "</p></div></div>";
    var parts = M.parts && M.parts.length ? '<div class="parts"><h3 class="subhead parts__title">' + fmt(M.partsTitle) + "</h3>" +
      '<p class="parts__intro">' + fmt(M.partsIntro) + "</p>" + matrix("matrix--parts", M.partsHead, ["part", "payee", "when"], M.parts, 4) + "</div>" : "";
    return sectionOpen("money", "section--white", M.eyebrow, M.title, "") + parts +
      '<div class="grid grid--2 money-grid">' + price + earn + "</div>" + sectionClose;
  }

  function renderRights() {
    var R = C.rights;
    var items = '<ul class="rights">' + R.items.map(function (r) {
      return '<li class="right">' + icon("check", "right__icon") + '<div><h3 class="right__title">' + fmt(r.title) + "</h3><p>" + fmt(r.text) + "</p></div></li>";
    }).join("") + "</ul>";
    var links = '<p class="rights__links">' + R.links.map(function (l) {
      return '<a class="btn btn--secondary" href="' + esc(l.href) + '">' + fmt(l.label) + icon("arrow") + "</a>";
    }).join("") + "</p>";
    return sectionOpen("your-rights", "section--band", R.eyebrow, R.title, R.intro) + items + links + sectionClose;
  }

  function renderGoingHome() {
    var G = C.goingHome;
    var pack = '<div class="pack"><h3 class="pack__title">' + icon("file") + fmt(G.packTitle) + "</h3>" + list(G.pack, "list list--check", "check") + "</div>";
    var side = '<div class="stack"><article class="card card--soft"><h3 class="card__title">' + fmt(G.implantsTitle) + "</h3><p>" + fmt(G.implants) + "</p></article>" +
      '<article class="card card--soft"><h3 class="card__title">' + fmt(G.afterTitle) + "</h3><p>" + fmt(G.after) + "</p></article></div>";
    var share = '<div class="share-card" id="share"><div><h3 class="share-card__title">' + icon("users") + fmt(G.share.title) + "</h3><p>" + fmt(G.share.text) + "</p></div>" +
      '<div class="share-card__actions"><a class="btn btn--primary" href="share.html">' + icon("printer") + fmt(G.share.open) + "</a>" +
      '<button type="button" class="btn btn--secondary" data-share-link>' + icon("share") + fmt(G.share.send) + "</button>" +
      '<p class="share-card__status" role="status" aria-live="polite"></p></div></div>';
    return sectionOpenSide("going-home", "section--paper deco deco--route deco--route-home", G.eyebrow, G.title, G.intro, "goingHome", true) +
      '<div class="grid grid--2 going-home">' + pack + side + "</div>" + share + sectionClose;
  }

  function renderFaq() {
    var F = C.faq;
    var tabs = F.categories.map(function (cat) {
      var items = F.items.filter(function (q) { return q.cat === cat.id; });
      return { id: cat.id, label: cat.label, count: items.length, items: items };
    });
    var body = tabsHTML("faq", F.tabsLabel, tabs, function (t) {
      return '<div class="faq-tools"><button type="button" class="link-btn" data-faq-all="open">' + esc(F.openAll) + "</button>" +
        '<button type="button" class="link-btn" data-faq-all="close">' + esc(F.closeAll) + "</button></div>" +
        t.items.map(function (q) {
          var body = paras(q.a) + (q.list ? list(q.list, "list list--dots") : "") + (q.after ? "<p>" + fmt(q.after) + "</p>" : "");
          return '<details class="qa" id="' + esc(q.id) + '"><summary class="qa__q"><span>' + fmt(q.q) + "</span>" + icon("chevron") + "</summary>" +
            '<div class="qa__a">' + body + "</div></details>";
        }).join("");
    });
    return sectionOpenSplit("faq", "section--white", F.eyebrow, F.title, F.intro) + '<div class="faq">' + body + "</div>" + sectionCloseSplit;
  }

  function renderTeam() {
    var T = C.team;
    var Lb = T.labels;
    function row(label, value, hint) {
      return "<div><dt>" + esc(label) + "</dt><dd>" + (blank(value) ? fmt("[TO BE FILLED" + (hint ? ": " + hint : "") + "]") : fmt(value)) + "</dd></div>";
    }
    var people = T.members.map(function (m) {
      var photo = blank(m.photo)
        ? '<div class="person__photo">' + icon("camera") + '<span>' + esc(T.photoPlaceholder) + "</span></div>"
        : '<div class="person__photo person__photo--img"><img src="' + esc(m.photo) + '" alt="' + esc(m.photoAlt || m.name || "") + '" loading="lazy" decoding="async"></div>';
      return '<article class="person">' + photo +
        '<div class="person__body"><p class="person__role">' + fmt(m.role) + "</p>" +
        '<h3 class="person__name">' + (blank(m.name) ? fmt("[TO BE FILLED: name]") : fmt(m.name)) + "</h3>" +
        '<dl class="person__dl">' + row(Lb.languages, m.languages) + row(Lb.basedIn, m.basedIn) + row(Lb.timeZone, m.timeZone) +
        row(Lb.background, m.background) + "</dl>" +
        '<blockquote class="person__why"><p class="person__why-label">' + esc(Lb.why) + "</p>" +
        (blank(m.why) ? fmt("[TO BE FILLED: two or three sentences, in their own words]") : "<p>" + fmt(m.why) + "</p>") + "</blockquote>" +
        "</div></article>";
    }).join("");
    var verify = '<div class="verify"><h3 class="subhead">' + fmt(T.verifyTitle) + '</h3><dl class="dl-grid">' +
      T.verify.map(function (v) { return "<div><dt>" + fmt(v.label) + "</dt><dd>" + fmt(v.text) + "</dd></div>"; }).join("") +
      "</dl></div>";
    var labels = '<div class="card card--soft"><h3 class="card__title">' + fmt(T.labelsTitle) + "</h3><p>" + fmt(T.labelsText) + "</p></div>";
    var stories = '<div class="stories" id="stories"><h3 class="subhead">' + fmt(T.stories.title) + '</h3><div class="stories__card">' +
      '<p class="stories__lead">' + fmt(T.stories.card) + "</p><p>" + fmt(T.stories.text) + "</p></div></div>";
    return sectionOpen("team", "section--white", T.eyebrow, T.title, T.intro) +
      '<div class="people">' + people + "</div>" +
      '<div class="grid grid--2 trust-grid">' + verify + labels + "</div>" + stories + sectionClose;
  }

  function renderContact() {
    var K = C.contact, F = K.form;
    // "(optional)" after a question; full-width brackets (Chinese “（选填）”) take no space before them
    var optTag = (/^\(/.test(F.optional) ? " " : "") + '<span class="field__opt">' + esc(F.optional) + "</span>";
    // a drop-down; required unless `optional` (optional ones say so in the label and are left out of the message when blank)
    function sel(key, optional) {
      var f = F.fields[key];
      var opts = f.options.map(function (o) {
        var v = typeof o === "string" ? o : o.value;
        var l = typeof o === "string" ? o : o.label;
        var lg = typeof o === "string" || blank(o.lang) ? "" : ' lang="' + esc(o.lang) + '"';
        return '<option value="' + esc(v) + '"' + lg + ">" + esc(l) + "</option>";
      }).join("");
      var hint = blank(f.hint) ? "" : '<p class="field__hint" id="f-' + key + '-hint">' + fmt(f.hint) + "</p>";
      var described = [hint ? "f-" + key + "-hint" : "", optional ? "" : "f-" + key + "-err"].filter(Boolean).join(" ");
      return '<div class="field"><label class="field__label" for="f-' + key + '">' + fmt(f.label) +
        (optional ? optTag : "") + "</label>" + hint +
        '<select id="f-' + key + '" name="' + key + '"' + (optional ? "" : " required") + (described ? ' aria-describedby="' + described + '"' : "") + ">" +
        '<option value="">' + esc(f.placeholder) + "</option>" + opts + "</select>" +
        (optional ? "" : '<p class="field__error" id="f-' + key + '-err" hidden></p>') + "</div>";
    }
    // one numbered group of questions
    function group(n, title, body) {
      return '<fieldset class="enquiry__group"><legend class="enquiry__group-title"><span class="enquiry__step" aria-hidden="true">' + n + "</span>" +
        esc(title) + "</legend>" + body + "</fieldset>";
    }
    // optional tick-boxes (several answers allowed)
    function checks(key, hidden) {
      var f = F.fields[key];
      var boxes = f.options.map(function (o) {
        return '<label class="check"><input type="checkbox" name="' + key + '" value="' + esc(o.value) + '"><span>' + esc(o.label) + "</span></label>";
      }).join("");
      return '<fieldset class="field field--checks" id="f-' + key + '" aria-describedby="f-' + key + '-hint"' + (hidden ? " hidden" : "") + ">" +
        '<legend class="field__label">' + fmt(f.label) + optTag + "</legend>" +
        '<p class="field__hint" id="f-' + key + '-hint">' + fmt(f.hint) + "</p>" +
        '<div class="checks">' + boxes + "</div>" +
        (blank(f.note) ? "" : '<p class="field__note">' + icon("info") + "<span>" + fmt(f.note) + "</span></p>") +
        "</fieldset>";
    }
    var channels = '<div class="channels"><h3 class="subhead">' + fmt(K.channelsTitle) + "</h3>" +
      '<div class="channel"><h4 class="channel__title">' + icon("mail") + fmt(K.before.title) + "</h4>" + list(K.before.items, "list list--plain") + "</div>" +
      '<div class="channel channel--china"><h4 class="channel__title">' + icon("phone") + fmt(K.inChina.title) + "</h4>" + list(K.inChina.items, "list list--plain") + "</div>" +
      '<div class="channel channel--meet"><h4 class="channel__title">' + icon("video") + fmt(K.meet.title) + "</h4><p>" + fmt(K.meet.text) + "</p>" +
      meetLink("btn btn--secondary", icon("video") + fmt(K.meet.button)) + "</div></div>";
    var hasWa = !!waNumber(), hasMail = !!emailAddr();
    var form = '<form id="enquiry" class="enquiry" novalidate>' +
      '<p class="meet-note" data-meet-note hidden>' + icon("video") + "<span>" + fmt(K.meet.formNote) + "</span></p>" +
      '<p class="meet-note" data-purpose-note hidden>' + icon("check") + "<span>" + fmt(F.purposeNote) + "</span></p>" +
      // the section title already says what the form is for, so this heading is for screen readers only
      '<h3 class="enquiry__legend sr-only">' + esc(F.legend) + "</h3>" +
      group(1, F.groups.you, sel("purpose", true) + sel("country") + sel("language", true) + sel("reply")) +
      group(2, F.groups.trip, sel("need") + sel("records", true) + sel("destination", true) + sel("when") + sel("stay", true) + sel("budget", true) +
        sel("party") + checks("companions", true)) +
      group(3, F.groups.help, checks("services") + checks("prefs")) +
      '<p class="warn">' + icon("lock") + "<span>" + fmt(F.warning) + "</span></p>" +
      '<p class="muted small">' + fmt(F.privacy) + "</p>" +
      '<div class="form-errors" role="alert" tabindex="-1" hidden></div>' +
      '<button class="btn btn--primary btn--lg btn--block" type="submit">' + esc(F.submit) + icon("arrow") + "</button>" +
      "</form>";
    var result = '<div class="result" id="enquiry-result" tabindex="-1" hidden>' +
      '<h3 class="result__title">' + icon("check") + esc(F.resultTitle) + "</h3><p>" + esc(F.resultHelp) + "</p>" +
      '<label class="field__label" for="enquiry-text">' + esc(F.textLabel) + "</label>" +
      '<textarea id="enquiry-text" class="result__text" readonly rows="15"></textarea>' +
      '<div class="result__actions">' +
      '<button type="button" class="btn btn--primary" data-copy-summary>' + icon("copy") + esc(F.copy) + "</button>" +
      (hasWa ? '<a class="btn btn--secondary" data-wa href="#" target="_blank" rel="noopener noreferrer">' + icon("chat") + esc(F.openWhatsApp) + "</a>" : "") +
      (hasMail ? '<a class="btn btn--secondary" data-mail href="#">' + icon("mail") + esc(F.openEmail) + "</a>" : "") +
      '<button type="button" class="btn btn--ghost" data-reset-form>' + esc(F.reset) + "</button></div>" +
      '<p class="result__status" role="status" aria-live="polite"></p>' +
      (!hasWa || !hasMail ? '<p class="muted small">' + fmt(F.missingChannels) + "</p>" : "") +
      "</div>";
    return sectionOpen("contact", "section--white contact deco deco--clouds-white", K.eyebrow, K.title, K.intro) +
      '<div class="contact-grid">' + '<div class="contact-form">' + form + result + "</div>" + channels + "</div>" +
      sectionClose;
  }

  function renderSourcesList() {
    var S = C.sources;
    return fn.order.map(function (id) {
      var s = DATA.sources[id];
      return '<li id="src-' + esc(id) + '">' + esc(s.text) +
        (s.url ? " " + linkHTML(esc(s.url.replace(/^https?:\/\//, "").replace(/\/$/, "")), s.url) : "") +
        (s.status === "confirm" ? ' <span class="src-check">' + esc(S.beingChecked) + "</span>" : "") + "</li>";
    }).join("");
  }

  function renderSources() {
    var S = C.sources;
    return '<section id="sources" class="section section--paper sources" aria-labelledby="sources-title"><div class="container">' +
      '<h2 id="sources-title" class="section__title section__title--sm">' + fmt(S.title) + "</h2>" +
      '<p class="muted">' + fmt(S.intro) + "</p>" +
      '<ol class="sources__list" data-slot="sources">' + renderSourcesList() + "</ol></div></section>";
  }

  function renderSampleModal() {
    var S = C.sample, E = S.estimate, K = S.contract;
    var meta = '<dl class="doc__meta">' + E.meta.map(function (m) {
      return "<div><dt>" + fmt(m[0]) + "</dt><dd>" + fmt(m[1]) + "</dd></div>";
    }).join("") + "</dl>";
    var cols = E.columns || null;
    var ncol = cols ? cols.length : 2;
    var colLabel = function (i) { return cols ? ' data-label="' + esc(plain(cols[i])) + '"' : ""; };
    var thead = cols ? "<thead><tr>" + cols.map(function (c, i) {
      return '<th scope="col"' + (i ? ' class="doc__amt"' : "") + ">" + fmt(c) + "</th>";
    }).join("") + "</tr></thead>" : "";
    var groups = E.groups.map(function (g) {
      return '<tbody><tr class="doc__group"><th colspan="' + ncol + '" scope="colgroup">' + fmt(g.title) + "</th></tr>" +
        g.rows.map(function (r) {
          return "<tr>" + r.map(function (c, i) {
            return i === 0 ? '<td class="doc__item">' + fmt(c) + "</td>" : '<td class="doc__amt"' + colLabel(i) + ">" + fmt(c) + "</td>";
          }).join("") + "</tr>";
        }).join("") +
        "</tbody>";
    }).join("");
    var table = '<div class="table-wrap"><table class="doc__table' + (cols ? " doc__table--cols" : "") + '">' + thead + groups +
      "<tfoot><tr>" + E.total.map(function (c, i) {
        return i === 0 ? '<th scope="row">' + fmt(c) + "</th>" : '<td class="doc__amt"' + colLabel(i) + ">" + fmt(c) + "</td>";
      }).join("") + "</tr></tfoot></table></div>";
    var estimate = '<div class="doc"><p class="doc__stamp">' + esc(S.stamp) + "</p>" +
      '<h3 class="doc__title">' + fmt(E.heading) + "</h3>" + meta + table +
      list(E.notes, "list list--dots doc__notes") + indicative() + "</div>";
    var contract = '<div class="doc"><p class="doc__stamp">' + esc(S.stamp) + "</p>" +
      '<h3 class="doc__title">' + fmt(K.heading) + "</h3><p>" + fmt(K.intro) + "</p>" +
      '<div class="doc__terms">' + K.terms.map(function (t) {
        return '<div class="doc__term"><h4>' + fmt(t.title) + "</h4><p>" + fmt(t.text) + "</p></div>";
      }).join("") + "</div></div>";
    var tabs = tabsHTML("sample", S.title, [
      { id: "estimate", label: S.tabs.estimate },
      { id: "contract", label: S.tabs.contract }
    ], function (t) { return t.id === "estimate" ? estimate : contract; });
    return '<div class="modal" id="sample" hidden>' +
      '<div class="modal__backdrop" data-close-modal></div>' +
      '<div class="modal__dialog" role="dialog" aria-modal="true" aria-labelledby="sample-title" tabindex="-1">' +
      '<div class="modal__head"><h2 id="sample-title" class="modal__title">' + fmt(S.title) + "</h2>" +
      '<button type="button" class="modal__close" data-close-modal>' + icon("x") + "<span>" + esc(C.ui.close) + "</span></button></div>" +
      '<p class="modal__intro">' + fmt(S.intro) + "</p>" + tabs +
      '<div class="modal__foot"><button type="button" class="btn btn--secondary" data-print-sample>' + icon("printer") + esc(S.print) + "</button>" +
      '<button type="button" class="btn btn--ghost" data-close-modal>' + esc(C.ui.close) + "</button></div>" +
      "</div></div>";
  }

  function renderHome() {
    fn = { order: [], num: {} };
    return '<a class="skip-link" href="#main">' + esc(C.ui.skipLink) + "</a>" +
      renderDraftBanner() + renderTopBar(true) + renderHeader() +
      '<main id="main" tabindex="-1">' +
      // first what China's leading hospitals do well and how we work (trust); then the choices; the form comes last
      // 1 get to know us · 2 our service · 3 why China · 4 why us · 5 the whole experience · 6 your worries · 7 costs ·
      // 8 your own choice, then the form (internal/INFORMATION_ARCHITECTURE.md)
      renderHero() + renderEmpathy() + renderAbout() +
      renderServices() + renderOnYourOwn() +
      renderWhy() + renderWaiting() + renderStrengths() + renderHospitals() + renderTreatments() + renderSuitability() +
      renderWhyUs() + renderTeam() + renderWithYou() +
      renderSteps() + renderJourney() + renderExpect() + renderGoingHome() +
      renderConcerns() + renderFamily() + renderContingency() + renderRights() +
      renderCosts() + renderMoney() + renderPackages() +
      renderFaq() + renderChoose() + renderContact() + renderSources() +
      "</main>" + renderFooter() + renderDock() + renderSampleModal();
  }

  // ---------------------------------------------------------------------------
  // Sub-pages: printable summary for family & GP, privacy notice
  // ---------------------------------------------------------------------------
  function styledList(items, style) {
    if (style === "check") return list(items, "list list--check", "check");
    if (style === "x") return list(items, "list list--x", "x");
    return list(items, "list list--dots");
  }

  function renderTable(t) {
    var head = t.head || [];
    return '<div class="table-wrap"><table class="info-table"><thead><tr>' +
      head.map(function (h) { return '<th scope="col">' + fmt(h) + "</th>"; }).join("") + "</tr></thead><tbody>" +
      t.rows.map(function (r) {
        return "<tr>" + r.map(function (c, i) {
          return i === 0 ? '<th scope="row">' + fmt(c) + "</th>" :
            '<td data-label="' + esc(plain(head[i] || "")) + '">' + fmt(c) + "</td>";
        }).join("") + "</tr>";
      }).join("") + "</tbody></table></div>";
  }

  function renderLevels(levels, labels) {
    labels = labels || {};
    return '<ol class="levels">' + levels.map(function (lv) {
      return '<li class="level level--' + esc(lv.tone || "calm") + '">' +
        '<div class="level__head"><span class="level__num">' + esc(labels.level) + " " + esc(lv.level) + "</span>" +
        '<h3 class="level__title">' + fmt(lv.title) + "</h3></div>" +
        '<dl class="level__dl">' +
        "<div><dt>" + esc(labels.when) + "</dt><dd>" + fmt(lv.when) + "</dd></div>" +
        "<div><dt>" + esc(labels.you) + "</dt><dd>" + fmt(lv.you) + "</dd></div>" +
        "<div><dt>" + esc(labels.we) + "</dt><dd>" + fmt(lv.we) + "</dd></div>" +
        "</dl></li>";
    }).join("") + "</ol>";
  }

  // Ordered content blocks: { p }, { h }, { list, style }, { steps }, { note }, { table }, { levels }, { defs }
  function renderBlocks(blocks, labels) {
    return blocks.map(function (b) {
      if (b.p) return "<p>" + fmt(b.p) + "</p>";
      if (b.h) return '<h3 class="sp__h">' + fmt(b.h) + "</h3>";
      if (b.list) return styledList(b.list, b.style);
      if (b.steps) return '<ol class="sp__steps">' + b.steps.map(function (x) { return "<li>" + fmt(x) + "</li>"; }).join("") + "</ol>";
      if (b.note) return '<p class="callout">' + icon("info") + "<span>" + fmt(b.note) + "</span></p>";
      if (b.table) return renderTable(b.table);
      if (b.levels) return renderLevels(b.levels, labels);
      if (b.defs) {
        return '<dl class="defs">' + b.defs.map(function (d) {
          return "<div><dt>" + fmt(d.term) + "</dt><dd>" + fmt(d.text) + "</dd></div>";
        }).join("") + "</dl>";
      }
      return "";
    }).join("");
  }

  function renderSubSections(sections, labels) {
    return sections.map(function (s) {
      var h = '<section class="sp__section"' + (s.id ? ' id="' + esc(s.id) + '"' : "") + "><h2>" + fmt(s.title) + "</h2>";
      if (s.blocks) h += renderBlocks(s.blocks, labels);
      if (s.paragraphs) h += paras(s.paragraphs);
      if (s.list) h += list(s.list, "list list--dots");
      if (s.steps) h += '<ol class="sp__steps">' + s.steps.map(function (x) { return "<li>" + fmt(x) + "</li>"; }).join("") + "</ol>";
      if (s.after) h += "<p>" + fmt(s.after) + "</p>";
      return h + "</section>";
    }).join("");
  }

  function renderToc(sections) {
    var items = sections.filter(function (s) { return s.id; });
    if (items.length < 4) return "";
    return '<nav class="toc no-print" aria-labelledby="toc-title"><h2 class="toc__title" id="toc-title">' + esc(C.ui.onThisPage) + "</h2><ol>" +
      items.map(function (s) { return '<li><a href="#' + esc(s.id) + '">' + fmt(s.title) + "</a></li>"; }).join("") + "</ol></nav>";
  }

  // Sub-page frame: a title band, then the contents list (in a sticky side column on wide screens) and the text.
  // On wide screens the title band can carry a framed photo beside the title (config.js sectionPhotos.subPages); on
  // phones and tablets it is left out, so the document starts straight away.
  function subPageStart(head) {
    fn = { order: [], num: {} };
    var photo = !blank(cfg("sectionPhotos.subPages.src"));
    return '<a class="skip-link" href="#main">' + esc(C.ui.skipLink) + "</a>" + renderDraftBanner() + renderTopBar(false) + renderSubHeader() +
      '<main id="main" class="subpage" tabindex="-1">' +
      '<div class="sp-hero' + (photo ? " sp-hero--photo" : "") + '"><div class="container sp-hero__inner">' +
      (photo ? '<div class="sp-hero__text">' : "") + '<p class="eyebrow">' + fmt("{{brand}}") + "</p>" + head +
      (photo ? '</div><div class="sp-hero__media" aria-hidden="true">' + photoPicture("sectionPhotos.subPages", "(min-width: 1240px) 440px, 36vw") +
        '<p class="photo-label">' + esc(C.ui.photoLabel) + "</p></div>" : "") +
      "</div></div>";
  }
  function docLayout(toc, body) {
    return '<div class="container doc-layout' + (toc ? "" : " doc-layout--single") + '">' +
      (toc ? '<div class="doc-layout__toc">' + toc + "</div>" : "") +
      '<div class="doc-layout__body">' + body + "</div></div>";
  }
  var subPageEnd = function () { return "</main>" + renderFooter(); };
  // Under the title of the rights, complaints and privacy pages: the document's status. Until the final wording is
  // approved (config legal.policyVersion and policyEffectiveDate both filled in) it says plainly: a draft, not in force.
  function docStatus(P) {
    var final = !blank(cfg("legal.policyVersion")) && !blank(cfg("legal.policyEffectiveDate"));
    return '<p class="doc-status"><span class="doc-status__label">' + esc(C.ui.docStatusLabel) + '</span><span class="doc-status__text">' +
      (final ? fmt(C.ui.docFinal) : fmt(C.ui.docDraft) + (P.statusNote ? " " + fmt(P.statusNote) : "")) + "</span></p>";
  }

  function renderSharePage() {
    var P = C.sharePage;
    return subPageStart(
      '<h1 class="sp__title">' + fmt(P.title) + "</h1>" +
      '<p class="sp__lead">' + fmt(P.intro) + "</p>" +
      '<div class="sp__actions no-print"><button type="button" class="btn btn--primary" data-print-page>' + icon("printer") + esc(P.printBtn) + "</button>" +
      '<button type="button" class="btn btn--secondary" data-share-link>' + icon("share") + esc(P.shareBtn) + "</button>" +
      '<p class="share-card__status" role="status" aria-live="polite"></p></div>') +
      docLayout(renderToc(P.sections),
        renderSubSections(P.sections) +
        indicative() +
        '<p class="sp__footer">' + fmt(P.footer) + "</p>") +
      subPageEnd();
  }

  function renderPrivacyPage() {
    var P = C.privacyPage;
    return subPageStart(
      '<h1 class="sp__title">' + fmt(P.title) + "</h1>" + docStatus(P)) +
      docLayout(renderToc(P.sections), renderSubSections(P.sections)) +
      subPageEnd();
  }

  // rights.html and complaints.html
  function renderInfoPage(P) {
    return subPageStart(
      '<h1 class="sp__title">' + fmt(P.title) + "</h1>" +
      '<p class="sp__lead">' + fmt(P.intro) + "</p>" + docStatus(P)) +
      docLayout(renderToc(P.sections), renderSubSections(P.sections, P.levelLabels)) +
      subPageEnd();
  }

  // ---------------------------------------------------------------------------
  // Behaviour
  // ---------------------------------------------------------------------------
  // Links to our own pages keep the visitor's language (English needs no parameter).
  function carryLang(ctx) {
    if (LANG === "en-GB") return;
    each($$("a[href]", ctx), function (a) {
      var m = /^([\w.-]+\.html)(#[\w-]*)?$/.exec(a.getAttribute("href"));
      if (m) a.setAttribute("href", m[1] + "?lang=" + encodeURIComponent(LANG) + (m[2] || ""));
    });
  }

  // Chinese headings, labels and buttons wrap only between words, so that a word such as 我们 or 帮助 is never split
  // across two lines. The browser's own word segmenter finds the words; a <wbr> marks each boundary and the CSS
  // (.zh-words) turns off breaks inside words. Browsers without a segmenter keep their usual line breaking.
  // Only short text: running paragraphs keep the usual Chinese line breaking, which gives an even right edge.
  var ZH_WORDS = "h1, h2, h3, h4, summary, legend, th, .field__label, .btn, .tab, .choice, .seg__opt, .check span, " +
    ".hero__panel-title, .stat__figure, .stat__label, .price__label, .choose__link strong, .value__title, .matrix__col, .step__role dt, " +
    ".person__name, .hcard__label, .dock__btn, .toc a, .site-nav a, .footer__col a, .rights__links a";
  function keepChineseWords(ctx) {
    if (!/^zh/.test(LANG) || typeof Intl === "undefined" || typeof Intl.Segmenter !== "function") return;
    var seg = new Intl.Segmenter("zh", { granularity: "word" });
    each($$(ZH_WORDS, ctx), function (el) {
      if (el.classList.contains("zh-words")) return;
      var walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), nodes = [], n;
      while ((n = walker.nextNode())) if (/[\u4e00-\u9fff]/.test(n.data)) nodes.push(n);
      nodes.forEach(function (node) {
        var frag = document.createDocumentFragment(), prevWord = false;
        Array.from(seg.segment(node.data)).forEach(function (part) {
          // only between two words: never before a closing mark such as ， or ）, which must not start a line
          if (prevWord && part.isWordLike) frag.appendChild(document.createElement("wbr"));
          frag.appendChild(document.createTextNode(part.segment));
          prevWord = part.isWordLike;
        });
        node.parentNode.replaceChild(frag, node);
      });
      el.classList.add("zh-words");
    });
  }

  // The section being read, so that switching language opens the same place on the same page.
  function currentSectionId() {
    var hdr = $(".site-header");
    var line = (hdr ? hdr.getBoundingClientRect().bottom : 0) + 40;
    var id = "";
    each($$("main section[id]"), function (s) {
      if (s.getBoundingClientRect().top <= line) id = s.id;
    });
    return id;
  }

  function setRegion(r) {
    if (r === state.region || !(r in (DATA.regionCurrency || {}))) return;
    state.region = r;
    state.regionChosen = true;
    each($$("[data-lang-link]"), function (a) { a.setAttribute("href", langHref(a.getAttribute("data-lang-link"))); });
    var slots = { whyCost: renderWhyCost, country: renderCountry, costTable: renderCostTable };
    Object.keys(slots).forEach(function (k) {
      var el = $('[data-slot="' + k + '"]');
      if (el) el.innerHTML = slots[k]();
    });
    each($$("[data-money]"), function (el) { el.innerHTML = moneyInner(el.getAttribute("data-money")); });
    var src = $('[data-slot="sources"]');
    if (src) src.innerHTML = renderSourcesList();
    each($$('input[name="region"]'), function (i) { i.checked = i.value === r; });
    carryLang(root);
    keepChineseWords(root);
  }

  function selectTab(tab, focus) {
    var listEl = tab.parentNode;
    each(listEl.querySelectorAll('[role="tab"]'), function (t) {
      var on = t === tab;
      t.setAttribute("aria-selected", on ? "true" : "false");
      t.tabIndex = on ? 0 : -1;
      var p = document.getElementById(t.getAttribute("aria-controls"));
      if (p) p.hidden = !on;
    });
    if (focus) tab.focus();
  }

  function onTabKey(e, tab) {
    var tabs = Array.prototype.slice.call(tab.parentNode.querySelectorAll('[role="tab"]'));
    var i = tabs.indexOf(tab), next = null;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = tabs[(i + 1) % tabs.length];
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = tabs[(i - 1 + tabs.length) % tabs.length];
    else if (e.key === "Home") next = tabs[0];
    else if (e.key === "End") next = tabs[tabs.length - 1];
    if (next) { e.preventDefault(); selectTab(next, true); }
  }

  var lastFocus = null;
  function openModal(which, opener) {
    var m = document.getElementById("sample");
    if (!m) return;
    lastFocus = opener || document.activeElement;
    m.hidden = false;
    document.body.classList.add("modal-open");
    var tab = document.getElementById("sample-tab-" + (which === "contract" ? "contract" : "estimate"));
    if (tab) selectTab(tab, false);
    var dlg = $(".modal__dialog", m);
    dlg.scrollTop = 0;
    dlg.focus();
  }
  function closeModal() {
    var m = document.getElementById("sample");
    if (!m || m.hidden) return;
    m.hidden = true;
    document.body.classList.remove("modal-open");
    if (/^#sample/.test(location.hash) && window.history && history.replaceState) {
      history.replaceState(null, "", location.pathname + location.search);
    }
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  function trapFocus(e) {
    var m = document.getElementById("sample");
    if (!m || m.hidden) return;
    if (e.key === "Escape") { e.preventDefault(); closeModal(); return; }
    if (e.key !== "Tab") return;
    var f = Array.prototype.filter.call(
      $$('.modal__dialog a[href], .modal__dialog button:not([disabled]), .modal__dialog [tabindex="0"]', m),
      function (el) { return el.offsetParent !== null; }
    );
    if (!f.length) return;
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && (document.activeElement === first || document.activeElement === $(".modal__dialog", m))) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  function printSample() {
    document.body.classList.add("print-sample");
    var done = function () { document.body.classList.remove("print-sample"); window.removeEventListener("afterprint", done); };
    window.addEventListener("afterprint", done);
    window.print();
    setTimeout(done, 1500);
  }

  function toggleNav(force) {
    var btn = $(".nav-toggle"), nav = $("#site-nav");
    if (!btn || !nav) return;
    var open = typeof force === "boolean" ? force : btn.getAttribute("aria-expanded") !== "true";
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    nav.classList.toggle("is-open", open);
    $(".nav-toggle__label", btn).textContent = open ? C.ui.closeMenu : C.ui.menu;
  }

  function onCity(value) {
    var res = $("[data-chooser-result]");
    if (res) { res.innerHTML = "<p>" + fmt(C.hospitals.chooser.results[value] || "") + "</p>"; carryLang(res); }
    // an answer can point to more than one city: option.match lists their ids, separated by spaces
    var opt = C.hospitals.chooser.options.filter(function (o) { return o.value === value; })[0];
    var match = String((opt && opt.match) || value).split(/\s+/);
    each($$(".city, .hcard"), function (el) {
      el.classList.toggle("is-match", match.indexOf(el.getAttribute("data-city")) !== -1);
    });
    var tab = document.getElementById("hosp-tab-" + match[0]);
    if (tab) selectTab(tab, false);
  }

  // On narrow screens a city's panel sits below all six tiles: after a tap, bring it into view
  function revealCityPanel(tab) {
    var p = document.getElementById(tab.getAttribute("aria-controls"));
    if (!p || !window.matchMedia || !window.matchMedia("(max-width: 979px)").matches) return;
    if (p.getBoundingClientRect().top > window.innerHeight * 0.75) p.scrollIntoView({ block: "start" });
  }

  function firstEmptySelect() {
    var sels = $$("#enquiry select[required]");
    for (var i = 0; i < sels.length; i++) if (!sels[i].value) return sels[i];
    return sels[0];
  }
  function meet() {
    var u = meetHref();
    if (u) { window.open(u, "_blank", "noopener"); return; }
    var reply = $("#f-reply");
    if (reply) reply.value = "video";
    var note = $("[data-meet-note]");
    if (note) note.hidden = false;
    var form = $("#enquiry");
    if (form) {
      form.scrollIntoView({ block: "start" });
      var f = firstEmptySelect();
      if (f) f.focus({ preventScroll: true });
    }
  }

  // "Your next step": a choice fills in the form's first question, then takes the reader to the form
  function choosePurpose(value) {
    var sel = $("#f-purpose"), form = $("#enquiry");
    if (sel) sel.value = value;
    var note = $("[data-purpose-note]");
    if (note) note.hidden = !(sel && sel.value);
    if (form) {
      form.scrollIntoView({ block: "start" });
      var f = firstEmptySelect();
      if (f) f.focus({ preventScroll: true });
    }
  }

  function optionText(sel) {
    var o = sel.options[sel.selectedIndex];
    return o ? o.text : "";
  }
  // the visible labels of the ticked boxes in a group, in page order
  function ticked(form, name) {
    var out = [];
    each($$('input[type="checkbox"][name="' + name + '"]', form), function (b) { if (b.checked) out.push(b.parentNode.textContent.trim()); });
    return out;
  }
  // Companion age only applies when someone travels with the patient
  function travellingWithOthers() {
    var p = $("#f-party");
    return !!(p && p.value && p.value !== "1");
  }
  function syncCompanions() {
    var group = $("#f-companions");
    if (group) group.hidden = !travellingWithOthers();
  }
  function buildSummary(form) {
    var S = C.contact.form.summary;
    var video = form.elements.reply.value === "video";
    var who = travellingWithOthers() ? ticked(form, "companions") : [];
    var services = ticked(form, "services");
    var prefs = ticked(form, "prefs");
    // each language joins answers with its own punctuation (": " and ", " in English, "：" and "、" in Chinese)
    var colon = S.colon == null ? ": " : S.colon, sep = S.listSep == null ? ", " : S.listSep;
    var lines = [plain(S.greeting), "", plain(video ? S.introVideo : S.intro), ""];
    // one line per answer; questions left blank (optional ones) are left out
    function add(label, value) { if (value) lines.push("• " + plain(label) + colon + value); }
    function answer(name) { var el = form.elements[name]; return el && el.value ? optionText(el) : ""; }
    add(S.purpose, answer("purpose"));
    add(S.country, answer("country"));
    add(S.language, answer("language"));
    add(S.need, answer("need"));
    add(S.records, answer("records"));
    add(S.destination, answer("destination"));
    add(S.when, answer("when"));
    add(S.stay, answer("stay"));
    add(S.budget, answer("budget"));
    add(S.party, answer("party"));
    add(S.companions, who.join(sep));
    add(S.services, services.join(sep));
    add(S.prefs, prefs.join(sep));
    add(S.reply, answer("reply"));
    lines.push("");
    if (services.length) lines.push(plain(S.servicesNote));
    if (prefs.length) lines.push(plain(S.prefsNote));
    lines.push(plain(S.closing), plain(S.thanks));
    return lines.join("\n");
  }

  function onSubmit(e) {
    var form = e.target;
    if (!form || form.id !== "enquiry") return;
    e.preventDefault();
    var F = C.contact.form;
    // the required questions, in the order they appear on the page
    var keys = Array.prototype.map.call($$("select[required]", form), function (s) { return s.name; }), missing = [];
    keys.forEach(function (k) {
      var el = form.elements[k], err = document.getElementById("f-" + k + "-err");
      if (!el.value) {
        missing.push(k);
        el.setAttribute("aria-invalid", "true");
        err.textContent = F.fieldError;
        err.hidden = false;
      } else {
        el.removeAttribute("aria-invalid");
        err.hidden = true;
      }
    });
    var box = $(".form-errors", form);
    if (missing.length) {
      box.innerHTML = "<p><strong>" + esc(F.errorTitle) + "</strong></p><ul>" + missing.map(function (k) {
        return '<li><a href="#f-' + k + '" data-focus="f-' + k + '">' + fmt(F.fields[k].label) + "</a></li>";
      }).join("") + "</ul>";
      box.hidden = false;
      box.focus();
      return;
    }
    box.hidden = true;
    var text = buildSummary(form);
    $("#enquiry-text").value = text;
    var wa = $("[data-wa]"), mail = $("[data-mail]");
    if (wa) wa.setAttribute("href", waLink(text));
    if (mail) mail.setAttribute("href", mailLink(plain(F.emailSubject), text));
    var status = $(".result__status");
    if (status) status.textContent = "";
    var res = $("#enquiry-result");
    res.hidden = false;
    // show the whole message at once, so it can be read through before it is copied
    var ta = $("#enquiry-text");
    ta.style.height = "auto";
    ta.style.height = ta.scrollHeight + 4 + "px";
    res.scrollIntoView({ block: "start" });
    res.focus({ preventScroll: true });
  }

  function legacyCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.top = "-1000px";
    document.body.appendChild(ta);
    ta.select();
    ta.setSelectionRange(0, text.length);
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (err) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }
  function copyText(text, done) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(legacyCopy(text)); });
    } else {
      done(legacyCopy(text));
    }
  }
  function copySummary() {
    var ta = $("#enquiry-text"), status = $(".result__status"), F = C.contact.form;
    copyText(ta.value, function (ok) {
      status.textContent = ok ? F.copied : F.copyFailed;
      if (!ok) { ta.focus(); ta.select(); }
    });
  }
  function resetForm() {
    var form = $("#enquiry");
    form.reset();
    syncCompanions();
    each($$("#enquiry select"), function (s) { s.removeAttribute("aria-invalid"); });
    each($$("#enquiry .field__error"), function (p) { p.hidden = true; });
    $(".form-errors", form).hidden = true;
    each($$("[data-meet-note], [data-purpose-note]"), function (n) { n.hidden = true; });
    $("#enquiry-result").hidden = true;
    $("#f-country").focus();
  }

  function shareUrl() {
    var base = cfg("siteUrl");
    var page = "share.html" + (LANG === "en-GB" ? "" : "?lang=" + encodeURIComponent(LANG));
    if (!blank(base)) return String(base).replace(/\/?$/, "/") + page;
    return location.href.replace(/[#?].*$/, "").replace(/[^\/]*$/, "") + page;
  }
  function shareLink(btn) {
    var url = shareUrl();
    var status = btn.parentNode.querySelector('[role="status"]');
    if (navigator.share) {
      navigator.share({ title: plain(C.meta.shareTitle), url: url }).catch(function () {});
      return;
    }
    copyText(url, function (ok) {
      if (status) status.textContent = ok ? C.ui.linkCopied : C.ui.copyThisLink + " " + url;
    });
  }

  function openFromHash(initial) {
    var h = decodeURIComponent(location.hash.replace(/^#/, ""));
    if (!h) return;
    if (h === "sample" || h === "sample-contract") {
      if (state.page === "home") openModal(h === "sample-contract" ? "contract" : "estimate");
      return;
    }
    var el = document.getElementById(h);
    if (!el) return;
    var inPanel = closest(el, '[role="tabpanel"]');
    if (inPanel && inPanel.hidden) {
      var panelTab = document.getElementById(inPanel.getAttribute("aria-labelledby"));
      if (panelTab) selectTab(panelTab, false);
    }
    if (el.tagName === "DETAILS") {
      var panel = closest(el, '[role="tabpanel"]');
      var tab = panel && document.getElementById(panel.getAttribute("aria-labelledby"));
      if (tab) selectTab(tab, false);
      el.open = true;
    }
    if (initial || el.tagName === "DETAILS") {
      // Content is rendered by script, so the browser couldn't jump there on load.
      // Jump without animation: a long smooth scroll on page load is disorientating.
      setTimeout(function () {
        var rootEl = document.documentElement;
        rootEl.style.scrollBehavior = "auto";
        el.scrollIntoView({ block: "start" });
        rootEl.style.scrollBehavior = "";
      }, 0);
    }
  }

  // The free assessment comes at the end: the floating button appears only once the reader has reached the
  // questions section (by then the page has shown the whole service), and steps aside while the form is on screen.
  function watchDock() {
    var dock = $("[data-dock]"), target = $("#contact"), from = $("#faq") || target;
    if (!dock || !target || !("IntersectionObserver" in window)) return;
    var seen = { contact: false, reached: false };
    function update() { dock.classList.toggle("dock--hidden", seen.contact || !seen.reached); }
    update();
    new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { seen.contact = en.isIntersecting; });
      update();
    }, { rootMargin: "0px 0px -30% 0px" }).observe(target);
    new IntersectionObserver(function (entries) {
      // reached: the questions section is on screen, or already above it
      entries.forEach(function (en) { seen.reached = en.isIntersecting || en.boundingClientRect.top < 0; });
      update();
    }).observe(from);
  }

  function bind() {
    document.addEventListener("click", function (e) {
      var t = e.target, a;
      if ((a = closest(t, "[data-lang-link]"))) { a.setAttribute("href", langHref(a.getAttribute("data-lang-link"), currentSectionId())); return; }
      if ((a = closest(t, "[data-open-sample]"))) { e.preventDefault(); openModal(a.getAttribute("data-open-sample"), a); toggleNav(false); return; }
      if ((a = closest(t, "[data-close-modal]"))) { e.preventDefault(); closeModal(); return; }
      if (closest(t, "[data-print-sample]")) { printSample(); return; }
      if ((a = closest(t, '[role="tab"]'))) { selectTab(a, true); if (a.classList.contains("city")) revealCityPanel(a); return; }
      if ((a = closest(t, "[data-faq-all]"))) {
        var panel = closest(a, '[role="tabpanel"]');
        var open = a.getAttribute("data-faq-all") === "open";
        each($$("details.qa", panel), function (d) { d.open = open; });
        return;
      }
      if (closest(t, ".nav-toggle")) { toggleNav(); return; }
      if (closest(t, "#site-nav a")) toggleNav(false);
      if ((a = closest(t, '[data-action="meet"]'))) { e.preventDefault(); meet(); return; }
      if ((a = closest(t, "[data-purpose]"))) { e.preventDefault(); choosePurpose(a.getAttribute("data-purpose")); return; }
      if (closest(t, "[data-copy-summary]")) { copySummary(); return; }
      if (closest(t, "[data-reset-form]")) { resetForm(); return; }
      if ((a = closest(t, "[data-share-link]"))) { e.preventDefault(); shareLink(a); return; }
      if (closest(t, "[data-print-page]")) { window.print(); return; }
      if ((a = closest(t, "[data-focus]"))) {
        e.preventDefault();
        var target = document.getElementById(a.getAttribute("data-focus"));
        if (target) target.focus();
      }
    });
    document.addEventListener("change", function (e) {
      var t = e.target;
      if (t.name === "region") setRegion(t.value);
      else if (t.name === "city") onCity(t.value);
      else if (closest(t, "#enquiry")) {
        if (t.name === "party") syncCompanions();
        if (t.tagName === "SELECT" && t.value) {
          t.removeAttribute("aria-invalid");
          var err = document.getElementById(t.id + "-err");
          if (err) err.hidden = true;
          // take the answered question off the "Please answer" list, and close the list once it is empty
          var item = $('.form-errors [data-focus="' + t.id + '"]');
          if (item) {
            var li = item.parentNode, ul = li.parentNode;
            ul.removeChild(li);
            if (!ul.children.length) $(".form-errors").hidden = true;
          }
        }
      }
    });
    document.addEventListener("keydown", function (e) {
      var tab = closest(e.target, '[role="tab"]');
      if (tab) onTabKey(e, tab);
      trapFocus(e);
      if (e.key === "Escape") toggleNav(false);
    });
    document.addEventListener("submit", onSubmit);
    window.addEventListener("hashchange", function () { openFromHash(false); });
    openFromHash(true);
    watchDock();
  }

  // ---------------------------------------------------------------------------
  // Start
  // ---------------------------------------------------------------------------
  function start() {
    C = ALL[LANG] || ALL["en-GB"];
    if (!C) return;
    document.documentElement.lang = C.lang || LANG;
    document.documentElement.dir = C.dir || "ltr";
    var page = state.page;
    var pages = {
      share: renderSharePage,
      privacy: renderPrivacyPage,
      rights: function () { return renderInfoPage(C.rightsPage); },
      complaints: function () { return renderInfoPage(C.complaintsPage); }
    };
    var titles = { share: C.meta.shareTitle, privacy: C.meta.privacyTitle, rights: C.meta.rightsTitle, complaints: C.meta.complaintsTitle };
    if (!pages[page]) page = state.page = "home";
    root.innerHTML = page === "home" ? renderHome() : pages[page]();
    carryLang(root);
    keepChineseWords(root);
    document.title = plain(titles[page] || C.meta.title);
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute("content", plain(C.meta.description));
    document.body.classList.add("is-ready");
    bind();
  }

  if (!ALL[LANG]) {
    // A language that is enabled in config but whose file isn't loaded yet.
    var s = document.createElement("script");
    s.src = "content/" + LANG + ".js";
    s.onload = start;
    s.onerror = function () { LANG = "en-GB"; start(); };
    document.head.appendChild(s);
  } else {
    start();
  }
})();
