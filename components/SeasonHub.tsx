import { Shim } from "@/components/Shim";
import Link from "next/link";
import ShareButton from "@/components/ShareButton";
import InjuryTracker from "@/components/InjuryTracker";
import HubShortcuts from "@/components/HubShortcuts";
import AdSlot from "@/components/AdSlot";
import StatStrip, { type StatItem } from "@/components/StatStrip";
import SurfaceBreakdown from "@/components/SurfaceBreakdown";
import PositionBreakdown from "@/components/PositionBreakdown";
import SeasonSwitcher from "@/components/SeasonSwitcher";
import { datasetJsonLd, INSTAGRAM_PROFILE_URL, SITE_URL, X_PROFILE_URL } from "@/lib/structured-data";
import { formatDate, formatUpdatedET } from "@/lib/format";
import { trackerFaq } from "@/lib/summaries";
import { computeStats, getCarryover, getTrackerRows, weeklySeries, type TrackerRow } from "@/lib/tracker";
import { LEAGUE, isCarryoverOnly, type SeasonInfo } from "@/lib/seasons";
import { seasonCopy } from "@/lib/season-meta";
import { LEAGUE_CONFIG, homePath, playersPath, seasonLabel, type League } from "@/lib/leagues";

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "Rupture Report",
      url: SITE_URL,
      email: "contact@rupturereport.com",
      sameAs: [X_PROFILE_URL, INSTAGRAM_PROFILE_URL],
      contactPoint: { "@type": "ContactPoint", contactType: "customer support", email: "contact@rupturereport.com", url: `${SITE_URL}/contact` },
      logo: { "@type": "ImageObject", url: `${SITE_URL}/brand/logo-square-1024.png`, width: 1024, height: 1024 },
    },
    {
      "@type": "WebSite",
      publisher: { "@id": `${SITE_URL}/#organization` },
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Rupture Report",
      description: `NFL and NBA ACL & Achilles tear tracker: recovery timelines, playing surface, venue and return-to-play data for every player, season by season.`,
      inLanguage: "en-US",
    },
  ],
};

const ld = (o: unknown) => ({ __html: JSON.stringify(o).replace(/</g, "\\u003c") });

/** Full season hub: header, stat strip, surface card, table, carryover section, FAQ. */
export default async function SeasonHub({ season, info, league = "NFL" }: { season: number; info: SeasonInfo; league?: League }) {
  const isCurrent = season === info.current;
  const nba = league === "NBA";
  const label = seasonLabel(league, season);
  // Carryover-only archive (season before the first fully tracked one): same layout, copy says it is not the full season.
  const carryOnly = isCarryoverOnly(info, season);
  const fromLabel = seasonLabel(league, info.trackedFrom);
  const { title: pageTitle, description, path } = seasonCopy(season, isCurrent, league, carryOnly ? { trackedFrom: info.trackedFrom } : null);
  const pageUrl = `${SITE_URL}${path === "/" ? "" : path}`;
  let rows: TrackerRow[] = [];
  let carry: Awaited<ReturnType<typeof getCarryover>> | null = null;
  let earlier: TrackerRow[] = [];
  let failed = false;
  try {
    [rows, carry, earlier] = await Promise.all([getTrackerRows({ season, league }), getCarryover(season, league), getTrackerRows({ before: season, league })]);
  } catch {
    failed = true;
  }

  const shareProps = { url: pageUrl || SITE_URL, title: `${pageTitle} | Rupture Report`, text: description };
    const renderHeader = (extra?: { updated: string | null }) => (
    <header className="hero relative isolate pb-2">
      <div aria-hidden="true" className={`hero-bg${league === "NBA" ? " hero-bg--nba" : ""} pointer-events-none absolute -inset-x-6 -top-10 -z-10 h-[150%]`} />
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1.5">
          <span className="flex items-center gap-2">
            <span aria-hidden="true" className={`live-dot ${isCurrent ? "" : "live-dot--off"}`} />
            <SeasonSwitcher season={season} current={info.current} seasons={info.listed} league={league} />
          </span>
          {extra?.updated && (
            <span className="rounded-sm border border-border bg-surface/80 px-2.5 py-0.5 text-[11px] text-muted">
              Updated <time dateTime={extra.updated}>{formatUpdatedET(extra.updated)}</time>
            </span>
          )}
        </div>
        <ShareButton {...shareProps} compact />
      </div>
      <h1 className="rr-h1-home mt-3 text-balance leading-[1.05]">
        {isCurrent ? <>{league} </> : <>{label} {league} </>}
        <span className="text-teal">ACL</span> &amp; <span className="text-amber">Achilles</span>{" "}
        {isCurrent ? "Tear Tracker" : carryOnly ? <>Tears: Still Recovering in {fromLabel}</> : "Tears"}
      </h1>
      <svg className="rr-ecg mt-3" viewBox="0 0 880 30" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path d="M0 20H250l8 0 6-6 6 6H330l6 6 8-22 8 26 7-10H470" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
        <path d="M500 20H880" fill="none" stroke="currentColor" strokeWidth="1.6" strokeDasharray="2 6" opacity=".45" vectorEffect="non-scaling-stroke" />
        <circle cx="484" cy="20" r="3" fill="currentColor" />
      </svg>
      <p className="mt-3 text-muted">
        {carryOnly ? (
          <>
            {league} players who tore an ACL or Achilles during the {label} season and were still recovering going into the {fromLabel}{" "}
            season, with {nba ? "" : "surface, "}game context and recovery status. Not a complete list of {label} tears: full-season
            tracking starts in {fromLabel}.{" "}
          </>
        ) : (
          <>Confirmed ACL and Achilles tears we track in the {label} season, with {nba ? "" : "surface, "}game context and recovery status.{" "}</>
        )}
        <Link href={playersPath(league)} className="text-teal hover:underline">All players →</Link>{" "}
        <Link href={nba ? "/guides#nba" : "/guides"} className="text-teal hover:underline">Data guides →</Link>
      </p>
      {!isCurrent && (
        <p className="mt-3 text-sm text-muted">
          {carryOnly ? "Carryover list, not a full-season archive." : "Archive season."}{" "}
          <Link href={homePath(league)} className="text-teal hover:underline">Go to the current {seasonLabel(league, info.current)} season →</Link>
        </p>
      )}
    </header>
  );

  if (failed || !carry) {
    return (
      <>
        {renderHeader()}
        <p className="mt-8 rounded-xl border border-border bg-surface p-4 text-muted">
          Tear data is temporarily unavailable. Please check back shortly.
        </p>
      </>
    );
  }

  const s = computeStats(rows);
  const lastModified = [...rows, ...carry.stillRecovering].reduce<string | null>(
    (m, r) => (r.lastModified && (!m || r.lastModified > m) ? r.lastModified : m),
    null,
  );
  const dataset = datasetJsonLd({
    id: `${pageUrl || SITE_URL}/#dataset-${season}`,
    name: carryOnly ? `${league} ACL & Achilles Tears Still Recovering in ${fromLabel}, From the ${label} Season` : `${league} ACL & Achilles Tears, ${label} Season`,
    description: carryOnly
      ? `Torn ACL and Achilles tears from the ${label} ${league} season whose players were still recovering going into the ${fromLabel} season (carryovers only, not a complete list of ${label} tears), including tear date, team, position, game context, ${nba ? "" : "playing surface, "}mechanism and recovery stage.`
      : nba
      ? `Tracked torn ACL and Achilles tears in the ${label} NBA season (Summer League, offseason, preseason, regular season and playoffs), including tear date, team, position, game context, mechanism and recovery stage.`
      : `Tracked torn ACL and Achilles tears in the ${season} ${LEAGUE} season (offseason, preseason and regular season), including tear date, team, position, game context, playing surface, mechanism and recovery stage.`,
    url: pageUrl || SITE_URL,
    league,
    season: label,
    dateModified: lastModified ?? undefined,
    keywords: nba
      ? [`NBA ACL tears ${label}`, `NBA Achilles tears ${label}`, "torn ACL", "torn Achilles", "recovery"]
      : [`${LEAGUE} ACL tears ${season}`, `${LEAGUE} Achilles tears ${season}`, "torn ACL", "torn Achilles", "artificial turf", "natural grass", "recovery"],
    ...(nba ? { playingSurface: false, spatialCoverage: "United States and Canada" } : {}),
  });
  const faq = trackerFaq(rows, league, label, carryOnly ? { fromLabel, returnPlace: LEAGUE_CONFIG[league].returnPlace } : undefined);
  const teams = new Set(rows.map((r) => r.team).filter(Boolean)).size;
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${pageUrl || SITE_URL}/#faq`,
    mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  // Past seasons: sparklines stop at the season's last tear instead of running to today.
  const wk = weeklySeries(rows, isCurrent ? new Date() : new Date(0));
  const span = wk ? `per week since ${formatDate(wk.start)}` : "";
  const stats: StatItem[] = [
    { label: carryOnly ? "Carryover tears" : "Tracked tears", value: String(s.total), num: s.total, spark: wk ? { data: wk.total, color: "var(--color-rupture)", title: `All tears ${span}` } : undefined },
    { label: "ACL", value: String(s.acl), num: s.acl, tone: "text-teal", icon: "ACL", spark: wk ? { data: wk.acl, color: "var(--color-teal)", title: `ACL tears ${span}` } : undefined },
    { label: "Achilles", value: String(s.achilles), num: s.achilles, tone: "text-amber", icon: "Achilles", spark: wk ? { data: wk.achilles, color: "var(--color-amber)", title: `Achilles tears ${span}` } : undefined },
    nba
      ? {
          label: "In-game",
          value: s.inGamePct == null ? "—" : `${s.inGamePct}%`,
          num: s.inGamePct ?? undefined,
          suffix: "%",
          sub: s.total ? `${s.inGame} of ${s.total} tear${s.total === 1 ? "" : "s"} came in games · ${s.total - s.inGame} practice/offseason` : "no tears yet",
        }
      : {
          label: "Artificial turf",
          value: s.artificialPct == null ? "—" : `${s.artificialPct}%`,
          num: s.artificialPct ?? undefined,
          suffix: "%",
          sub: s.games ? `of ${s.games} game-day tear${s.games === 1 ? "" : "s"} · ${s.naturalPct}% grass/hybrid` : "no game-day tears yet",
        },
    {
      label: "Non-contact",
      value: s.nonContactPct == null ? "—" : `${s.nonContactPct}%`,
      num: s.nonContactPct ?? undefined,
      suffix: "%",
      sub: s.mechanismKnown ? `where known (n=${s.mechanismKnown})` : "mechanism unknown",
    },
  ];
  const showCarry = carry.stillRecovering.length > 0 || carry.prevPlayers > 0;

  return (
    <>
      {isCurrent && !nba && <script type="application/ld+json" dangerouslySetInnerHTML={ld(organizationJsonLd)} />}
      <script type="application/ld+json" dangerouslySetInnerHTML={ld({ "@context": "https://schema.org", ...dataset })} />
      {faq.length > 0 && <script type="application/ld+json" dangerouslySetInnerHTML={ld(faqLd)} />}
      {renderHeader({
        updated: lastModified,
      })}
      <p className="sr-only" data-summary>
        {carryOnly ? (
          <>
            Rupture Report lists {s.total} torn ACL and Achilles tear{s.total === 1 ? "" : "s"} from the {label} {league} season whose{" "}
            {s.total === 1 ? "player was" : "players were"} still recovering going into the {fromLabel} season: {s.acl} ACL and {s.achilles}{" "}
            Achilles across {teams} team{teams === 1 ? "" : "s"}. This is not a complete count of {label} tears.
          </>
        ) : (
          <>
            Rupture Report tracks {s.total} torn ACL and Achilles tear{s.total === 1 ? "" : "s"} in the {label} {league} season:{" "}
            {s.acl} ACL and {s.achilles} Achilles across {teams} team{teams === 1 ? "" : "s"}.
          </>
        )}
        {carry.prevPlayers > 0 && (
          <> {carry.prevReturnedPlayers} of {carry.prevPlayers} players from the {seasonLabel(league, carry.prevSeason)} season are back on the {LEAGUE_CONFIG[league].returnPlace}.</>
        )}
        {lastModified && (
          <> Last updated <time dateTime={lastModified}>{formatUpdatedET(lastModified)}</time>.</>
        )}
      </p>
      {isCurrent && <HubShortcuts league={league} rows={rows} earlier={earlier} />}
      <StatStrip stats={stats} />
      {nba ? <PositionBreakdown rows={rows} /> : <SurfaceBreakdown rows={rows} />}
      <InjuryTracker
        rows={rows}
        heading={carryOnly ? `${label} tears still recovering in ${fromLabel}` : `${label} season tears`}
        empty={carryOnly ? `No ${label} carryover tears tracked.` : `No tears tracked for the ${label} season yet.`}
        league={league}
      />
      <AdSlot slot="B" />
      {showCarry && (
        <section aria-labelledby="carryover-heading" className="rr-gap-lg">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 id="carryover-heading" className="text-2xl font-[650]">Still recovering from previous seasons</h2>
              <p className="mt-1 text-sm text-muted">
                Tears from earlier seasons whose latest stage isn&apos;t &ldquo;Returned&rdquo;. Not counted in {label} totals.
              </p>
            </div>
            {carry.prevPlayers > 0 && (
              <p className="glass rounded-xl border px-4 py-2 text-sm" data-carryover-stat>
                <span className="text-xl font-bold tabular-nums text-teal">{carry.prevReturnedPlayers}</span>{" "}
                <span className="text-muted">of {carry.prevPlayers} {seasonLabel(league, carry.prevSeason)} players back on the {LEAGUE_CONFIG[league].returnPlace}</span>
              </p>
            )}
          </div>
          {carry.stillRecovering.length > 0 ? (
            <InjuryTracker
              rows={carry.stillRecovering}
              filters={false}
              idPrefix="carry"
              heading="Still recovering from previous seasons"
              showYear
              league={league}
            />
          ) : (
            <p className="mt-4 rounded-xl border border-border bg-surface p-4 text-muted">
              Every tracked player from earlier seasons has returned.
            </p>
          )}
        </section>
      )}
      {faq.length > 0 && (
        <section aria-labelledby="faq-heading" className="rr-gap-lg">
          <h2 id="faq-heading" className="text-2xl font-[650]">Frequently asked questions</h2>
          <dl className="mt-4 divide-y divide-border rounded-xl border border-border bg-surface">
            {faq.map((f) => (
              <div key={f.q} className="p-4">
                <dt className="font-semibold">{f.q}</dt>
                <dd className="mt-1.5 text-base text-muted">{f.a}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}
      <AdSlot slot="C" />
    </>
  );
}

export function HubSkeleton() {
  // Mirrors the hub layout (eyebrow, title, 5 stat cards, breakdown card, filters, table/cards) so nothing jumps on load.
  return (
    <div aria-busy="true" aria-label="Loading tear data">
      <Shim className="h-3.5 w-44" />
      <Shim className="mt-3 h-9 w-4/5 sm:h-12 sm:w-2/3" />
      <Shim className="mt-3 h-4 w-full max-w-xl" />
      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-5">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="rounded-xl border border-border bg-surface/60 p-4">
            <Shim className="h-2.5 w-20" />
            <Shim className="mt-3 h-7 w-14" />
            <Shim className="mt-3 h-5 w-full max-w-[120px]" />
          </div>
        ))}
      </div>
      <div className="mt-4 rounded-xl border border-border bg-surface/60 p-4">
        <Shim className="h-3 w-40" />
        {[82, 64, 30, 96].map((w, i) => (
          <div key={i} className="mt-4 flex items-center gap-3">
            <Shim className="h-3.5 w-24 shrink-0" />
            <Shim className="h-4" />
            <div className="h-4 rounded-md bg-border/40" style={{ width: `${w * 0.6}%` }} />
          </div>
        ))}
      </div>
      <div className="mt-8 flex flex-wrap gap-2">
        {[180, 130, 110, 120].map((w, i) => (
          <div key={i} style={{ width: w }}><Shim className="h-9" /></div>
        ))}
      </div>
      <div className="mt-4 hidden overflow-hidden rounded-xl border border-border md:block">
        <div className="h-10 bg-surface" />
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="flex items-center gap-4 border-t border-border px-4 py-3">
            <Shim className="h-8 w-8 shrink-0 !rounded-full" />
            <Shim className="h-3.5 w-36" />
            <Shim className="ml-6 h-3.5 w-12" />
            <Shim className="h-5 w-14 !rounded-sm" />
            <Shim className="h-3.5 w-16" />
            <Shim className="h-2 w-24" />
            <Shim className="h-3.5 w-20" />
          </div>
        ))}
      </div>
      <ul className="mt-4 divide-y divide-border overflow-hidden rounded-xl border border-border md:hidden">
        {Array.from({ length: 6 }).map((_, i) => (
          <li key={i} className="px-3.5 py-3">
            <div className="flex items-center gap-3">
              <Shim className="h-9 w-9 shrink-0 !rounded-full" />
              <div className="flex-1"><Shim className="h-4 w-36" /><Shim className="mt-1.5 h-3 w-28" /></div>
              <Shim className="h-5 w-14 !rounded-sm" />
            </div>
            <div className="mt-2 flex justify-between pl-12"><Shim className="h-3 w-28" /><Shim className="h-2 w-20" /></div>
          </li>
        ))}
      </ul>
    </div>
  );
}
