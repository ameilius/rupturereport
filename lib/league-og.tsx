import { ImageResponse } from "next/og";
import { connection } from "next/server";
import { getSeasonInfo } from "@/lib/seasons";
import { getTrackerRows } from "@/lib/tracker";
import { getLeagueStats } from "@/lib/stats";
import { leagueOgVersion } from "@/lib/og";
import { seasonLabel, type League } from "@/lib/leagues";
import { formatUpdatedET } from "@/lib/format";
import { OG, ogAssets, ogCacheHeaders } from "@/lib/og-assets";
import { OgEcg, OgHeader, OgShell, OgStrip, display, mono } from "@/lib/og-chrome";

export interface LeagueSummary {
  season: number;
  total: number;
  acl: number;
  achilles: number;
  updated: string | null;
}

/** Current-season counts (same rows and rules as the tracker and /stats). */
export async function leagueSummary(league: League): Promise<LeagueSummary> {
  const info = await getSeasonInfo(league);
  const rows = await getTrackerRows({ league, season: info.current });
  const updated = rows.reduce<string | null>((m, r) => (r.lastModified && (!m || r.lastModified > m) ? r.lastModified : m), null);
  return {
    season: info.current,
    total: rows.length,
    acl: rows.filter((r) => r.injuryType === "ACL").length,
    achilles: rows.filter((r) => r.injuryType === "Achilles").length,
    updated,
  };
}

/** `?v=` for a league/stats card; null (no param) if the DB is unavailable. */
export async function liveLeagueOgVersion(league: League): Promise<string | null> {
  try {
    return leagueOgVersion(await leagueSummary(league));
  } catch {
    return null;
  }
}

/**
 * League hub ("/", "/nba") and stats ("/stats", "/nba/stats") share cards: one design for both leagues, with live
 * current-season counts. Chart identity, Allo display, dark only.
 */
export async function leagueOgResponse(league: League, kind: "hub" | "stats") {
  await connection();
  const nba = league === "NBA";
  let s: LeagueSummary | null = null;
  let series: { acl: number; achilles: number }[] = [];
  try {
    if (kind === "stats") {
      const st = await getLeagueStats(league);
      s = { season: st.season, total: st.total, acl: st.acl, achilles: st.achilles, updated: st.updated };
      series = st.series.slice(-12).map((b) => ({ acl: b.acl, achilles: b.achilles }));
    } else {
      s = await leagueSummary(league);
    }
  } catch {
    s = null; // DB unavailable: card without numbers
  }
  const { fonts, logo, icon, ecg } = await ogAssets();
  const label = s ? seasonLabel(league, s.season) : null;
  const max = Math.max(1, ...series.map((b) => b.acl + b.achilles));
  const path = `rupturereport.com${nba ? "/nba" : ""}${kind === "stats" ? "/stats" : ""}`;
  const sub =
    kind === "stats"
      ? nba
        ? "Every torn ACL and Achilles on the court, charted."
        : "Every torn ACL and Achilles on the field, charted."
      : nba
        ? "Every torn ACL and Achilles on the court, from tear to return."
        : "Every torn ACL and Achilles, from tear to return.";

  return new ImageResponse(
    (
      <OgShell>
        <OgHeader logoSrc={logo} iconSrc={icon} league={league} right={label ? `${label} season` : null} />

        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginTop: 8 }}>
          <div style={{ display: "flex", flexDirection: "column", maxWidth: kind === "stats" && series.length > 1 ? 620 : 980 }}>
            {kind === "stats" ? (
              <div style={{ display: "flex", fontSize: 72, lineHeight: 1.05, letterSpacing: -2, ...display }}>
                {`${league} Tear Stats`}
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column" }}>
                <div style={{ display: "flex", fontSize: 70, lineHeight: 1.05, letterSpacing: -2, ...display }}>
                  <span>{`${league} `}</span>
                  <span style={{ color: OG.teal }}>ACL</span>
                  <span>{" & "}</span>
                  <span style={{ color: OG.amber }}>Achilles</span>
                </div>
                <div style={{ display: "flex", fontSize: 70, lineHeight: 1.05, letterSpacing: -2, ...display }}>Tear Tracker</div>
              </div>
            )}
            {kind === "hub" ? <OgEcg src={ecg} /> : null}
            <div style={{ display: "flex", fontSize: 26, color: OG.muted, marginTop: kind === "hub" ? 8 : 16, ...display }}>{sub}</div>
          </div>
          {kind === "stats" && series.length > 1 ? (
            <div style={{ display: "flex", alignItems: "flex-end", height: 168, paddingBottom: 0, borderBottom: `1px solid ${OG.border}`, marginLeft: 24 }}>
              {series.map((b, i) => {
                const hAch = Math.round((b.achilles / max) * 160);
                const hAcl = Math.round((b.acl / max) * 160);
                return (
                  <div key={i} style={{ display: "flex", flexDirection: "column", justifyContent: "flex-end", width: 16, height: 160, marginLeft: i === 0 ? 0 : 6 }}>
                    {b.achilles ? <div style={{ display: "flex", height: Math.max(hAch, 2), background: OG.amber }} /> : null}
                    {b.acl ? <div style={{ display: "flex", height: Math.max(hAcl, 2), background: OG.teal }} /> : null}
                    {!b.acl && !b.achilles ? <div style={{ display: "flex", height: 2, background: OG.border }} /> : null}
                  </div>
                );
              })}
            </div>
          ) : null}
        </div>

        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginTop: 20 }}>
          {s ? <OgStrip total={s.total} acl={s.acl} achilles={s.achilles} /> : <div style={{ display: "flex" }} />}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", marginLeft: 24, marginBottom: 6 }}>
            {s?.updated ? (
              <div style={{ display: "flex", fontSize: 18, color: OG.muted, marginBottom: 6, letterSpacing: 0.5, ...mono }}>
                {`Updated ${formatUpdatedET(s.updated)}`}
              </div>
            ) : null}
            <div style={{ display: "flex", fontSize: 20, color: OG.muted, letterSpacing: 0.4, ...mono }}>{path}</div>
          </div>
        </div>
      </OgShell>
    ),
    { width: 1200, height: 630, fonts, headers: ogCacheHeaders },
  );
}
