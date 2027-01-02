const assert = require("node:assert/strict");
const { chromium } = require("../.local/browser/node_modules/playwright");
const origin = process.env.TEST_ORIGIN || "http://127.0.0.1:3193";
const widths = (process.env.TEST_WIDTHS || "390,1440").split(",").map(Number);
assert.match(origin, /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/);
(async () => {
  const { default: binary } = await import("../.local/browser/node_modules/@sparticuz/chromium/build/index.js");
  const browser = await chromium.launch({ executablePath: await binary.executablePath(), args: binary.args.filter(a => a !== "--disable-web-security") });
  const paths = new Set(["/", "/reviews"]), failures = [];
  try {
    for (const width of widths) {
      const page = await browser.newPage({ viewport: {width, height:844}, reducedMotion:"reduce" });
      for (const path of paths) {
        const errors = [];
        const onError = e => errors.push(e.message);
        page.on("pageerror", onError);
        try {
          const response = await page.goto(origin + path, {waitUntil:"domcontentloaded"});
          assert.equal(response.status(), 200);
          await page.locator("main h1").waitFor();
          await page.evaluate(() => document.fonts.ready);
          const discovered = await page.locator("a[href]").evaluateAll(links => links.map(a => {
            const url = new URL(a.href);
            return url.origin === location.origin && !url.pathname.startsWith("/_next") && !url.pathname.includes(".") ? url.pathname : "";
          }).filter(Boolean));
          for (const link of discovered) paths.add(link);
          await page.addScriptTag({ path: require.resolve("../.local/browser/node_modules/axe-core/axe.min.js") });
          const issues = await page.evaluate(async () => {
            const result = await axe.run({ runOnly:{ type:"tag", values:["wcag2a","wcag2aa","wcag21a","wcag21aa"] } });
            return result.violations.map(v => ({id:v.id, elements:v.nodes.map(n => ({target:n.target, summary:n.failureSummary}))}));
          });
          const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
          if (issues.length || overflow > 1 || errors.length) failures.push({width,path,issues,overflow,errors});
        } catch(e) { failures.push({width,path,error:e.message}); }
        finally { page.off("pageerror",onError); }
      }
      await page.close();
      console.log(width + "px: " + paths.size + " routes examined; failures so far " + failures.length);
    }
    console.log(JSON.stringify(failures,null,2));
    assert.equal(paths.size, Number(process.env.EXPECTED_PAGES || 65), "full route coverage");
    assert.deepEqual(failures, [], "no automated accessibility, overflow, or runtime failures");
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exit(1); });
