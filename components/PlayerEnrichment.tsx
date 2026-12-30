import { Fragment } from "react";
import Link from "next/link";
import Byline from "@/components/Byline";
import { formatDate } from "@/lib/format";
import { STAGE_LABELS, formatInjuryType, type Injury } from "@/lib/players";
import { playerPath, statsPath, type League } from "@/lib/leagues";
import type { Narrative } from "@/lib/narratives";
import type { PlayerInsights } from "@/lib/player-insights";
import { sourceLabel } from "@/lib/sources";
import { surgeryDateKnown } from "@/lib/recovery";

const h2 = "border-l-4 pl-3 text-2xl font-[650]";
const accent = { borderLeftColor: "var(--accent)" } as const;
const tile = "min-w-0 bg-surface px-4 py-3.5";
const label = "text-xs font-semibold uppercase tracking-wider text-muted";
const big = "mt-2 font-display text-3xl font-[560] leading-none tracking-tight whitespace-nowrap";
const link = "text-teal underline underline-offset-2 hover:no-underline";

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** Three key numbers under the header. Tiles without data are left out. */
export function KeyNumbers({ insights, injury, league }: { insights: PlayerInsights; injury: Injury; league: League }) {
  const latest = injury.updates.at(-1);
  const tiles: { k: string; v: React.ReactNode; note: React.ReactNode }[] = [];
  if (insights.daysToReturn != null) {
    tiles.push({ k: "Tear to return", v: <>{insights.daysToReturn} <span className="text-base">days</span></>, note: `${formatDate(injury.injuryDate)} → first game back` });
  } else if (insights.daysSinceTear != null) {
    tiles.push({ k: "Days since tear", v: insights.daysSinceTear, note: `${formatDate(injury.injuryDate)} → ${formatDate(insights.asOf)}` });
  }
  if (insights.surgery) {
    const s = insights.surgery;
    tiles.push({
      k: "Tear to surgery",
      v: <span className="text-teal">{s.days} <span className="text-base">{s.days === 1 ? "day" : "days"}</span></span>,
      note: s.median != null ? `${league} ${s.season} median: ${s.median} days (n=${s.n}${s.approxN ? `, ${s.approxN} approx.` : ""})` : `Not enough dated ${league} ${s.season} surgeries for a median (n=${s.n})`,
    });
  }
  if (latest) {
    const dated = surgeryDateKnown(latest) ? formatDate(latest.updateDate) : null;
    tiles.push({
      k: "Current stage",
      v: STAGE_LABELS[latest.stage],
      note: latest.stage === "surgery" && !dated ? "Surgery date not reported" : dated ? `Latest update ${dated}` : "",
    });
  }
  if (!tiles.length) return null;
  if (tiles.length === 1) {
    const t = tiles[0];
    return (
      <section aria-label="Key numbers" className="mt-6 grid overflow-hidden rounded-2xl border border-border bg-border" data-key-numbers>
        <div className={tile}>
          <p className={label}>{t.k}</p>
          <p className={big}>{t.v}</p>
          {t.note && <p className="mt-1.5 text-xs text-muted">{t.note}</p>}
        </div>
      </section>
    );
  }
  if (tiles.length === 2 && !insights.surgery) {
    return (
      <section aria-label="Key numbers" className="mt-6 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-3" data-key-numbers>
        {tiles.map((t) => (
          <Fragment key={t.k}>
            {t.k === "Current stage" && (
              <div className="rr-kn-placeholder">
                <div className="rr-kn-placeholder-inner">
                  <p className={label}>Tear to surgery</p>
                  <p className="rr-kn-placeholder-value">Date not available</p>
                </div>
              </div>
            )}
            <div className={tile}>
              <p className={label}>{t.k}</p>
              <p className={big}>{t.v}</p>
              {t.note && !(t.k === "Current stage" && latest?.stage === "surgery" && !surgeryDateKnown(latest)) && (
                <p className="mt-1.5 text-xs text-muted">{t.note}</p>
              )}
            </div>
          </Fragment>
        ))}
      </section>
    );
  }
  if (tiles.length === 2) {
    return (
      <section aria-label="Key numbers" className="mt-6 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2" data-key-numbers>
        {tiles.map((t) => (
          <div key={t.k} className={tile}>
            <p className={label}>{t.k}</p>
            <p className={big}>{t.v}</p>
            {t.note && <p className="mt-1.5 text-xs text-muted">{t.note}</p>}
          </div>
        ))}
      </section>
    );
  }
  return (
    <section aria-label="Key numbers" className="mt-6 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-3" data-key-numbers>
      {tiles.map((t) => (
        <div key={t.k} className={tile}>
          <p className={label}>{t.k}</p>
          <p className={big}>{t.v}</p>
          {t.note && <p className="mt-1.5 text-xs text-muted">{t.note}</p>}
        </div>
      ))}
    </section>
  );
}

/** Sourced, hand-written account of the injury, with its sources, byline and review date. */
export function WhatHappened({ narrative, sources }: { narrative: Narrative; sources: string[] }) {
  return (
    <section aria-labelledby="what-happened" className="rr-gap-lg" data-what-happened>
      <h2 id="what-happened" className={h2} style={accent}>What happened</h2>
      <div className="mt-4 space-y-4 text-base leading-relaxed text-text">
        {narrative.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
      </div>
      {sources.length > 0 && (
        <p className="mt-4 text-sm text-muted">
          Sources:{" "}
          {sources.map((s, i) => (
            <span key={s}>
              {i > 0 && " · "}
              <a href={s} rel="noopener nofollow" target="_blank" className={link}>{sourceLabel(s)}</a>
            </span>
          ))}
        </p>
      )}
      <p className="mt-2 text-sm text-muted">
        <Byline /> · Reviewed <time dateTime={narrative.reviewed}>{formatDate(narrative.reviewed)}</time>
      </p>
    </section>
  );
}

/** Tear-to-surgery vs the season median, and tracked comparable returns (reference points, not projections). */
export function TimelineCompare({ insights, injury, league, name }: { insights: PlayerInsights; injury: Injury; league: League; name: string }) {
  const s = insights.surgery;
  const comps = insights.comparables;
  if (!s && !comps.length) return null;
  const type = formatInjuryType(injury.injuryType);
  const maxBar = s ? Math.max(s.days, s.median ?? 0, 1) : 1;
  const bar = (v: number) => `${Math.max(2, Math.round((v / maxBar) * 100))}%`;
  return (
    <section aria-labelledby="timeline-compare" className="glass rr-gap-lg rounded-2xl border p-4 sm:p-5" data-timeline-compare>
      <h2 id="timeline-compare" className="text-2xl font-[650]">How this timeline compares</h2>
      <p className="mt-1 text-sm text-muted">
        Only tracked, sourced {league} {type} tears. These are reference points, not a projection for {name}.
      </p>
      {s && (
        <div className="mt-5">
          <p className={label}>Days from tear to surgery</p>
          <div className="mt-3 grid grid-cols-[minmax(0,9rem)_1fr_2.5rem] items-center gap-x-3 gap-y-2.5 text-sm sm:grid-cols-[13rem_1fr_3rem]">
            <span className="truncate">{name}</span>
            <span className="h-2.5 bg-border/60"><span className="block h-full bg-teal" style={{ width: bar(s.days) }} /></span>
            <b className="text-right tabular-nums">{s.days}</b>
            {s.median != null && (
              <>
                <span className="text-muted">{league} {s.season} median (n={s.n})</span>
                <span className="h-2.5 bg-border/60"><span className="block h-full bg-muted" style={{ width: bar(s.median) }} /></span>
                <b className="text-right tabular-nums">{s.median}</b>
              </>
            )}
          </div>
          <p className="mt-2 text-xs text-muted">
            {s.median != null
              ? `Median of every ${league} ${s.season} tear with a reported surgery date. Surgeries reported without a date are left out.`
              : `Only ${s.n} ${league} ${s.season} ${s.n === 1 ? "tear has" : "tears have"} a reported surgery date, too few for a median.`}{" "}
            {s.approximate && `The surgery date for ${name} is approximate: the report date is used because no exact date was given. `}
            {s.median != null && s.approxN > 0 && `The median includes ${s.approxN} approximate surgery date${s.approxN === 1 ? "" : "s"}. `}
            <Link href={statsPath(league)} className={link}>All {league} stats</Link>
          </p>
        </div>
      )}
      {comps.length > 0 && (
        <div className="mt-6">
          <p className={label}>Tracked {league} {type} tears that ended in a return · tear to first game</p>
          <div className="mt-2 overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs uppercase tracking-wider text-muted">
                  <th className="py-2 pr-3 font-semibold">Player</th>
                  <th className="py-2 pr-3 font-semibold">Tear</th>
                  <th className="py-2 pr-3 font-semibold">Return</th>
                  <th className="py-2 text-right font-semibold">Days</th>
                </tr>
              </thead>
              <tbody>
                {comps.map((c) => (
                  <tr key={c.slug} className="border-t border-border">
                    <td className="py-2.5 pr-3">
                      <Link href={playerPath(league, c.slug)} className={link}>{c.name}</Link>{" "}
                      <span className="text-xs text-muted">{[c.team, c.position].filter(Boolean).join(" ")}</span>
                    </td>
                    <td className="py-2.5 pr-3 whitespace-nowrap">{formatDate(c.tearDate)}</td>
                    <td className="py-2.5 pr-3 whitespace-nowrap">{formatDate(c.returnDate)}</td>
                    <td className="py-2.5 text-right font-semibold tabular-nums">{c.days}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-xs text-muted">
            n={comps.length} tracked {plural(comps.length, "return").replace(/^\d+ /, "")}.{" "}
            {insights.daysToReturn == null ? `${name}'s return date has not been reported.` : ""}
          </p>
        </div>
      )}
    </section>
  );
}

/** One sentence of same-team context for the tear's season. */
export function SameTeam({ insights, league }: { insights: PlayerInsights; league: League }) {
  const t = insights.sameTeam;
  if (!t) return null;
  const split = [t.acl ? `${t.acl} ACL` : null, t.achilles ? `${t.achilles} Achilles` : null].filter(Boolean).join(", ");
  const rank = t.rank === "most" ? `, the most of any ${league} team` : t.rank === "tied" ? `, tied for the most in the ${league}` : "";
  return (
    <p className="rr-gap-lg rounded-2xl border border-border bg-surface p-4 text-base" data-same-team>
      <span className={label}>Same team · {t.season} season</span>
      <span className="mt-1.5 block">
        The {t.teamName} have <strong>{plural(t.total, "tracked tear")}</strong> in the {t.season} {league} season ({split}){rank}.
      </span>
    </p>
  );
}

/** Dated history of this page's facts: tear, every recorded update, last data change and editorial review. */
export function PageHistory({ injuries, lastModified, reviewed, playerName }: { injuries: Injury[]; lastModified: string | null; reviewed: string | null; playerName?: string }) {
  const events: { date: string; text: string }[] = [];
  for (const i of injuries) {
    if (i.injuryDate) events.push({ date: i.injuryDate.slice(0, 10), text: `${formatInjuryType(i.injuryType)} tear` });
    for (const u of i.updates) {
      if (!u.updateDate) continue;
      events.push({ date: u.updateDate.slice(0, 10), text: `${STAGE_LABELS[u.stage]} update` });
    }
  }
  events.sort((a, b) => a.date.localeCompare(b.date));
  return (
    <footer className="rr-gap-lg border-t border-border pt-4 text-sm text-muted" data-page-history>
      <p>
        <span className="font-semibold text-text/80">Page history:</span>{" "}
        {events.map((e, i) => (
          <span key={`${e.date}-${i}`}>
            {i > 0 && " · "}
            {e.text} {formatDate(e.date)}
          </span>
        ))}
        {lastModified && <> · data last changed {new Date(lastModified).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric", timeZone: "America/New_York" })}</>}
        {reviewed && <> · editorially reviewed {formatDate(reviewed)}</>}
        .
      </p>
      <p className="mt-2">
        Facts come only from the cited reports; details that haven&apos;t been reported stay blank.{" "}
        <Link href="/methodology" className={link}>Methodology &amp; corrections policy</Link> ·{" "}
        <Link href="/changelog" className={link}>Changelog</Link> ·{" "}
        {/* Hash prefill: the fragment is never sent to the server or indexed, so no crawlable /contact?... URLs. */}
        <Link href={playerName ? "/contact#topic=correction&player=" + encodeURIComponent(playerName) : "/contact"} className={`${link} whitespace-nowrap`}>Report a correction</Link>
      </p>
    </footer>
  );
}
