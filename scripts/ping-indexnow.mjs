#!/usr/bin/env node
// Post recently updated URLs (lastmod within 7 days) + core hub pages to IndexNow after deploy.
// Non-fatal by design: external IndexNow blips print a warning and exit 0.

const SITE = (process.env.SITE || "https://rupturereport.com").replace(/\/+$/, "");
const HOST = new URL(SITE).host;
const KEY = "c67a44f7fac4e5b7a7e58420b9c4c2ac";
const KEY_LOCATION = `${SITE}/${KEY}.txt`;
const WINDOW_MS = 7 * 24 * 60 * 60 * 1000;

const CORE_PATHS = [
  "",
  "/nba",
  "/players",
  "/nba/players",
  "/stats",
  "/nba/stats",
  "/changelog",
  "/guides",
];

async function main() {
  const res = await fetch(`${SITE}/sitemap.xml`, {
    headers: { "User-Agent": "Mozilla/5.0 RR-indexnow" },
  });
  if (!res.ok) {
    console.warn(`IndexNow skipped: sitemap fetch returned HTTP ${res.status}`);
    return;
  }
  const xml = await res.text();
  const cutoff = Date.now() - WINDOW_MS;
  const urls = new Set(CORE_PATHS.map((p) => `${SITE}${p}`));

  const blocks = xml.match(/<url>[\s\S]*?<\/url>/g) || [];
  for (const block of blocks) {
    const loc = block.match(/<loc>([^<]+)<\/loc>/)?.[1]?.trim();
    const lastmod = block.match(/<lastmod>([^<]+)<\/lastmod>/)?.[1]?.trim();
    if (!loc || !lastmod) continue;
    const ts = Date.parse(lastmod);
    if (!Number.isNaN(ts) && ts >= cutoff) {
      urls.add(loc);
    }
  }

  const urlList = [...urls];
  console.log(`IndexNow: submitting ${urlList.length} URL(s) for ${HOST}`);
  for (const u of urlList) console.log(`  - ${u}`);

  // Shared endpoint forwards to all IndexNow engines; Bing direct makes submissions show in Bing Webmaster Tools.
  const ENDPOINTS = ["https://api.indexnow.org/IndexNow", "https://www.bing.com/indexnow"];
  const payload = JSON.stringify({ host: HOST, key: KEY, keyLocation: KEY_LOCATION, urlList });
  for (const endpoint of ENDPOINTS) {
    try {
      const post = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json; charset=utf-8" },
        body: payload,
      });
      const body = (await post.text()).trim();
      console.log(`IndexNow ${endpoint} HTTP ${post.status}${body ? `: ${body.slice(0, 200)}` : ""}`);
      if (post.status !== 200 && post.status !== 202) {
        console.warn(`IndexNow non-success status ${post.status} from ${endpoint} (non-fatal)`);
      }
    } catch (err) {
      console.warn(`IndexNow error from ${endpoint} (non-fatal): ${err?.message || err}`);
    }
  }
}

main().catch((err) => {
  console.warn(`IndexNow error (non-fatal): ${err?.message || err}`);
});
