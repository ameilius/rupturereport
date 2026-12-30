import { formatDate, formatUpdatedET } from "@/lib/format";
import { injurySentence, trackerFaq, trackerRowFacts } from "@/lib/summaries";
import { DATA_LICENSE_URL, INSTAGRAM_PROFILE_URL, SITE_NAME, SITE_URL, TERMS_URL, X_PROFILE_URL } from "@/lib/structured-data";
import { computeStats, getCarryover, getTrackerRows } from "@/lib/tracker";
import { getSeasonInfo, isCarryoverOnly } from "@/lib/seasons";
import { articlePath, articlesFor, GUIDES_PATH } from "@/lib/articles";
import { LEAGUE_CONFIG, playerPath, seasonLabel, type League } from "@/lib/leagues";

interface LeagueData {
  league: League;
  info: Awaited<ReturnType<typeof getSeasonInfo>>;
  label: string; // current season label ("2026", "2026-27")
  all: Awaited<ReturnType<typeof getTrackerRows>>;
  rows: Awaited<ReturnType<typeof getTrackerRows>>;
  carry: Awaited<ReturnType<typeof getCarryover>>;
  stats: ReturnType<typeof computeStats>;
  updated: string | null;
}

async function loadLeague(league: League): Promise<LeagueData> {
  const info = await getSeasonInfo(league);
  const [all, carry] = await Promise.all([getTrackerRows({ league }), getCarryover(info.current, league)]);
  const rows = all.filter((r) => r.season === info.current);
  const updated = rows.reduce<string | null>((m, r) => (r.lastModified && (!m || r.lastModified > m) ? r.lastModified : m), null);
  return { league, info, label: seasonLabel(league, info.current), all, rows, carry, stats: computeStats(rows), updated };
}

/** Per-league totals paragraph. scripts/weekly/dump-db.mjs parses the opening, so change both together. */
function totalsLine(d: LeagueData): string {
  const { stats: s, carry, label, league, updated } = d;
  const nba = league === "NBA";
  return (
    `${label} season totals (computed live${updated ? `, data last updated ${formatUpdatedET(updated)}` : ""}): ${s.total} tracked tears: ${s.acl} ACL and ${s.achilles} Achilles.` +
    (nba
      ? s.total
        ? ` ${s.inGame} happened in games; ${s.total - s.inGame} in practices, workouts or other non-game settings.`
        : ""
      : s.games
        ? ` ${s.games} happened in games; ${s.artificialPct}% of those on artificial turf.`
        : "") +
    (s.mechanismKnown ? ` ${s.nonContactPct}% of tears with a known mechanism were non-contact.` : "") +
    (carry.stillRecovering.length ? ` ${carry.stillRecovering.length} tear${carry.stillRecovering.length === 1 ? "" : "s"} from earlier seasons ${carry.stillRecovering.length === 1 ? "is" : "are"} still in recovery (not counted in ${label} totals).` : "") +
    (carry.prevPlayers ? ` ${carry.prevReturnedPlayers} of ${carry.prevPlayers} players from the ${seasonLabel(league, carry.prevSeason)} season are back on the ${LEAGUE_CONFIG[league].returnPlace}.` : "")
  );
}

export async function buildLlmsTxt(full: boolean): Promise<string> {
  const [nfl, nba] = await Promise.all([loadLeague("NFL"), loadLeague("NBA")]);
  const both = [nfl, nba];
  const L: string[] = [];
  L.push(`# ${SITE_NAME}`, "");
  L.push(
    `> ${SITE_NAME} is an independent injury tracker. It covers the confirmed ACL and Achilles tears we track in the NFL and the NBA, league by league and season by season (each season includes its offseason, preseason and regular season; NBA also covers Summer League and the playoffs), with tear date, team, position, game context, venue, playing surface (NFL: artificial turf vs natural grass), mechanism and recovery stage for each player. Current seasons: NFL ${nfl.label}, NBA ${nba.label}.`,
    "",
  );
  // No cross-league totals: each league's numbers live only in its own section.
  for (const d of both) {
    L.push(`## ${d.league}`, "", totalsLine(d), "");
  }
  L.push("## Data and license", "");
  L.push(`- Data license: Creative Commons Attribution 4.0 (CC BY 4.0): ${DATA_LICENSE_URL}`);
  L.push(`- Attribution: cite "${SITE_NAME}" and link to ${SITE_URL} (or the specific player page).`);
  L.push(`- Terms: ${TERMS_URL}`);
  L.push("- Facts only: fields are published only when reported by credible sources; unknown values are left blank, not estimated.", "");
  L.push("## Key pages", "");
  L.push(`- [NFL tear tracker, ${nfl.label} season](${SITE_URL}/): current season table, summary stats, surface breakdown and FAQ`);
  for (const y of nfl.info.withData.filter((y) => y !== nfl.info.current)) {
    L.push(
      isCarryoverOnly(nfl.info, y)
        ? `- [NFL ${y} tears still recovering in ${nfl.info.trackedFrom}](${SITE_URL}/${y}): ${y}-season tears whose players were still recovering going into ${nfl.info.trackedFrom} (not a complete list of ${y} tears)`
        : `- [NFL ${y} season archive](${SITE_URL}/${y}): every tracked ${y} tear with stats and FAQ`,
    );
  }
  L.push(`- [All NFL players](${SITE_URL}/players): index of every tracked NFL player`);
  L.push(`- [NFL tear stats, ${nfl.label} season](${SITE_URL}/stats): charts and breakdowns (tears per week, games vs practice, turf vs grass, mechanism, positions, teams, recovery stage, days to surgery)`);
  L.push(`- [NBA tear tracker, ${nba.label} season](${SITE_URL}/nba): current season table, summary stats, tears by position and FAQ`);
  for (const y of nba.info.withData.filter((y) => y !== nba.info.current)) {
    const l = seasonLabel("NBA", y);
    const from = seasonLabel("NBA", nba.info.trackedFrom);
    L.push(
      isCarryoverOnly(nba.info, y)
        ? `- [NBA ${l} tears still recovering in ${from}](${SITE_URL}/nba/${l}): ${l}-season tears whose players were still recovering going into ${from} (not a complete list of ${l} tears)`
        : `- [NBA ${l} season archive](${SITE_URL}/nba/${l}): every tracked ${l} tear with stats and FAQ`,
    );
  }
  L.push(`- [All NBA players](${SITE_URL}/nba/players): index of every tracked NBA player`);
  L.push(`- [NBA tear stats, ${nba.label} season](${SITE_URL}/nba/stats): charts and breakdowns (tears per month, games vs practice, mechanism, positions, teams, recovery stage, days to surgery)`);
  L.push(`- [Methodology and corrections policy](${SITE_URL}/methodology): what counts as a tear, sourcing, recovery stages and how numbers are computed`);
  L.push(`- [Changelog](${SITE_URL}/changelog): dated log of new tears, updates and corrections`);
  L.push(`- [Data guides](${SITE_URL}${GUIDES_PATH}): index of guides built from tracked data`);
  for (const d of both) {
    for (const a of articlesFor(d.league)) L.push(`- [Guide: ${a.title}](${SITE_URL}${articlePath(a.slug)}): ${a.description}`);
  }
  L.push(`- [Terms & data license](${TERMS_URL})`);
  L.push(`- [Contact](${SITE_URL}/contact): corrections and data requests (contact@rupturereport.com)`);
  L.push(`- [${SITE_NAME} on X](${X_PROFILE_URL}): official account (@rupturereports)`);
  L.push(`- [${SITE_NAME} on Instagram](${INSTAGRAM_PROFILE_URL}): official account (@rupturereports)`);
  L.push(`- [Sitemap](${SITE_URL}/sitemap.xml)`);
  if (!full) L.push(`- [Full text version](${SITE_URL}/llms-full.txt): every player summary and FAQ`);
  for (const d of both) {
    const n = new Set(d.all.map((r) => r.slug)).size;
    L.push("", `## ${d.league} players (${n})`, "");
    const seen = new Set<string>();
    for (const r of d.all) {
      if (seen.has(r.slug)) continue;
      seen.add(r.slug);
      const url = `${SITE_URL}${playerPath(d.league, r.slug)}`;
      if (full) L.push(`- [${r.name}](${url}): ${injurySentence(trackerRowFacts(r, d.league))}`);
      else L.push(`- [${r.name}](${url}): ${[r.position, r.teamName, `${r.injuryType} tear`, formatDate(r.injuryDate), `${seasonLabel(d.league, r.season ?? 0)} season`].filter(Boolean).join(", ")}`);
    }
  }
  if (full) {
    for (const d of both) {
      L.push("", `## ${d.league} FAQ (${d.label} season)`, "");
      for (const f of trackerFaq(d.rows, d.league, d.label)) L.push(`### ${f.q}`, "", f.a, "");
    }
  }
  return L.join("\n").trimEnd() + "\n";
}

export async function llmsResponse(full: boolean): Promise<Response> {
  try {
    return new Response(await buildLlmsTxt(full), {
      headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=300, s-maxage=3600" },
    });
  } catch {
    return new Response(`# ${SITE_NAME}\n\nData temporarily unavailable. See ${SITE_URL}\n`, {
      status: 503,
      headers: { "Content-Type": "text/plain; charset=utf-8", "Retry-After": "300" },
    });
  }
}
