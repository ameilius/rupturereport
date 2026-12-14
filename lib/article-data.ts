/** Data loaders for the data guides. Everything here is read from the tracker tables; nothing is estimated. */
import type { RowDataPacket } from "mysql2/promise";
import { pool } from "@/lib/db";
import { getLeagueStats, type LeagueStats } from "@/lib/stats";
import { getTrackerRows, type TrackerRow } from "@/lib/tracker";
import { getSeasonInfo } from "@/lib/seasons";
import { SURGERY_DATE_NOT_REPORTED } from "@/lib/recovery";
import type { League } from "@/lib/leagues";

export interface SeasonData {
  stats: LeagueStats;
  rows: TrackerRow[];
}

export async function loadSeason(league: League): Promise<SeasonData> {
  const info = await getSeasonInfo(league);
  const [stats, rows] = await Promise.all([getLeagueStats(league), getTrackerRows({ league, season: info.current })]);
  return { stats, rows };
}

function iso(v: unknown): string | null {
  if (!v) return null;
  if (v instanceof Date) return isNaN(v.getTime()) ? null : v.toISOString().slice(0, 10);
  return String(v).slice(0, 10);
}

export interface SurgeryNote {
  injuryId: number;
  slug: string;
  name: string;
  team: string | null;
  type: string;
  tearDate: string | null;
  firstSurgeryReport: string | null;
  undated: boolean;
  approximate: boolean;
}

/** Surgery-stage updates for one season: which are undated (excluded) and which dates are approximate report dates. */
export async function surgeryNotes(league: League, season: number): Promise<SurgeryNote[]> {
  const [rows] = await pool.query<RowDataPacket[]>(
    `SELECT i.id, p.slug, p.first_name, p.last_name, t.abbreviation team, i.injury_type, i.injury_date,
            MIN(u.update_date) first_report,
            MAX(u.notes LIKE ?) undated,
            MAX(u.notes LIKE '%date approximate%') approx
       FROM injuries i
       JOIN players p ON p.id = i.player_id
       LEFT JOIN teams t ON t.id = p.team_id
       JOIN progress_updates u ON u.injury_id = i.id AND u.stage = 'surgery'
      WHERE p.league = ? AND i.season = ?
      GROUP BY i.id, p.slug, p.first_name, p.last_name, t.abbreviation, i.injury_type, i.injury_date`,
    [`%${SURGERY_DATE_NOT_REPORTED}%`, league, season],
  );
  return rows.map((r) => ({
    injuryId: Number(r.id),
    slug: r.slug,
    name: `${r.first_name} ${r.last_name}`,
    team: r.team ?? null,
    type: r.injury_type,
    tearDate: iso(r.injury_date),
    firstSurgeryReport: iso(r.first_report),
    undated: Number(r.undated) === 1,
    approximate: Number(r.approx) === 1,
  }));
}

export interface Milestones {
  slug: string;
  name: string;
  team: string | null;
  position: string | null;
  tearDate: string;
  surgery: string | null;
  practice: string | null;
  gameReady: string | null;
  returned: string | null;
}

/** Tracked tears of one type in one league that have reached at least practice, with first date per milestone. */
export async function recoveryMilestones(league: League, injuryType: string): Promise<Milestones[]> {
  const [rows] = await pool.query<RowDataPacket[]>(
    `SELECT p.slug, p.first_name, p.last_name, p.position, t.abbreviation team, i.injury_date,
            MIN(CASE WHEN u.stage = 'surgery' AND (u.notes IS NULL OR u.notes NOT LIKE ?) THEN u.update_date END) surgery,
            MIN(CASE WHEN u.stage IN ('practice_limited','practice_full') THEN u.update_date END) practice,
            MIN(CASE WHEN u.stage = 'game_ready' THEN u.update_date END) game_ready,
            MIN(CASE WHEN u.stage = 'returned' THEN u.update_date END) returned
       FROM injuries i
       JOIN players p ON p.id = i.player_id
       LEFT JOIN teams t ON t.id = p.team_id
       JOIN progress_updates u ON u.injury_id = i.id
      WHERE p.league = ? AND i.injury_type = ?
      GROUP BY i.id, p.slug, p.first_name, p.last_name, p.position, t.abbreviation, i.injury_date
     HAVING practice IS NOT NULL OR game_ready IS NOT NULL OR returned IS NOT NULL`,
    [`%${SURGERY_DATE_NOT_REPORTED}%`, league, injuryType],
  );
  return rows
    .map((r) => ({
      slug: r.slug,
      name: `${r.first_name} ${r.last_name}`,
      team: r.team ?? null,
      position: r.position ?? null,
      tearDate: iso(r.injury_date) ?? "",
      surgery: iso(r.surgery),
      practice: iso(r.practice),
      gameReady: iso(r.game_ready),
      returned: iso(r.returned),
    }))
    .filter((m) => m.tearDate)
    .sort((a, b) => a.tearDate.localeCompare(b.tearDate));
}

/** Dated surgeries for one league's current season, per tear (first dated surgery update). */
export async function datedSurgeries(league: League, season: number): Promise<Map<number, string>> {
  const [rows] = await pool.query<RowDataPacket[]>(
    `SELECT i.id, MIN(u.update_date) d
       FROM injuries i JOIN players p ON p.id = i.player_id
       JOIN progress_updates u ON u.injury_id = i.id AND u.stage = 'surgery' AND (u.notes IS NULL OR u.notes NOT LIKE ?)
      WHERE p.league = ? AND i.season = ?
      GROUP BY i.id`,
    [`%${SURGERY_DATE_NOT_REPORTED}%`, league, season],
  );
  return new Map(rows.map((r) => [Number(r.id), iso(r.d) ?? ""]));
}
