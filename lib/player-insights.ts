/**
 * Computed context for a player page, built only from tracked data (no estimates, no projections).
 * Every block is null/empty when the data to support it does not exist, and the page hides it.
 */
import type { RowDataPacket } from "mysql2/promise";
import { pool } from "@/lib/db";
import { getSeasonStats, type LeagueStats } from "@/lib/stats";
import { seasonLabel, type League } from "@/lib/leagues";
import { surgeryDateApproximate, surgeryDateKnown } from "@/lib/recovery";
import type { Injury, PlayerDetail } from "@/lib/players";

import { MIN_MEDIAN_N } from "@/lib/editorial";
export { MIN_MEDIAN_N };

export interface Comparable {
  name: string;
  slug: string;
  team: string | null;
  position: string | null;
  tearDate: string;
  returnDate: string;
  days: number;
}

export interface PlayerInsights {
  /** Days from the tear to today (US Eastern), while the player has not returned. */
  daysSinceTear: number | null;
  /** Days from the tear to the first game back, when a return is recorded. */
  daysToReturn: number | null;
  asOf: string;
  surgery: { days: number; median: number | null; n: number; season: string; approximate: boolean; approxN: number } | null;
  comparables: Comparable[];
  sameTeam: {
    teamName: string;
    season: string;
    total: number;
    acl: number;
    achilles: number;
    rank: "most" | "tied" | null;
  } | null;
}

const DAY = 86400000;
const d10 = (s: string) => s.slice(0, 10);
const utc = (s: string) => new Date(`${d10(s)}T00:00:00Z`).getTime();
export const daysBetween = (a: string, b: string) => Math.round((utc(b) - utc(a)) / DAY);

/** Today's date in US Eastern as YYYY-MM-DD. */
export function todayET(now = new Date()): string {
  return now.toLocaleDateString("en-CA", { timeZone: "America/New_York" });
}

function iso(v: unknown): string | null {
  if (!v) return null;
  if (v instanceof Date) return isNaN(v.getTime()) ? null : v.toISOString().slice(0, 10);
  return String(v).slice(0, 10);
}

/** Tracked tears of one type in one league that ended in a recorded return (first "returned" update). */
export async function getReturnedTears(league: League, injuryType: string): Promise<Comparable[]> {
  const [rows] = await pool.query<RowDataPacket[]>(
    `SELECT p.slug, p.first_name, p.last_name, p.position, t.abbreviation team, i.injury_date,
            MIN(u.update_date) returned
       FROM injuries i
       JOIN players p ON p.id = i.player_id
       LEFT JOIN teams t ON t.id = p.team_id
       JOIN progress_updates u ON u.injury_id = i.id AND u.stage = 'returned'
      WHERE p.league = ? AND i.injury_type = ?
      GROUP BY i.id, p.slug, p.first_name, p.last_name, p.position, t.abbreviation, i.injury_date`,
    [league, injuryType],
  );
  return rows
    .map((r): Comparable | null => {
      const tearDate = iso(r.injury_date);
      const returnDate = iso(r.returned);
      if (!tearDate || !returnDate) return null;
      return {
        name: `${r.first_name} ${r.last_name}`,
        slug: r.slug as string,
        team: (r.team as string | null) ?? null,
        position: (r.position as string | null) ?? null,
        tearDate,
        returnDate,
        days: daysBetween(tearDate, returnDate),
      };
    })
    .filter((x): x is Comparable => !!x && x.days >= 0)
    .sort((a, b) => a.days - b.days);
}

export function buildInsights(d: PlayerDetail, league: League, stats: LeagueStats | null, returned: Comparable[], now = new Date()): PlayerInsights {
  const i: Injury | undefined = d.injuries[0];
  const asOf = todayET(now);
  const empty: PlayerInsights = { daysSinceTear: null, daysToReturn: null, asOf, surgery: null, comparables: [], sameTeam: null };
  if (!i || !i.injuryDate) return empty;
  const tear = d10(i.injuryDate);
  const lastRe = i.updates.map((u) => u.stage).lastIndexOf("reinjured");
  const ups = lastRe >= 0 ? i.updates.slice(lastRe) : i.updates;
  const ret = ups.find((u) => u.stage === "returned" && u.updateDate);
  const daysToReturn = ret?.updateDate ? daysBetween(tear, ret.updateDate) : null;
  const daysSinceTear = ret ? null : Math.max(0, daysBetween(tear, asOf));

  let surgery: PlayerInsights["surgery"] = null;
  const op = ups.find((u) => u.stage === "surgery" && u.updateDate && surgeryDateKnown(u));
  if (op?.updateDate && lastRe < 0) {
    const days = daysBetween(tear, op.updateDate);
    if (days >= 0) {
      const n = stats?.surgery.length ?? 0;
      surgery = {
        days,
        median: stats && n >= MIN_MEDIAN_N ? stats.medianDaysToSurgery : null,
        n,
        season: seasonLabel(league, i.season ?? 0),
        approximate: surgeryDateApproximate(op),
        approxN: stats?.surgery.filter((x) => x.approximate).length ?? 0,
      };
    }
  }

  const comparables = returned.filter((c) => c.slug !== d.player.slug);

  let sameTeam: PlayerInsights["sameTeam"] = null;
  const abbr = d.player.team?.abbreviation;
  if (stats && abbr) {
    const t = stats.teams.find((x) => x.abbr === abbr);
    if (t && t.total > 1) {
      const max = stats.teams[0]?.total ?? 0;
      const tied = stats.teams.filter((x) => x.total === max).length;
      sameTeam = {
        teamName: d.player.team?.name ?? abbr,
        season: stats.label,
        total: t.total,
        acl: t.acl,
        achilles: t.achilles,
        rank: t.total === max ? (tied > 1 ? "tied" : "most") : null,
      };
    }
  }
  return { daysSinceTear, daysToReturn, asOf, surgery, comparables, sameTeam };
}

export async function getPlayerInsights(d: PlayerDetail, league: League): Promise<PlayerInsights> {
  const i = d.injuries[0];
  if (!i) return buildInsights(d, league, null, []);
  const [stats, returned] = await Promise.all([
    i.season != null ? getSeasonStats(league, i.season).catch(() => null) : Promise.resolve(null),
    getReturnedTears(league, i.injuryType).catch(() => [] as Comparable[]),
  ]);
  return buildInsights(d, league, stats, returned);
}
