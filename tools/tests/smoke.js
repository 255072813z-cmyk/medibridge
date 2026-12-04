// Browser smoke test for the static site, in English and in Chinese.
// Usage: node smoke.js            (starts its own local server)
//        node smoke.js <baseUrl>  (tests a running copy, e.g. the live site)
const { chromium, devices } = require("playwright");
let BASE = process.argv[2];
const results = [];
function check(name, ok, info) { results.push({ name, ok: !!ok, info: info || "" }); }

const PAGES = ["index.html", "rights.html", "complaints.html", "share.html", "privacy.html"];
const LANGS = [{ code: "en-GB", q: "", tag: "" }, { code: "zh-CN", q: "?lang=zh-CN", tag: " [中文]" }];

const STORAGE_SPY = `
  window.__storageCalls = [];
  for (const name of ["setItem", "getItem", "removeItem", "clear", "key"]) {
    const orig = Storage.prototype[name];
    Storage.prototype[name] = function () { window.__storageCalls.push(name); return orig.apply(this, arguments); };
  }
  const desc = Object.getOwnPropertyDescriptor(Document.prototype, "cookie");
  Object.defineProperty(document, "cookie", {
    get() { return desc.get.call(document); },
    set(v) { window.__storageCalls.push("cookie"); return desc.set.call(document, v); }
  });
`;

async function openPage(context, path) {
  const page = await context.newPage();
  const errors = [];
  const external = [];
  page.on("console", (m) => { if (m.type() === "error" || m.type() === "warning") errors.push(m.type() + ": " + m.text()); });
  page.on("pageerror", (e) => errors.push("pageerror: " + e.message));
  page.on("request", (r) => { if (!r.url().startsWith(BASE) && !r.url().startsWith("data:")) external.push(r.url()); });
  await page.addInitScript(STORAGE_SPY);
  await page.goto(BASE + path, { waitUntil: "load" });
  await page.waitForSelector("body.is-ready", { timeout: 5000 });
  return { page, errors, external };
}
// the visible text of a drop-down's options, without the "Choose…" placeholder
const optionTexts = (page, id) => page.$$eval("#" + id + " option", (o) => o.slice(1).map((x) => x.textContent));
const boxTexts = (page, name) => page.$$eval('input[name="' + name + '"]', (b) => b.map((x) => x.parentNode.textContent.trim()));
const flat = (s) => s.replace(/\n/g, " / ");

(async () => {
  let server = null;
  if (!BASE) { server = await require("./serve").start(); BASE = server.url; }
  const browser = await chromium.launch();
  const desktop = await browser.newContext({ viewport: { width: 1280, height: 900 }, locale: "en-GB" });

  // ---------- every page renders cleanly, in both languages ----------
  for (const L of LANGS) {
    for (const p of PAGES) {
      const { page, errors, external } = await openPage(desktop, p + L.q);
      const info = await page.evaluate(() => ({
        title: document.title,
        lang: document.documentElement.lang,
        h1: (document.querySelector("h1") || {}).textContent,
        tbf: document.querySelectorAll(".tbf").length,
        tbi: document.querySelectorAll(".tbi").length,
        raw: (document.getElementById("app").innerText.match(/\{\{[^}]*\}\}|\*\*|\]\(/g) || []).slice(0, 5),
        storage: window.__storageCalls.length,
        hScroll: document.documentElement.scrollWidth > document.documentElement.clientWidth,
        // links to the site's other pages that would drop the visitor's language (the language switch itself excepted)
        lost: Array.from(document.querySelectorAll("a[href]:not([data-lang-link])")).map((a) => a.getAttribute("href"))
          .filter((h) => /^[\w.-]+\.html/.test(h) && !/[?&]lang=/.test(h))
      }));
      const name = p + L.tag;
      check(name + " renders without console errors", errors.length === 0, errors.join(" | "));
      check(name + " makes no external requests", external.length === 0, external.join(", "));
      check(name + " leaves no raw markup", info.raw.length === 0, info.raw.join(" "));
      check(name + " uses no cookies or storage", info.storage === 0, String(info.storage));
      check(name + " has no horizontal scroll (desktop)", !info.hScroll);
      check(name + " is marked lang=" + L.code, info.lang === L.code, info.lang);
      if (L.code !== "en-GB") check(name + " keeps ?lang on every link to another page", info.lost.length === 0, info.lost.slice(0, 5).join(", "));
      results.push({ name: name + " → " + info.title + " | h1: " + info.h1 + " | TBF " + info.tbf + " | TBI " + info.tbi, ok: true, info: "" });
      await page.close();
    }
  }

  // ---------- the free assessment comes at the end: the page first shows the whole service ----------
  for (const ctx of [desktop, await browser.newContext({ ...devices["iPhone 13"] })]) {
    const { page } = await openPage(ctx, "index.html");
    const tag = ctx === desktop ? "desktop" : "phone";
    const early = await page.evaluate(() => ({
      header: Array.from(document.querySelectorAll(".site-header a")).filter((a) => /#contact$/.test(a.getAttribute("href")) && !a.closest(".site-nav")).length,
      headerBtn: document.querySelectorAll(".site-header .btn").length,
      lastLink: Array.from(document.querySelectorAll(".site-nav > ul > li > a")).pop().getAttribute("href"),
      hero: Array.from(document.querySelectorAll(".hero a")).filter((a) => /#contact$/.test(a.getAttribute("href"))).length,
      primary: document.querySelector(".hero__actions .btn--primary").getAttribute("href"),
      order: ["team", "faq", "your-choices", "contact"].map((id) => document.getElementById(id).getBoundingClientRect().top),
    }));
    check(tag + ": no assessment button in the header or the hero; the hero leads into the page; the menu ends with Contact",
      early.header === 0 && early.headerBtn === 0 && early.hero === 0 && early.primary === "#about" && early.lastLink === "#contact", JSON.stringify(early));
    check(tag + ": the assessment form comes last: after the team, the questions and the choices",
      early.order.every((t, i) => i === 0 || t > early.order[i - 1]), early.order.join(" < "));
    const dockAt = async (id) => {
      await page.evaluate((id) => document.getElementById(id).scrollIntoView({ behavior: "instant", block: "start" }), id);
      await page.waitForTimeout(450);
      return page.evaluate(() => { const d = document.querySelector("[data-dock]"); return !d.classList.contains("dock--hidden") && getComputedStyle(d).visibility !== "hidden"; });
    };
    const seen = {};
    for (const id of ["if-youre-waiting", "about", "hospitals", "team", "how-it-works", "concerns", "costs", "faq", "your-choices", "contact"]) seen[id] = await dockAt(id);
    check(tag + ": the floating assessment button stays out of the way until the questions section, and steps aside at the form",
      ["if-youre-waiting", "about", "hospitals", "team", "how-it-works", "concerns", "costs"].every((id) => !seen[id]) && seen.faq && seen["your-choices"] && !seen.contact,
      JSON.stringify(seen));
    await page.close();
    if (ctx !== desktop) await ctx.close();
  }

  // ---------- the seven-item navigation stays on one line at every desktop width, in both languages ----------
  for (const lang of ["", "?lang=zh-CN"]) {
    const { page } = await openPage(desktop, "index.html" + lang);
    const bad = [];
    for (const w of [1040, 1100, 1180, 1200, 1280, 1440]) {
      await page.setViewportSize({ width: w, height: 900 });
      const r = await page.evaluate(() => {
        const links = Array.from(document.querySelectorAll("#site-nav li a")).filter((a) => a.offsetParent);
        const brand = document.querySelector(".brand").getBoundingClientRect();
        return { n: links.length, rows: new Set(links.map((a) => Math.round(a.getBoundingClientRect().top))).size,
          clear: links.every((a) => a.getBoundingClientRect().left > brand.right && a.getBoundingClientRect().right <= innerWidth) };
      });
      if (r.n !== 7 || r.rows !== 1 || !r.clear) bad.push(w + ":" + JSON.stringify(r));
    }
    await page.setViewportSize({ width: 1020, height: 900 });
    const toggle = await page.locator(".nav-toggle").isVisible();
    await page.setViewportSize({ width: 1280, height: 900 });
    check("navigation" + (lang ? " [中文]" : "") + ": seven links on one line from 1040px; the menu button below that", bad.length === 0 && toggle, bad.join(" "));
    await page.close();
  }

  // ---------- home page behaviour ----------
  {
    const { page, errors } = await openPage(desktop, "index.html");
    // region switch
    const before = await page.locator('[data-slot="costTable"]').innerText();
    await page.locator('.seg__opt:has(input[value="eu"])').click();
    const after = await page.locator('[data-slot="costTable"]').innerText();
    check("region switch changes the cost table to €", before !== after && after.includes("€"), after.slice(0, 80));
    const firstWhere = await page.locator('[data-slot="costTable"] .price__where').first().innerText();
    check("EU visitors see Germany first", /Germany/.test(firstWhere), firstWhere);
    // FAQ tabs and accordion
    await page.locator("#faq-tab-costs").click();
    check("FAQ costs tab shows 8 questions", await page.locator("#faq-panel-costs details.qa").count() === 8);
    await page.locator("#faq-panel-costs [data-faq-all=open]").click();
    check("FAQ open-all opens every question", await page.locator("#faq-panel-costs details.qa[open]").count() === 8);
    // keyboard on tabs
    await page.locator("#faq-tab-costs").focus();
    await page.keyboard.press("ArrowRight");
    check("arrow key moves to the next FAQ tab", await page.locator("#faq-tab-life").getAttribute("aria-selected") === "true");
    // modal
    const opener = page.locator("#your-choices [data-open-sample]");
    await opener.click();
    check("sample modal opens", await page.locator("#sample").isVisible());
    const budget = await page.locator("#sample-panel-estimate").innerText();
    check("sample budget shows worst-case column", /Worst case we can foresee/.test(budget));
    await page.locator("#sample-tab-contract").click();
    check("contract tab lists 11 terms", await page.locator("#sample-panel-contract .doc__term").count() === 11);
    await page.keyboard.press("Escape");
    check("Escape closes the modal", !(await page.locator("#sample").isVisible()));
    check("focus returns to the opener", await opener.evaluate((el) => el === document.activeElement));

    // hospitals (client decision, 3 Dec 2026: Guangzhou, Shenzhen and Chengdu opened). The city tiles are tabs, one panel
    // per city; every card shows its strengths first; each hospital under “Also in this city” carries a source note
    const hosp = await page.evaluate(() => {
      const tabs = Array.from(document.querySelectorAll('#hospitals .cities[role="tablist"] > [role="tab"]'));
      const panels = Array.from(document.querySelectorAll("#hospitals .city-panel[role=tabpanel]"));
      const cards = Array.from(document.querySelectorAll("#hospitals .hcard"));
      const also = Array.from(document.querySelectorAll("#hospitals .also__item"));
      return {
        tabs: tabs.map((t) => t.dataset.city).join("|"),
        selected: tabs.filter((t) => t.getAttribute("aria-selected") === "true").map((t) => t.dataset.city).join("|"),
        visible: panels.filter((x) => !x.hidden).map((x) => x.id).join("|"),
        wired: tabs.every((t) => { const x = document.getElementById(t.getAttribute("aria-controls")); return x && x.getAttribute("aria-labelledby") === t.id; }),
        perPanel: panels.map((x) => x.querySelectorAll(".hcard").length).join(","),
        contact: cards.length === 7 && cards.every((c) => c.querySelector(".status").classList.contains("status--contact")),
        strengthsFirst: cards.every((c) => { const f = c.querySelector(".hcard__main > :first-child"); return f && f.classList.contains("hcard__strengths") && f.querySelectorAll("li").length > 0; }),
        also: also.length,
        alsoSourced: also.every((li) => !!li.querySelector(".also__text sup.fn a[href^='#src-']")),
        planned: !!document.querySelector("#planned-cities, #hospitals .status--planned"),
        // client decision (December 2026): no “public information only” or “we can’t help yet” notes in this section
        quiet: !/public information|can’t help you|not yet able|next cities we plan/i.test(document.getElementById("hospitals").textContent)
      };
    });
    check("six city tabs, in the client’s order", hosp.tabs === "beijing|shanghai|guangzhou|shenzhen|chengdu|jinan", hosp.tabs);
    check("Beijing is selected first, and only its panel shows", hosp.selected === "beijing" && hosp.visible === "hosp-panel-beijing", hosp.selected + " / " + hosp.visible);
    check("each city tab controls its own panel", hosp.wired);
    check("seven hospitals: one per city, two in Shanghai", hosp.perPanel === "1,2,1,1,1,1", hosp.perPanel);
    check("all seven are hospitals we can help you contact", hosp.contact);
    check("every card shows its strengths first", hosp.strengthsFirst);
    check("eight other hospitals under “Also in this city”, each with a source note", hosp.also === 8 && hosp.alsoSourced, String(hosp.also));
    check("no planned cities left", !hosp.planned);
    check("no “public information only” or “can’t help yet” notes", hosp.quiet);
    await page.locator("#hosp-tab-guangzhou").click();
    check("clicking Guangzhou shows its panel and hides Beijing’s", await page.locator("#hosp-panel-guangzhou").isVisible() &&
      !(await page.locator("#hosp-panel-beijing").isVisible()) && await page.locator("#hosp-tab-guangzhou").getAttribute("aria-selected") === "true");
    await page.locator("#hosp-tab-guangzhou").focus();
    await page.keyboard.press("ArrowRight");
    check("arrow key moves to Shenzhen", await page.locator("#hosp-tab-shenzhen").getAttribute("aria-selected") === "true" &&
      await page.locator("#hosp-panel-shenzhen").isVisible());
    await page.locator('#city-chooser input[value="beijing"]').check();
    const pick = await page.evaluate(() => ({
      sel: document.querySelector('#hospitals .cities [aria-selected="true"]').dataset.city,
      match: Array.from(document.querySelectorAll("#hospitals .city.is-match")).map((t) => t.dataset.city).join("|"),
      result: document.querySelector("[data-chooser-result]").textContent
    }));
    check("chooser: a second opinion points to Beijing and Chengdu, and opens Beijing", pick.sel === "beijing" && pick.match === "beijing|chengdu" &&
      /Beijing/.test(pick.result) && /Chengdu/.test(pick.result), JSON.stringify(pick));
    await page.locator('#city-chooser input[value="south"]').check();
    const pick2 = await page.evaluate(() => ({
      sel: document.querySelector('#hospitals .cities [aria-selected="true"]').dataset.city,
      match: Array.from(document.querySelectorAll("#hospitals .city.is-match")).map((t) => t.dataset.city).join("|")
    }));
    check("chooser: southern China points to Shenzhen and Guangzhou, and opens Shenzhen", pick2.sel === "shenzhen" && pick2.match === "guangzhou|shenzhen", JSON.stringify(pick2));
    // “With you”: six moments closing “why us”, right before the steps, each linking to a section on this page
    const wy = await page.evaluate(() => {
      const s = document.getElementById("with-you");
      if (!s) return null;
      const links = Array.from(s.querySelectorAll(".moment a.moment__more")).map((a) => a.getAttribute("href"));
      return { prev: s.previousElementSibling && s.previousElementSibling.id, next: s.nextElementSibling && s.nextElementSibling.id,
        n: s.querySelectorAll("ol.moments > li.moment").length, heads: s.querySelectorAll(".moment h3.moment__title").length,
        links: links.join(" "), ok: links.length === 6 && links.every((h) => h.charAt(0) === "#" && !!document.getElementById(h.slice(1))) };
    });
    check("‘With you’ closes ‘why us’ (after the team) and leads into the steps, with six moments",
      !!wy && wy.n === 6 && wy.heads === 6 && wy.prev === "team" && wy.next === "how-it-works", JSON.stringify(wy));
    // eight stages: get to know us, our service, why China, why us, the whole experience, your worries, the costs —
    // and only then the reader's own choice and the form (internal/INFORMATION_ARCHITECTURE.md)
    const flow = await page.evaluate(() => {
      const ids = Array.from(document.querySelectorAll("main > section[id]")).map((x) => x.id);
      const ch = document.getElementById("your-choices");
      const cards = Array.from(ch.querySelectorAll("a.choose__link")).map((a) => {
        const h = a.getAttribute("href"), pur = a.getAttribute("data-purpose");
        return { h, ok: pur ? h === "#contact" && !!document.querySelector('#f-purpose option[value="' + pur + '"]') : /^share\.html/.test(h) };
      });
      const more = Array.from(ch.querySelectorAll(".choose__more-list a")).map((a) => a.getAttribute("href") + (a.hasAttribute("data-open-sample") ? "+sample" : "") + (a.hasAttribute("data-action") ? "+meet" : ""));
      return { ids: ids.join(" "), cards, more: more.join(" "), heroLinks: document.querySelectorAll(".hero__main a").length,
        hero: document.querySelector(".hero__main a").getAttribute("href") };
    });
    check("eight stages, in order: who we are, our service, why China, why us, the experience, worries, costs, then the choice and the form",
      flow.ids === "if-youre-waiting about services on-your-own why-china waiting experience hospitals treatments right-for-you why-us team with-you how-it-works journey what-to-expect going-home concerns family if-things-go-wrong your-rights costs money packages faq your-choices contact sources", flow.ids);
    check("the choices: five, each opening the one-page summary or filling in the form's first question",
      flow.cards.length === 5 && flow.cards.every((l) => l.ok), JSON.stringify(flow.cards));
    check("…and three ways to look first: the sample estimate, the questions, a video call", flow.more === "#sample+sample #faq #contact+meet", flow.more);
    check("the hero offers one way in, to ‘About us’", flow.heroLinks === 1 && flow.hero === "#about", JSON.stringify(flow));
    // the new sections, in full
    const st = await page.evaluate(() => {
      const n = (sel) => document.querySelectorAll(sel).length;
      const resolves = (h) => h.charAt(0) === "#" ? !!document.getElementById(h.slice(1)) : /^(rights|complaints|privacy|share)\.html(#[\w-]+)?$/.test(h);
      const worryLinks = Array.from(document.querySelectorAll("#concerns .worry__more")).map((a) => a.getAttribute("href"));
      const whyLinks = Array.from(document.querySelectorAll("#why-us .why-card__more a")).map((a) => a.getAttribute("href"));
      const steps = Array.from(document.querySelectorAll("#how-it-works li.step")).map((li) => li.querySelectorAll(".step__role").length);
      return { problems: n("#about .problem"), values: n("#about .value"), mission: n("#about .mission"),
        cols: n("#services .scope__col"), notCol: n("#services .scope__col--not"),
        rows: n("#on-your-own .matrix__row"), cells: n("#on-your-own .matrix__cell"), same: n("#on-your-own .same li"),
        why: n("#why-us .why-card"), whyOk: whyLinks.length === 6 && whyLinks.every(resolves), track: !!document.querySelector("#why-us .tbf"),
        worries: n("#concerns .worry"), worryOk: worryLinks.length === 10 && worryLinks.every(resolves),
        steps: steps.length, roles: steps.every((k) => k >= 2), parts: n("#money .matrix--parts .matrix__row") };
    });
    check("‘Who we are’: five problems, our purpose, five principles", st.problems === 5 && st.mission === 1 && st.values === 5, JSON.stringify(st));
    check("‘What we do’: what we do, what we arrange, what isn't ours to do", st.cols === 3 && st.notCol === 1, JSON.stringify(st));
    check("‘On your own, or with us?’: seven rows, two answers each, and three things that don't change", st.rows === 7 && st.cells === 14 && st.same === 3, JSON.stringify(st));
    check("‘Why us’: six cards, each linking to its evidence; the experience card waits for real numbers", st.why === 6 && st.whyOk && st.track, JSON.stringify(st));
    check("‘Your worries’: ten answers, each linking to the detail", st.worries === 10 && st.worryOk, JSON.stringify(st));
    check("ten steps, each saying who does what", st.steps === 10 && st.roles, JSON.stringify(st));
    check("the five parts of the cost", st.parts === 5, JSON.stringify(st));
    // a comparison is a table on wide screens: the column names show once, the per-cell labels are for screen readers
    const mx = await page.evaluate(() => ({ head: getComputedStyle(document.querySelector("#on-your-own .matrix__head")).display,
      label: document.querySelector("#on-your-own .matrix__label").getBoundingClientRect().width }));
    check("comparison: column names shown once on wide screens", mx.head === "grid" && mx.label <= 1, JSON.stringify(mx));
    // a choice fills in the form's first question and goes to the form; nothing is sent
    await page.locator('#your-choices [data-purpose="hospital"]').click();
    // the page scrolls smoothly; wait for it to arrive
    await page.waitForFunction(() => Math.abs(document.getElementById("enquiry").getBoundingClientRect().top) < 300, null, { timeout: 4000 }).catch(() => {});
    const pur = await page.evaluate(() => ({ v: document.getElementById("f-purpose").value, note: !document.querySelector("[data-purpose-note]").hidden,
      formTop: Math.round(document.getElementById("enquiry").getBoundingClientRect().top) }));
    check("a choice fills in ‘What would you like us to help with first?’ and takes the reader to the form",
      pur.v === "hospital" && pur.note && pur.formTop >= -2 && pur.formTop < 300, JSON.stringify(pur));
    await page.locator("[data-reset-form]").evaluate((b) => b.click());
    check("starting again clears the note", await page.locator("[data-purpose-note]").isHidden());
    check("‘With you’: every moment links to a section on this page", !!wy && wy.ok, wy && wy.links);
    // real photos (config.js heroPhoto, sectionPhotos): decorative, loaded, labelled, and never behind any text.
    // The hero photo runs to the right edge of the window; the text column beside it stays on solid teal.
    const photoAt = async (sel) => {
      await page.locator(sel).scrollIntoViewIfNeeded();
      await page.waitForFunction((sel) => { const i = document.querySelector(sel + " img"); return !!i && i.complete && i.naturalWidth > 0; }, sel, { timeout: 8000 }).catch(() => {});
      return page.evaluate((sel) => {
        const v = document.querySelector(sel), img = v && v.querySelector("img"), lab = v && v.querySelector(".photo-label");
        const box = (e) => { const b = e.getBoundingClientRect(); return { l: b.left, t: b.top, r: b.right, b: b.bottom }; };
        const pic = v && box(v.querySelector("picture"));
        // text that overlaps the visible part of the photo (the first 40px of the photo are solid teal)
        const scope = v.closest("section"), over = [];
        scope.querySelectorAll("h1, h2, p, a, li").forEach((e) => {
          if (v.contains(e) || !e.textContent.trim()) return;
          const r = box(e);
          if (r.r > pic.l + 40 && r.l < pic.r && r.b > pic.t && r.t < pic.b - 1 && getComputedStyle(e).visibility !== "hidden") over.push(e.tagName + ":" + e.textContent.trim().slice(0, 30));
        });
        return { alt: img.getAttribute("alt"), hidden: v.getAttribute("aria-hidden"), loaded: img.complete && img.naturalWidth > 0, src: img.currentSrc.split("/").pop(),
          label: lab ? lab.textContent.trim() : "", labelIn: lab ? (box(lab).l >= pic.l && box(lab).r <= pic.r + 1 && box(lab).b <= pic.b + 1) : false,
          right: Math.round(pic.r), win: document.documentElement.clientWidth, over: over };
      }, sel);
    };
    const hp = await photoAt(".hero__visual--bg");
    check("hero: a real photo runs to the right edge of the window, decorative, loaded, labelled ‘Illustrative photo’, with no text over it",
      hp.alt === "" && hp.hidden === "true" && hp.loaded && /^corridor-/.test(hp.src) && hp.label === "Illustrative photo" && hp.labelIn && hp.right === hp.win && !hp.over.length, JSON.stringify(hp));
    check("hero: no line drawing, globe or clouds behind the photo", await page.locator(".hero__visual--art").count() === 0 &&
      await page.evaluate(() => getComputedStyle(document.querySelector(".hero__art")).display === "none" && getComputedStyle(document.querySelector(".hero"), "::before").display === "none"));
    for (const [id, file] of [["experience", "lab-glassware-"], ["treatments", "operating-room-"]]) {
      const sp = await photoAt("#" + id + " .sphoto__media");
      check("‘" + id + "’ opens with its heading on teal beside a real photo (decorative, loaded, labelled, no text over it)",
        sp.alt === "" && sp.hidden === "true" && sp.loaded && sp.src.indexOf(file) === 0 && sp.label === "Illustrative photo" && sp.labelIn && sp.right === sp.win && !sp.over.length &&
        await page.locator("#" + id + " .sphoto__panel #" + id + "-title").count() === 1, JSON.stringify(sp));
    }
    // framed photos beside the heading of five sections, alternating sides on wide screens (config.js sectionPhotos)
    for (const [id, file, left] of [["why-china", "shanghai-skyline-", true], ["waiting", "hourglass-", false], ["journey", "wing-clouds-", true],
      ["family", "tea-at-home-", false], ["going-home", "landing-dusk-", true]]) {
      const sp = await photoAt("#" + id + " .sidehead__media");
      const side = await page.evaluate((id) => {
        const m = document.querySelector("#" + id + " .sidehead__media").getBoundingClientRect(), h = document.getElementById(id + "-title").getBoundingClientRect();
        return { photoLeft: m.right <= h.left, photoRight: m.left >= h.right };
      }, id);
      check("‘" + id + "’ has a framed photo beside its heading, on the " + (left ? "left" : "right") + " (decorative, loaded, labelled, no text over it)",
        sp.alt === "" && sp.hidden === "true" && sp.loaded && sp.src.indexOf(file) === 0 && sp.label === "Illustrative photo" && sp.labelIn && !sp.over.length &&
        (left ? side.photoLeft : side.photoRight) && await page.locator("#" + id + " .sidehead #" + id + "-title").count() === 1, JSON.stringify([sp, side]));
    }
    check("footer names the photographers", /Photos on Unsplash by Arturo Esparza, Hans Reniers, Arseny Togulev, Road Trip with Raj, Aron Visuals, Lee Robinson, Jen P\., Marius Dumitrascu and Álvaro Serrano\./.test(await page.locator(".footer__credit").innerText()));
    // the scanner scene in the top margin of ‘what to expect’ (wide screens only), ending above the section head
    const scenes = await page.evaluate(() => [["what-to-expect", "hospital-imaging.svg"]].map(([id, file]) => {
      const sec = document.getElementById(id), cs = getComputedStyle(sec, "::after");
      const bottom = parseFloat(cs.top) + parseFloat(cs.height), head = sec.querySelector(".section__head").getBoundingClientRect().top - sec.getBoundingClientRect().top;
      return id + ":" + (cs.backgroundImage.indexOf(file) !== -1 && cs.display === "block" && bottom <= head - 12 ? "ok" : cs.display + " " + cs.backgroundImage.slice(-40) + " ends " + bottom + ", head " + head);
    }));
    check("the hospital scene is drawn in the top margin of ‘what to expect’, above the heading", scenes.every((x) => /:ok$/.test(x)), scenes.join(" | "));

    // form: what is asked, and what is required
    check("form is in three numbered groups", (await page.locator("#enquiry .enquiry__group-title").allInnerTexts()).map((t) => t.replace(/\s+/g, " ").trim()).join(" | ") ===
      "1 About you | 2 Your treatment and trip | 3 Services and preferences");
    check("city options are the client’s list", (await optionTexts(page, "f-destination")).join("|") === "Beijing|Shanghai|Guangzhou|Shenzhen|Chengdu|Jinan");
    check("language options are each written in their own language",
      (await optionTexts(page, "f-language")).join("|") === "English|Deutsch|Français|Русский|中文" && await page.$eval('#f-language option[value="ru"]', (o) => o.lang) === "ru" &&
      await page.$eval('#f-language option[value="zh"]', (o) => o.lang) === "zh");
    check("planned stay options", (await optionTexts(page, "f-stay")).join("|") === "Up to 1 week|1–2 weeks|2–4 weeks|More than 1 month");
    check("six services to choose from, with the 'requests, not bookings' note",
      (await boxTexts(page, "services")).length === 6 && /requests, not bookings/.test(await page.locator("#f-services .field__note").innerText()));
    check("the optional questions say so", await page.evaluate(() => ["purpose", "language", "records", "destination", "stay", "budget"].every((k) => {
      const s = document.getElementById("f-" + k);
      return !s.required && /\(optional\)$/.test(document.querySelector('label[for="f-' + k + '"]').textContent.trim());
    })) && /\(optional\)$/.test((await page.locator("#f-services legend").innerText()).trim()));
    // form validation
    await page.locator("#enquiry button[type=submit]").click();
    check("empty form shows the error summary", await page.locator(".form-errors").isVisible());
    const listed = (await page.locator(".form-errors li").allInnerTexts()).join(" | ");
    check("only the five required questions are listed, in page order", listed ===
      "Where do you live? | How would you like us to reply? | What would you like help with? | When are you hoping to travel? | Party size", listed);
    check("companion age is hidden until someone travels with the patient", await page.locator("#f-companions").isHidden());
    await page.selectOption("#f-country", "Germany");
    check("answering a question takes it off the error list", !(await page.locator(".form-errors").innerText()).includes("Where do you live?"));
    await page.selectOption("#f-need", { index: 2 });
    await page.selectOption("#f-when", { index: 2 });
    await page.selectOption("#f-reply", "email");
    await page.locator("#enquiry button[type=submit]").click();
    check("party size is required", (await page.locator(".form-errors").innerText()).includes("Party size"));
    await page.selectOption("#f-party", "2");
    check("companion age appears for 2 or more people", await page.locator("#f-companions").isVisible());
    await page.locator('input[name="companions"][value="children"]').check();
    await page.selectOption("#f-language", "de");
    await page.selectOption("#f-destination", "chengdu");
    await page.selectOption("#f-stay", "2-4w");
    await page.selectOption("#f-purpose", "hospital");
    await page.selectOption("#f-records", "some");
    await page.selectOption("#f-budget", "10k-30k");
    await page.locator('input[name="services"][value="airport"]').check();
    await page.locator('input[name="services"][value="visa-letter"]').check();
    await page.locator('input[name="prefs"][value="vegetarian"]').check();
    await page.locator('input[name="prefs"][value="child-friendly"]').check();
    await page.locator("#enquiry button[type=submit]").click();
    const summary = await page.locator("#enquiry-text").inputValue();
    check("form builds an English summary", /I live in: Germany/.test(summary) && /haven’t included any medical records/.test(summary), flat(summary));
    check("summary includes party size, companion age and preferences (as wishes)",
      /Party size: 2 people/.test(summary) && /Travelling with me: Children under 18/.test(summary) &&
      /Preferences, if possible: Vegetarian, Child-friendly arrangements/.test(summary) && /wishes, to be confirmed/.test(summary), flat(summary));
    check("summary includes language, city, planned stay and services (as requests)",
      /Preferred language: Deutsch/.test(summary) && /Preferred city in China: Chengdu/.test(summary) && /Planned stay: 2–4 weeks/.test(summary) &&
      /Services I’d like: Airport pick-up, Help with the visa invitation letter/.test(summary) && /confirm which of these services you can arrange/.test(summary), flat(summary));
    check("summary includes what to help with first, which records (roughly) and a rough budget",
      /I’d like help first with: Which hospital might suit me/.test(summary) && /Medical records I have: Some records/.test(summary) &&
      /Rough budget \(pounds or euros\): 10,000–30,000/.test(summary), flat(summary));
    const order = ["I’d like help first with", "I live in", "Preferred language", "I’d like help with", "Medical records I have", "Preferred city",
      "I’m hoping to travel", "Planned stay", "Rough budget", "Party size", "Travelling with me", "Services I’d like", "Preferences", "Please reply by"].map((k) => summary.indexOf("• " + k));
    check("summary lines come in a sensible order", order.every((n, i) => n > 0 && (i === 0 || n > order[i - 1])), order.join(","));
    check("preferences carry the 'wishes, not promises' note", /wishes, not services/.test(await page.locator("#f-prefs .field__note").innerText()));
    await page.selectOption("#f-party", "1");
    check("companion age hides again for 'Just me'", await page.locator("#f-companions").isHidden());
    await page.locator("#enquiry button[type=submit]").click();
    const solo = await page.locator("#enquiry-text").inputValue();
    check("'Just me' summary leaves out companion ages", /Party size: Just me/.test(solo) && !/Travelling with me/.test(solo), flat(solo));
    // only the required questions answered: nothing optional may appear
    await page.locator("[data-reset-form]").click();
    await page.selectOption("#f-country", "France");
    await page.selectOption("#f-reply", "whatsapp");
    await page.selectOption("#f-need", { index: 1 });
    await page.selectOption("#f-when", { index: 1 });
    await page.selectOption("#f-party", "1");
    await page.locator("#enquiry button[type=submit]").click();
    const minimal = await page.locator("#enquiry-text").inputValue();
    check("optional questions left blank are left out of the message",
      /I live in: France/.test(minimal) && !/help first|records I have|Rough budget|Preferred language|Preferred city|Planned stay|Services I’d like|Preferences|these services/.test(minimal), flat(minimal));
    const warn = await page.locator("#enquiry .warn").innerText();
    check("form shows 'Do not enter sensitive medical records here'", warn.includes("Do not enter sensitive medical records here"));
    // rights band
    check("home has the 9-item rights summary", await page.locator("#your-rights .right").count() === 9);
    const storage = await page.evaluate(() => window.__storageCalls.length);
    check("no storage used after interactions", storage === 0, String(storage));
    check("no console errors after interactions", errors.length === 0, errors.join(" | "));
    await page.close();
  }

  // ---------- the rights, complaints and privacy pages state their status: a draft, not yet in force ----------
  for (const q of ["", "?lang=zh-CN"]) {
    for (const pg of ["rights.html", "complaints.html", "privacy.html"]) {
      const { page } = await openPage(desktop, pg + q);
      const t = (await page.locator(".sp-hero .doc-status").innerText()).replace(/\s+/g, " ").trim();
      check((q ? "中文: " : "") + pg + " shows its document status — a draft, not yet in force",
        q ? /^文件状态 ?供法律审阅的草稿，尚未生效。/.test(t) : /^Document status ?Draft for legal review — not yet in force\./i.test(t), t);
      await page.close();
    }
  }
  // ---------- the policy pages: a framed photo beside the title on wide screens, none on a phone ----------
  const narrow = await browser.newContext({ viewport: { width: 390, height: 844 } });
  for (const pg of ["rights.html", "complaints.html", "privacy.html", "share.html"]) {
    const { page } = await openPage(desktop, pg);
    await page.waitForFunction(() => { const i = document.querySelector(".sp-hero__media img"); return !!i && i.complete && i.naturalWidth > 0; }, null, { timeout: 8000 }).catch(() => {});
    const r = await page.evaluate(() => {
      const v = document.querySelector(".sp-hero__media"), img = v && v.querySelector("img"), lab = v && v.querySelector(".photo-label");
      if (!v) return null;
      const pic = v.querySelector("picture").getBoundingClientRect(), over = [];
      document.querySelectorAll(".sp-hero h1, .sp-hero p, .sp-hero a, .sp-hero li, .sp-hero button").forEach((e) => {
        if (v.contains(e) || !e.textContent.trim()) return;
        const b = e.getBoundingClientRect();
        if (b.right > pic.left && b.left < pic.right && b.bottom > pic.top && b.top < pic.bottom) over.push(e.tagName + ":" + e.textContent.trim().slice(0, 30));
      });
      const hills = parseFloat(getComputedStyle(document.querySelector(".sp-hero"), "::before").height), band = document.querySelector(".sp-hero").getBoundingClientRect();
      return { alt: img.getAttribute("alt"), hidden: v.getAttribute("aria-hidden"), loaded: img.complete && img.naturalWidth > 0, src: img.currentSrc.split("/").pop(),
        label: lab ? lab.textContent.trim() : "", over: over, clearOfHills: pic.bottom <= band.bottom - hills };
    });
    check(pg + ": a framed photo beside the title (decorative, loaded, labelled, no text over it, above the hills)",
      !!r && r.alt === "" && r.hidden === "true" && r.loaded && /^pen-paper-/.test(r.src) && r.label === "Illustrative photo" && !r.over.length && r.clearOfHills, JSON.stringify(r));
    await page.close();
    const m = await openPage(narrow, pg);
    check(pg + ": no photo in the title band on a phone", !(await m.page.locator(".sp-hero__media").isVisible()));
    await m.page.close();
  }
  await narrow.close();

  // ---------- the Chinese form writes a Chinese message ----------
  {
    const { page, errors } = await openPage(desktop, "index.html?lang=zh-CN");
    check("中文: city options", (await optionTexts(page, "f-destination")).join("|") === "北京|上海|广州|深圳|成都|济南");
    check("中文: language names stay in their own language", (await optionTexts(page, "f-language")).join("|") === "English|Deutsch|Français|Русский|中文");
    check("中文: six city tabs", (await page.locator("#hospitals .city__name").allInnerTexts()).map((t) => t.trim()).join("|") === "北京|上海|广州|深圳|成都|济南");
    check("中文: every card’s strengths are headed 优势", (await page.locator("#hospitals .hcard__strengths .hcard__label").allTextContents()).every((t) => t.trim() === "优势") &&
      await page.locator("#hospitals .hcard__strengths").count() === 7);
    check("中文: ‘With you’ has its title and six moments", (await page.locator("#with-you-title").innerText()).trim() === "每一步，您都不是一个人" &&
      await page.locator("#with-you .moment").count() === 6);
    const zhLabels = (await page.locator(".photo-label").allInnerTexts()).map((t) => t.trim());
    check("中文: every photo is labelled 示意图 (8 photos)", zhLabels.length === 8 && zhLabels.every((t) => t === "示意图"), zhLabels.join("|"));
    check("中文: footer names the photographers", /照片：Arturo Esparza、Hans Reniers、Arseny Togulev、Road Trip with Raj、Aron Visuals、Lee Robinson、Jen P\.、Marius Dumitrascu、Álvaro Serrano，来自 Unsplash。/.test(await page.locator(".footer__credit").innerText()));
    const ver = await page.locator(".verify").innerText();
    check("中文: the ‘verify first’ card is all in Chinese (apart from the [TO BE FILLED] markers)",
      /注册地/.test(ver) && /无需注册/.test(ver) && !/registered in|Available now|Our complaints procedure|Our staff standards/.test(ver), ver.slice(0, 120));
    check("中文: planned stay options", (await optionTexts(page, "f-stay")).join("|") === "1周以内|1–2周|2–4周|1个月以上");
    check("中文: services", (await boxTexts(page, "services")).join("|") === "接机|陪诊 + 医疗翻译|住院陪护|酒店与用车|签证邀请协助|回国远程随访");
    const lab = (await page.locator('label[for="f-language"]').innerText()).trim();
    check("中文: optional questions end in a full-width “（选填）”", lab === "服务语言（选填）", lab);
    await page.selectOption("#f-country", { index: 3 });
    await page.selectOption("#f-language", "de");
    await page.selectOption("#f-reply", "email");
    await page.selectOption("#f-need", { index: 2 });
    await page.selectOption("#f-destination", "chengdu");
    await page.selectOption("#f-when", { index: 2 });
    await page.selectOption("#f-stay", "1-2w");
    await page.selectOption("#f-party", "2");
    await page.locator('input[name="companions"][value="adults"]').check();
    await page.locator('input[name="services"][value="airport"]').check();
    await page.locator('input[name="services"][value="appointments"]').check();
    await page.locator('input[name="prefs"][value="halal"]').check();
    await page.locator("#enquiry button[type=submit]").click();
    const s = await page.locator("#enquiry-text").inputValue();
    check("中文: the message is written in Chinese, with “：” and “、”",
      /• 我住在：德国/.test(s) && /• 服务语言：Deutsch/.test(s) && /• 意向城市：成都/.test(s) && /• 计划停留：1–2周/.test(s) &&
      /• 需要的陪伴服务：接机、陪诊 \+ 医疗翻译/.test(s) && /• 同行人员：成年人 18–64岁/.test(s) && /我理解以上服务需要你们先确认/.test(s) &&
      /我理解以上偏好只是希望/.test(s) && !/\b(I|the|you|and|to)\b/.test(s), flat(s));
    check("中文: no console errors after filling the form", errors.length === 0, errors.join(" | "));
    await page.close();
  }

  // ---------- language switch ----------
  {
    const { page, errors } = await openPage(desktop, "index.html");
    const zhLink = page.locator('.top-bar .lang-switch a[hreflang="zh-CN"]');
    check("English pages offer 中文 in the top bar and the footer",
      await zhLink.count() === 1 && (await zhLink.innerText()).trim() === "中文" && await page.locator('.footer__lang a[hreflang="zh-CN"]').count() === 1);
    await page.locator('.seg__opt:has(input[value="eu"])').click();
    await zhLink.click();
    await page.waitForURL(/lang=zh-CN/);
    await page.waitForSelector("body.is-ready");
    const u = new URL(page.url());
    check("switching language keeps the page and the region",
      /\/index\.html$/.test(u.pathname) && u.searchParams.get("lang") === "zh-CN" && u.searchParams.get("region") === "eu", page.url());
    check("the Chinese page keeps the € prices", (await page.locator('[data-slot="costTable"]').innerText()).includes("€"));
    const enHref = await page.locator('.top-bar .lang-switch a[hreflang="en-GB"]').getAttribute("href");
    check("the link back to English drops ?lang but keeps the region", /^index\.html\?region=eu/.test(enHref) && !/lang=/.test(enHref), enHref);
    const current = await page.locator(".top-bar .lang-switch [aria-current]").innerText();
    check("the current language is marked, not linked", current.trim() === "中文", current);
    const sub = await page.locator('a[href^="rights.html"]').first().getAttribute("href");
    check("links to other pages keep ?lang=zh-CN", /^rights\.html\?lang=zh-CN/.test(sub), sub);
    check("no console errors while switching", errors.length === 0, errors.join(" | "));
    await page.close();
    const r = await openPage(desktop, "rights.html?lang=zh-CN#emergencies");
    const back = await r.page.locator('.top-bar .lang-switch a[hreflang="en-GB"]').getAttribute("href");
    check("sub-pages switch language on the same page", /^rights\.html/.test(back), back);
    await r.page.close();
    // on a phone the menu offers the languages too, from anywhere on the page, and the reader stays in the same section
    const ph = await browser.newContext({ ...devices["iPhone 13"] });
    const m = await openPage(ph, "index.html");
    // jump straight there (the site scrolls smoothly, which a test shouldn't wait for)
    await m.page.evaluate(() => document.getElementById("costs").scrollIntoView({ behavior: "instant" }));
    await m.page.waitForTimeout(150);
    await m.page.locator(".nav-toggle").click();
    const menuZh = m.page.locator('#site-nav .site-nav__lang-list a[hreflang="zh-CN"]');
    check("phone menu offers 中文", await menuZh.isVisible());
    await menuZh.click();
    await m.page.waitForURL(/lang=zh-CN/);
    await m.page.waitForSelector("body.is-ready");
    check("switching from the menu keeps the section", new URL(m.page.url()).hash === "#costs", m.page.url());
    await m.page.waitForTimeout(400);
    const top = await m.page.evaluate(() => document.getElementById("costs").getBoundingClientRect().top);
    check("the Chinese page opens at that section", top >= 0 && top < 200, String(top));
    check("no console errors switching on a phone", m.errors.length === 0, m.errors.join(" | "));
    await ph.close();
  }

  // ---------- deep links ----------
  {
    const { page } = await openPage(desktop, "index.html#faq-serious");
    await page.waitForTimeout(300);
    check("deep link opens the right FAQ tab and question", await page.locator("#faq-serious").evaluate((d) => d.open) &&
      await page.locator("#faq-tab-visas").getAttribute("aria-selected") === "true");
    await page.close();
    const r = await openPage(desktop, "rights.html#emergencies");
    await r.page.waitForTimeout(300);
    const y = await r.page.evaluate(() => document.getElementById("emergencies").getBoundingClientRect().top);
    check("rights.html#emergencies scrolls to the section", y >= 0 && y < 200, String(y));
    check("rights page shows four emergency levels", await r.page.locator(".level").count() === 4);
    const sampleHref = await r.page.locator('#money a:has-text("See a sample budget")').getAttribute("href");
    check("sample link on sub-page points back to the home modal", sampleHref === "index.html#sample", sampleHref);
    await r.page.close();
    const s = await openPage(desktop, "index.html#sample");
    await s.page.waitForTimeout(200);
    check("index.html#sample opens the modal on load", await s.page.locator("#sample").isVisible());
    await s.page.close();
  }

  // ---------- phone, both languages ----------
  const phone = await browser.newContext({ ...devices["iPhone 13"] });
  for (const L of LANGS) {
    for (const p of PAGES) {
      const { page, errors } = await openPage(phone, p + L.q);
      const name = "phone: " + p + L.tag;
      const h = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      check(name + " has no horizontal scroll", h <= 0, String(h));
      check(name + " no console errors", errors.length === 0, errors.join(" | "));
      const small = await page.evaluate(() => {
        const bad = [];
        document.querySelectorAll("body *").forEach((el) => {
          if (!el.childNodes.length || el.closest(".sr-only,sup,.fn")) return;
          const hasText = Array.from(el.childNodes).some((n) => n.nodeType === 3 && n.textContent.trim());
          if (!hasText) return;
          const fs = parseFloat(getComputedStyle(el).fontSize);
          if (fs < 15.9 && el.offsetParent !== null) bad.push(el.tagName + "." + el.className + " " + fs);
        });
        return bad.slice(0, 5);
      });
      check(name + " no visible text under 16px", small.length === 0, small.join(", "));
      if (p === "index.html") {
        await page.locator(".nav-toggle").click();
        check(name + " menu opens", await page.locator("#site-nav").isVisible());
        await page.locator(".nav-toggle").click();
        const tooSmall = await page.evaluate(() => Array.from(document.querySelectorAll(".btn, .tab, .dock__btn, .qa__q, .choice, .lang-switch a, .footer__lang-list a, .check"))
          .filter((el) => el.offsetParent !== null && el.getBoundingClientRect().height < 44).map((el) => el.className + " " + el.getBoundingClientRect().height).slice(0, 5));
        check(name + " tap targets at least 44px", tooSmall.length === 0, tooSmall.join(", "));
      }
      await page.close();
    }
  }

  await browser.close();
  if (server) server.close();
  const failed = results.filter((r) => !r.ok);
  for (const r of results) console.log((r.ok ? "PASS " : "FAIL ") + r.name + (r.info && !r.ok ? "  :: " + r.info : ""));
  console.log("\n" + (results.length - failed.length) + " passed, " + failed.length + " failed");
  process.exit(failed.length ? 1 : 0);
})();
