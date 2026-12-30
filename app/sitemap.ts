import type { MetadataRoute } from "next";
import { connection } from "next/server";
import { getAllPlayerSlugs } from "@/lib/players";
import { getSeasonInfo } from "@/lib/seasons";
import { playerPath, seasonLabel } from "@/lib/leagues";
import { ARTICLES, articlePath, GUIDES_PATH } from "@/lib/articles";
import { CHANGELOG } from "@/lib/changelog";
import { getNarrative } from "@/lib/narratives";
import { getTrackerRows } from "@/lib/tracker";
import type { League } from "@/lib/leagues";

const siteUrl = "https://rupturereport.com";

/**
 * Player lastmod: the newer of the last data change and the narrative's fixed review date.
 * Both are stored dates, so lastmod never moves just because the site was redeployed.
 */
function playerLastmod(p: { slug: string; league: League; lastModified: string | null }): Date | undefined {
  const data = p.lastModified ? new Date(p.lastModified) : undefined;
  const reviewed = getNarrative(p.league, p.slug)?.reviewed;
  if (!reviewed) return data;
  const rev = new Date(reviewed);
  return data && data >= rev ? data : rev;
}

/** Newest data change among one archive season's tears. */
async function seasonLastmod(league: League, season: number): Promise<Date | undefined> {
  const rows = await getTrackerRows({ league, season });
  const times = rows.map((r) => (r.lastModified ? Date.parse(r.lastModified) : NaN)).filter((t) => !Number.isNaN(t));
  return times.length ? new Date(Math.max(...times)) : undefined;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const entries: MetadataRoute.Sitemap = [
    {
      url: siteUrl,
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: `${siteUrl}/players`,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/stats`,
      changeFrequency: "daily",
      priority: 0.8,
    },
    {
      url: `${siteUrl}/terms`,
      changeFrequency: "yearly",
      priority: 0.2,
    },
    {
      url: `${siteUrl}/about`,
      changeFrequency: "monthly",
      priority: 0.4,
    },
    {
      url: `${siteUrl}/privacy`,
      changeFrequency: "yearly",
      priority: 0.2,
    },
    {
      url: `${siteUrl}/contact`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    { url: `${siteUrl}/methodology`, lastModified: new Date("2026-12-14"), changeFrequency: "monthly", priority: 0.5 },
    { url: `${siteUrl}/changelog`, lastModified: CHANGELOG[0] ? new Date(CHANGELOG[0].date) : undefined, changeFrequency: "weekly", priority: 0.5 },
    { url: `${siteUrl}${GUIDES_PATH}`, lastModified: new Date(ARTICLES.reduce((m, a) => (a.published > m ? a.published : m), "2026-12-14")), changeFrequency: "weekly", priority: 0.7 },
    ...ARTICLES.map((a) => ({ url: `${siteUrl}${articlePath(a.slug)}`, lastModified: new Date(a.published), changeFrequency: "weekly" as const, priority: 0.7 })),
  ];

  try {
    await connection();
    const everyone = await getAllPlayerSlugs();
    const players = everyone.filter((p) => p.league === "NFL");
    const nbaPlayers = everyone.filter((p) => p.league === "NBA");
    // Home + players index change whenever any player record does.
    const newest = players.reduce<string | null>(
      (m, p) => (p.lastModified && (!m || new Date(p.lastModified) > new Date(m)) ? p.lastModified : m),
      null,
    );
    if (newest) {
      entries[0].lastModified = new Date(newest);
      entries[1].lastModified = new Date(newest);
      entries[2].lastModified = new Date(newest);
    }
    // Archive season hubs (the current season is "/", so it is not listed twice).
    const info = await getSeasonInfo();
    for (const y of info.withData.filter((y) => y !== info.current)) {
      entries.push({ url: `${siteUrl}/${y}`, lastModified: await seasonLastmod("NFL", y), changeFrequency: "weekly", priority: 0.7 });
    }
    for (const p of players) {
      entries.push({
        url: `${siteUrl}/players/${p.slug}`,
        lastModified: playerLastmod(p),
        changeFrequency: "daily",
        priority: 0.8,
      });
    }

    // NBA (same sitemap): league home, players index, archive seasons, players. lastmod advances with any NBA update.
    const newestNba = nbaPlayers.reduce<string | null>(
      (m, p) => (p.lastModified && (!m || new Date(p.lastModified) > new Date(m)) ? p.lastModified : m),
      null,
    );
    const nbaLast = newestNba ? new Date(newestNba) : undefined;
    // Guides compute their numbers live from each league's tracker data; advance lastmod when league data is newer than published.
    const nflLast = newest ? new Date(newest) : undefined;
    let guidesLatest: Date | undefined;
    for (const entry of entries) {
      const a = ARTICLES.find((art) => `${siteUrl}${articlePath(art.slug)}` === entry.url);
      if (!a) continue;
      const pub = new Date(a.published);
      const leagueLast = a.league === "NBA" ? nbaLast : nflLast;
      const effective = leagueLast && leagueLast > pub ? leagueLast : pub;
      entry.lastModified = effective;
      if (!guidesLatest || effective > guidesLatest) guidesLatest = effective;
    }
    const guidesIndex = entries.find((e) => e.url === `${siteUrl}${GUIDES_PATH}`);
    if (guidesIndex && guidesLatest) guidesIndex.lastModified = guidesLatest;
    entries.push(
      { url: `${siteUrl}/nba`, lastModified: nbaLast, changeFrequency: "daily", priority: 1 },
      { url: `${siteUrl}/nba/players`, lastModified: nbaLast, changeFrequency: "daily", priority: 0.9 },
      { url: `${siteUrl}/nba/stats`, lastModified: nbaLast, changeFrequency: "daily", priority: 0.8 },
    );
    const nbaInfo = await getSeasonInfo("NBA");
    for (const y of nbaInfo.withData.filter((y) => y !== nbaInfo.current)) {
      entries.push({ url: `${siteUrl}/nba/${seasonLabel("NBA", y)}`, lastModified: await seasonLastmod("NBA", y), changeFrequency: "weekly", priority: 0.7 });
    }
    for (const p of nbaPlayers) {
      entries.push({
        url: `${siteUrl}${playerPath("NBA", p.slug)}`,
        lastModified: playerLastmod(p),
        changeFrequency: "daily",
        priority: 0.8,
      });
    }
  } catch (err) {
    // connection() throws a framework signal during prerender; let it through.
    if (
      err &&
      typeof err === "object" &&
      "digest" in err &&
      typeof (err as { digest?: unknown }).digest === "string"
    ) {
      throw err;
    }
    console.error("sitemap: failed to load players", err);
  }

  return entries;
}
