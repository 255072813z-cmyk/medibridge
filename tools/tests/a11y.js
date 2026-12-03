// Accessibility check with axe-core (WCAG 2.0/2.1/2.2 A and AA, plus best practice), in English and in Chinese.
// Usage: node a11y.js [baseUrl]   — without a URL it starts its own local server.
// bypassCSP is used only here, because the site's CSP (correctly) blocks injected scripts.
const { chromium, devices } = require("playwright");
const fs = require("fs");
const axeSrc = fs.readFileSync(require.resolve("axe-core/axe.min.js"), "utf8");
const TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"];
const PAGES = ["index.html", "rights.html", "complaints.html", "share.html", "privacy.html"];
const LANGS = [["", ""], ["?lang=zh-CN", " [中文]"]];

async function audit(page, scope) {
  await page.addScriptTag({ content: axeSrc });
  return page.evaluate(async ({ scope, tags }) => {
    const res = await axe.run(scope || document, { runOnly: { type: "tag", values: tags } });
    return res.violations.map((v) => ({ id: v.id, impact: v.impact, n: v.nodes.length, help: v.help,
      sample: v.nodes.slice(0, 2).map((n) => n.target.join(" ") + " :: " + (n.failureSummary || "").split("\n").slice(0, 2).join(" ")) }));
  }, { scope, tags: TAGS });
}
function report(label, r) {
  console.log(label + ": " + (r.length ? r.length + " issue type(s)" : "no issues"));
  r.forEach((v) => console.log("   - [" + v.impact + "] " + v.id + " x" + v.n + ": " + v.help + "\n       " + v.sample.join("\n       ")));
  return r.length;
}

(async () => {
  let BASE = process.argv[2], server = null;
  if (!BASE) { server = await require("./serve").start(); BASE = server.url; }
  const b = await chromium.launch();
  let total = 0;
  for (const [device, ctxOpts] of [["desktop", { viewport: { width: 1280, height: 900 }, bypassCSP: true }], ["phone  ", { ...devices["iPhone 13"], bypassCSP: true }]]) {
    const ctx = await b.newContext(ctxOpts);
    for (const [q, tag] of LANGS) {
      for (const f of PAGES) {
        const p = await ctx.newPage();
        await p.goto(BASE + f + q);
        await p.waitForSelector("body.is-ready");
        // open every accordion so hidden content is audited too
        await p.evaluate(() => document.querySelectorAll("details").forEach((d) => (d.open = true)));
        total += report(device + " " + f + tag, await audit(p));
        await p.close();
      }
      // the phone menu, open (it holds the language versions too)
      if (device !== "desktop") {
        const p = await ctx.newPage();
        await p.goto(BASE + "index.html" + q);
        await p.waitForSelector("body.is-ready");
        await p.locator(".nav-toggle").click();
        total += report("phone   menu open" + tag, await audit(p, ".site-header"));
        await p.close();
      }
    }
    await ctx.close();
  }
  const ctx = await b.newContext({ viewport: { width: 1280, height: 900 }, bypassCSP: true });
  // the modal, open
  const p = await ctx.newPage();
  await p.goto(BASE + "index.html#sample");
  await p.waitForSelector("body.is-ready");
  await p.waitForTimeout(200);
  total += report("modal", await audit(p, "#sample"));
  // the enquiry form with the companion-age group showing and the error summary listed
  for (const [q, tag] of LANGS) {
    const p2 = await ctx.newPage();
    await p2.goto(BASE + "index.html" + q + "#contact");
    await p2.waitForSelector("body.is-ready");
    await p2.selectOption("#f-party", "3");
    await p2.locator("#enquiry button[type=submit]").click();
    total += report("form (all groups shown, errors listed)" + tag, await audit(p2, "#contact"));
    await p2.close();
  }
  // every city's hospitals: the city tiles are tabs and only the selected city's panel shows, so audit each in turn
  for (const [q, tag] of LANGS) {
    const p3 = await ctx.newPage();
    await p3.goto(BASE + "index.html" + q);
    await p3.waitForSelector("body.is-ready");
    const ids = await p3.$$eval('#hospitals [role="tab"]', (ts) => ts.map((t) => t.id));
    for (const id of ids.slice(1)) {
      await p3.click("#" + id);
      await p3.waitForTimeout(350); // let border and shadow transitions settle
      await p3.evaluate(() => document.querySelectorAll("#hospitals details").forEach((d) => (d.open = true)));
      total += report("hospitals: " + id.replace("hosp-tab-", "") + tag, await audit(p3, "#hospitals"));
    }
    await p3.close();
  }
  await b.close();
  if (server) server.close();
  process.exit(total ? 1 : 0);
})();
