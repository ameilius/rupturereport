#!/usr/bin/env node
// Mobile/desktop overflow audit: document scrollWidth must equal the viewport (390 and 1440) on key pages of both
// leagues, pages must return the expected HTTP status (404 for the not-found probes, 200 otherwise), and must not
// log console errors. Needs Playwright + Chromium (CI installs them; not a project dep).
//   npx -y -p playwright@1 node scripts/audit/overflow-check.mjs [--site URL]   (or set PW_CHROMIUM=/path/to/chrome)
const i = process.argv.indexOf("--site");
const SITE = (i > 0 ? process.argv[i + 1] : process.env.SITE ?? "https://rupturereport.com").replace(/\/$/, "");
let chromium;
try { ({ chromium } = await import("playwright")); } catch {
  const { createRequire } = await import("node:module");
  ({ chromium } = createRequire(process.cwd() + "/")("playwright"));
}
const sm = await (await fetch(`${SITE}/sitemap.xml`, { headers: { "User-Agent": "Mozilla/5.0 RuptureReport-audit" } })).text();
const all = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(SITE, "") || "/");
const pick = (re) => all.find((p) => re.test(p));
const paths = [...new Set(["/", "/players", "/stats", "/nba", "/nba/players", "/nba/stats", "/contact", "/terms", "/privacy", "/about",
  pick(/^\/players\/[^/]+$/), pick(/^\/nba\/players\/[^/]+$/), "/this-page-does-not-exist", "/nba/not-a-season", "/not-a-file.txt"].filter(Boolean))];
const NOT_FOUND = new Set(["/this-page-does-not-exist", "/nba/not-a-season", "/not-a-file.txt"]);
// Never request ads from the audit (invalid traffic); the loader also skips this UA.
const AD_HOSTS = /googlesyndication\.com|doubleclick\.net|adservice\.google\.|fundingchoicesmessages\.google\.com|adtrafficquality\.google/;
const browser = await chromium.launch(process.env.PW_CHROMIUM ? { executablePath: process.env.PW_CHROMIUM } : {});
const fails = [];
for (const w of [390, 1440]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: 900 }, userAgent: "Mozilla/5.0 (RuptureReport-audit) Chrome" });
  await ctx.route((url) => AD_HOSTS.test(url.hostname), (route) => route.abort());
  for (const p of paths) {
    const page = await ctx.newPage();
    const errs = [];
    page.on("console", (m) => {
      if (m.type() !== "error" || /Failed to load resource/.test(m.text())) return;
      // Cloudflare Turnstile's own iframe logs these diagnostic messages to automated browsers.
      // Ignore only those exact messages, only on /contact, and only when they come from Cloudflare.
      const text = m.text();
      const source = m.location()?.url || "";
      const turnstileNoise = p === "/contact"
        && /^https:\/\/challenges\.cloudflare\.com\//.test(source)
        && /^%c(?:d|o) font-size:0;color:transparent (?:NaN|\{\})$/.test(text);
      if (!turnstileNoise) errs.push(text);
    });
    page.on("pageerror", (e) => errs.push(String(e)));
    let ok = false, status = 0;
    for (let t = 0; t < 3 && !ok; t++) {
      try { status = (await page.goto(SITE + p, { waitUntil: "networkidle", timeout: 45000 }))?.status() ?? 0; ok = true; } catch (e) { if (t === 2) fails.push(`${p} @${w}: load failed ${e.message}`); }
    }
    if (ok) {
      await page.waitForTimeout(800);
      const want = NOT_FOUND.has(p) ? 404 : 200;
      const badStatus = status !== want;
      if (badStatus) fails.push(`${p} @${w}: HTTP ${status}, expected ${want}`);
      const sw = await page.evaluate(() => document.documentElement.scrollWidth);
      if (sw > w) fails.push(`${p} @${w}: scrollWidth ${sw} > ${w} (horizontal overflow)`);
      if (errs.length) fails.push(`${p} @${w}: console errors: ${errs.slice(0, 2).join(" | ")}`);
      console.log(`  ${badStatus || sw > w || errs.length ? "FAIL" : "ok  "} ${p} @${w} HTTP ${status} scrollWidth=${sw}`);
    }
    await page.close();
  }
  await ctx.close();
}
await browser.close();
console.log(`Overflow audit: ${paths.length} pages x 2 widths, ${fails.length} problem(s)`);
for (const f of fails) console.log(`  FAIL ${f}`);
process.exit(fails.length ? 1 : 0);
