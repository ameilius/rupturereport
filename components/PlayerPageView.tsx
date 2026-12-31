import { Shim } from "@/components/Shim";
import type { Metadata } from "next";
import Link from "next/link";
import ShareButton from "@/components/ShareButton";
import TrackEvent from "@/components/TrackEvent";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";
import { PlayerAvatar, TeamLogo } from "@/components/TeamImages";
import { bioLine, formatDate, humanize, formatUpdatedET } from "@/lib/format";
import {
  STAGE_LABELS,
  formatInjuryType,
  getInjuredPlayersList,
  getPlayerBySlug,
  type Injury,
  type PlayerDetail,
  type PlayerListItem,
} from "@/lib/players";
import { contrast, localImage, teamColors } from "@/lib/images";
import { RecoveryStepper } from "@/components/RecoveryProgress";
import InjuryBodyIcon, { injuryCaption } from "@/components/InjuryBodyIcon";
import { trackDates } from "@/lib/recovery";
import { tearContext, tearSide } from "@/lib/tear-context";
import { playerOgImage } from "@/lib/og";
import { organizationRef } from "@/lib/structured-data";
import { cfg, homePath, playerPath, playersPath, seasonLabel, type League } from "@/lib/leagues";
import { conditionAnatomy, conditionName, injurySentence, playerInjuryFacts } from "@/lib/summaries";
import { playerFaq, playerSeoDescription, playerSeoTitle } from "@/lib/player-seo";
import { getSeasonInfo } from "@/lib/seasons";
import RelatedPlayers from "@/components/RelatedPlayers";
import AdSlot from "@/components/AdSlot";
import { KeyNumbers, PageHistory, SameTeam, TimelineCompare, WhatHappened } from "@/components/PlayerEnrichment";
import { getNarrative } from "@/lib/narratives";
import { getPlayerInsights, type PlayerInsights } from "@/lib/player-insights";
import { playerSources } from "@/lib/sources";
import { editorRef } from "@/lib/editorial";

const siteUrl = "https://rupturereport.com";

type Props = { params: Promise<{ slug: string }>; league?: League };

async function loadPlayer(slug: string, league: League): Promise<PlayerDetail | null> {
  await connection();
  return getPlayerBySlug(slug, league);
}

function describe(d: PlayerDetail, league: League): { title: string; documentTitle: string; description: string } {
  const { title, documentTitle } = playerSeoTitle(d, league);
  return { title, documentTitle, description: playerSeoDescription(d, league) };
}

export async function playerMetadata({ params, league = "NFL" }: Props): Promise<Metadata> {
  const { slug } = await params;
  const canonical = playerPath(league, slug);
  let data: PlayerDetail | null = null;
  try {
    data = await loadPlayer(slug, league);
  } catch {
    data = null;
  }
  if (!data) {
    return { title: "Player not found", robots: { index: false } };
  }
  const { title, documentTitle, description } = describe(data, league);
  const og = playerOgImage(data, league);
  return {
    title: { absolute: documentTitle },
    description,
    alternates: { canonical },
    openGraph: {
      type: "profile",
      url: canonical,
      title,
      description,
      siteName: "Rupture Report",
      firstName: data.player.firstName,
      lastName: data.player.lastName,
      images: [og],
    },
    twitter: { card: "summary_large_image", title, description, images: [og.url] },
  };
}

export default function PlayerPageView({ params, league = "NFL" }: Props) {
  return (
    <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-16">
      <nav aria-label="Breadcrumb" className="text-sm text-muted">
        <ol className="flex flex-wrap gap-2">
          <li>
            <Link href={homePath(league)} className="hover:text-teal">
              {league === "NBA" ? "NBA" : "Home"}
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href={playersPath(league)} className="hover:text-teal">
              Players
            </Link>
          </li>
        </ol>
      </nav>
      <Suspense fallback={<PlayerSkeleton />}>
        <PlayerContent params={params} league={league} />
      </Suspense>
    </main>
  );
}

function PlayerSkeleton() {
  // Mirrors header card, recovery stepper and tear card.
  return (
    <div aria-busy="true" aria-label="Loading player">
      <Shim className="mt-1 h-3.5 w-32" />
      <div className="mt-6 flex items-center gap-5 rounded-2xl border border-border bg-surface/60 p-4 sm:gap-7">
        <Shim className="h-[118px] w-[118px] shrink-0 !rounded-full" />
        <div className="min-w-0 flex-1">
          <Shim className="h-8 w-3/4 sm:h-12" />
          <Shim className="mt-3 h-5 w-1/2" />
          <Shim className="mt-3 h-6 w-40 !rounded-sm" />
          <Shim className="mt-3 h-4 w-32" />
        </div>
      </div>
      <div className="mt-6 rounded-2xl border border-border bg-surface/60 p-4">
        <Shim className="h-3 w-36" />
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-5">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="flex items-center gap-3 sm:flex-col">
              <Shim className="h-6 w-6 !rounded-full" /><Shim className="h-3 w-16" />
            </div>
          ))}
        </div>
      </div>
      <Shim className="mt-6 h-4 w-full" />
      <Shim className="mt-2 h-4 w-2/3" />
      <div className="mt-6 h-72 rounded-2xl border border-border bg-surface/60" />
    </div>
  );
}

async function PlayerContent({ params, league = "NFL" }: Props) {
  const nba = league === "NBA";
  const { slug } = await params;
  const data = await loadPlayer(slug, league);
  if (!data) notFound();
  const { player, injuries, lastModified } = data;
  const { title, description } = describe(data, league);
  const faq = playerFaq(data, league);
  let related: PlayerListItem[] = [];
  let currentSeason: number | null = null;
  let insights: PlayerInsights | null = null;
  try {
    [related, currentSeason, insights] = await Promise.all([
      getInjuredPlayersList(league),
      getSeasonInfo(league).then((i) => i.current),
      getPlayerInsights(data, league).catch(() => null),
    ]);
  } catch {
    related = [];
  }
  const narrative = getNarrative(league, player.slug);
  const sources = [...playerSources(injuries), ...(narrative?.sources ?? [])].filter((u, i, a) => a.indexOf(u) === i);
  const url = `${siteUrl}${playerPath(league, player.slug)}`;
  const bio = bioLine(player);
  const [tp, ts] = teamColors(player.team?.abbreviation ?? null, league);
  // Most visible team colour on the dark background, for thin accents.
  const accent = contrast(tp, "#0B0F14") >= contrast(ts, "#0B0F14") ? tp : ts;
  const shareType = injuries[0] ? formatInjuryType(injuries[0].injuryType) : "Injury";
  const summaries = injuries.map((i) => injurySentence(playerInjuryFacts(player, i)));
  const headshot = localImage(player.headshotPath);
  const personImage = headshot ? `${siteUrl}${headshot}` : null;
  const ogImage = `${siteUrl}${playerOgImage(data, league).url}`;
  const published = player.createdAt ?? null;
  const conditions = injuries.map((i) => {
    const anatomy = conditionAnatomy(i.injuryType);
    return {
      "@type": "MedicalCondition",
      "@id": `${url}#injury-${i.id}`,
      name: `${conditionName(i.injuryType)}, ${seasonLabel(league, i.season ?? 0)} season`,
      ...(anatomy ? { associatedAnatomy: { "@type": "AnatomicalStructure", name: anatomy } } : {}),
      description: injurySentence(playerInjuryFacts(player, i)),
    };
  });

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: title,
        description,
        isPartOf: { "@type": "WebSite", name: "Rupture Report", url: siteUrl },
        about: [{ "@id": `${url}#person` }, ...conditions.map((c) => ({ "@id": c["@id"] }))],
        breadcrumb: { "@id": `${url}#breadcrumb` },
        primaryImageOfPage: { "@type": "ImageObject", url: ogImage },
        ...(published ? { datePublished: published } : {}),
        ...(lastModified ? { dateModified: lastModified } : {}),
        ...(narrative ? { lastReviewed: narrative.reviewed, reviewedBy: editorRef } : {}),
      },
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline: title.slice(0, 110),
        description,
        url,
        mainEntityOfPage: { "@id": `${url}#webpage` },
        image: [ogImage, ...(personImage ? [personImage] : [])],
        ...(published ? { datePublished: published } : {}),
        ...(lastModified ? { dateModified: lastModified } : {}),
        author: organizationRef,
        ...(narrative ? { editor: editorRef } : {}),
        publisher: organizationRef,
        ...(sources.length ? { citation: sources } : {}),
        about: [{ "@id": `${url}#person` }, ...conditions.map((c) => ({ "@id": c["@id"] }))],
        ...(summaries.length ? { abstract: summaries.join(" ") } : {}),
        inLanguage: "en-US",
      },
      ...conditions,
      {
        "@type": "Person",
        "@id": `${url}#person`,
        name: player.fullName,
        givenName: player.firstName,
        familyName: player.lastName,
        url,
        ...(personImage ? { image: personImage } : {}),
        ...(player.position ? { jobTitle: `${league} ${player.position}` } : {}),
        ...(player.dob ? { birthDate: player.dob.slice(0, 10) } : {}),
        ...(player.heightIn ? { height: { "@type": "QuantitativeValue", value: player.heightIn, unitCode: "INH", unitText: "in" } } : {}),
        ...(player.weightLb ? { weight: { "@type": "QuantitativeValue", value: player.weightLb, unitCode: "LBR", unitText: "lb" } } : {}),
        ...(player.team
          ? {
              memberOf: {
                "@type": "SportsTeam",
                name: player.team.name,
                sport: cfg(league).sport,
              },
            }
          : {}),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
          ...(nba ? [{ "@type": "ListItem", position: 2, name: "NBA", item: `${siteUrl}/nba` }] : []),
          {
            "@type": "ListItem",
            position: nba ? 3 : 2,
            name: "Players",
            item: `${siteUrl}${playersPath(league)}`,
          },
          { "@type": "ListItem", position: nba ? 4 : 3, name: player.fullName, item: url },
        ],
      },
      ...(faq.length
        ? [
            {
              "@type": "FAQPage",
              "@id": `${url}#faq`,
              isPartOf: { "@id": `${url}#webpage` },
              mainEntity: faq.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            },
          ]
        : []),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <div style={{ "--tp": tp, "--ts": ts, "--accent": accent } as React.CSSProperties}>
      <header className="relative mt-6 flex flex-col items-start gap-4 overflow-hidden rounded-2xl border border-border bg-surface p-4 sm:flex-row sm:items-center sm:gap-7"
        style={{ borderLeft: `4px solid ${tp}` }}>
        <span aria-hidden="true" className="rr-ticks pointer-events-none absolute inset-0" style={{ backgroundColor: "transparent" }} />
        <div className="relative shrink-0">
          <PlayerAvatar
            name={player.fullName}
            team={player.team?.abbreviation ?? null}
            headshotPath={player.headshotPath}
            size={112}
            priority
            league={league}
          />
        </div>
        <div className="relative min-w-0">
        <h1 className="rr-h1 font-bold tracking-tight">
          {player.fullName}
        </h1>
        <p className="mt-3 flex items-center gap-2 text-lg text-text/80">
          {player.team && (
            <TeamLogo
              abbr={player.team.abbreviation}
              name={player.team.name}
              logoPath={player.team.logoPath}
              size={28}
              league={league}
            />
          )}
          {[player.position, player.team?.name].filter(Boolean).join(" · ") ||
            league}
          {player.statusNote && (
            <span className="rounded-sm border border-border bg-bg/60 px-2.5 py-0.5 text-xs font-medium text-text/80" data-status-note>
              {player.statusNote}
            </span>
          )}
        </p>
        {bio && <p className="mt-1.5 text-sm text-muted" data-bio>{bio}</p>}
        {injuries[0] && (() => {
          const i0 = injuries[0];
          const side = tearSide(i0);
          const ctx = tearContext(i0, league);
          const ach = i0.injuryType === "Achilles";
          return (
            <p className="mt-3 flex flex-wrap items-center gap-2 text-sm" data-tear-badge>
              <span className={`rr-pop inline-flex items-center gap-1.5 rounded-sm border px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider ${ach ? "border-amber/40 bg-amber/15 text-amber" : "border-teal/40 bg-teal/15 text-teal"}`}>
                <span className={`h-1.5 w-1.5 rounded-full ${ach ? "bg-amber" : "bg-teal"}`} aria-hidden="true" />
                {formatInjuryType(i0.injuryType)}{side ? ` · ${side}` : ""}
              </span>
              {ctx && <span className="font-medium text-text/80">{ctx}</span>}
            </p>
          );
        })()}
        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
          {lastModified && (
            <p className="text-sm text-text/70">
              Last updated{" "}
              <time dateTime={lastModified}>{formatUpdatedET(lastModified)}</time>
            </p>
          )}
          {narrative && (
            <p className="text-sm text-text/70">
              Reviewed <time dateTime={narrative.reviewed}>{formatDate(narrative.reviewed)}</time>
            </p>
          )}
          <TrackEvent
            name="view_player"
            params={{
              league: league.toLowerCase(),
              player_slug: player.slug,
              injury_type: injuries[0]?.injuryType ?? undefined,
              team: player.team?.abbreviation ?? undefined,
            }}
          />
          <ShareButton
            url={url}
            title={`${player.fullName} ${shareType} Recovery Tracker | Rupture Report`}
            text={`${player.fullName}${player.team ? ` (${player.team.name})` : ""} — ${shareType} recovery tracker | Rupture Report`}
          />
        </div>
        </div>
      </header>
      {injuries[0] && (() => {
        const latest = injuries[0].updates.at(-1);
        return (
          <section aria-labelledby="recovery-progress" className="glass lift mt-6 rounded-2xl border p-4">
            <h2 id="recovery-progress" className="text-xs font-semibold uppercase tracking-wider text-muted">
              Recovery progress{injuries.length > 1 ? ` · latest tear (${formatInjuryType(injuries[0].injuryType)}, ${seasonLabel(league, injuries[0].season ?? 0)} season)` : ""}
            </h2>
            <div className="mt-4">
              <RecoveryStepper
                stage={latest?.stage ?? null}
                stageLabel={latest ? STAGE_LABELS[latest.stage] : null}
                dates={trackDates(injuries[0].updates)}
              />
            </div>
          </section>
        );
      })()}
      {summaries.length > 0 && (
        <div className="mt-6 space-y-2 text-base leading-relaxed text-text" data-summary>
          <p>{summaries[0]}</p>
          {summaries.length > 1 && (
            <p className="text-muted">
              Earlier: {summaries.slice(1).map((t, idx) => (
                <span key={idx}>{idx > 0 && " "}{seasonLabel(league, injuries[idx + 1].season ?? 0)} season: {t}</span>
              ))}
            </p>
          )}
        </div>
      )}

      {insights && injuries[0] && <KeyNumbers insights={insights} injury={injuries[0]} league={league} />}
      {narrative && <WhatHappened narrative={narrative} sources={sources} />}

      {injuries.length === 0 ? (
        <p className="mt-8 rounded-xl border border-border bg-surface p-4 text-muted">
          No injuries recorded for this player yet.
        </p>
      ) : (
        <div className="mt-8 space-y-8">
          <InjuryCard injury={injuries[0]} primary league={league} />
          {injuries.length > 1 && (
            <section aria-labelledby="earlier-tears" className="space-y-8">
              <h2 id="earlier-tears" className="border-l-4 pl-3 text-2xl font-[650]" style={{ borderLeftColor: "var(--accent)" }}>
                Earlier tears
              </h2>
              {injuries.slice(1).map((injury) => (
                <InjuryCard key={injury.id} injury={injury} league={league} />
              ))}
            </section>
          )}
        </div>
      )}
      {insights && injuries[0] && (
        <TimelineCompare insights={insights} injury={injuries[0]} league={league} name={player.fullName} />
      )}
      <AdSlot slot="A" />
      {faq.length > 0 && (
        <section aria-labelledby="player-faq" className="rr-gap-lg" data-player-faq>
          <h2 id="player-faq" className="border-l-4 pl-3 text-2xl font-[650]" style={{ borderLeftColor: "var(--accent)" }}>
            {player.fullName} injury FAQ
          </h2>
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
      {insights && <SameTeam insights={insights} league={league} />}
      <RelatedPlayers
        league={league}
        slug={player.slug}
        teamAbbr={player.team?.abbreviation ?? null}
        teamName={player.team?.name ?? null}
        injuryType={injuries[0]?.injuryType ?? null}
        season={injuries[0]?.season ?? null}
        currentSeason={currentSeason}
        players={related}
        stage={injuries[0]?.updates.at(-1)?.stage ?? null}
      />
      <AdSlot slot="C" />
      <PageHistory injuries={injuries} lastModified={lastModified} reviewed={narrative?.reviewed ?? null} playerName={player.fullName} />
      </div>
    </>
  );
}

function Fact({ label, value }: { label: string; value: React.ReactNode }) {
  if (value == null || value === "") return null;
  return (
    <div>
      <dt className="text-xs font-semibold uppercase tracking-wider text-muted">
        {label}
      </dt>
      <dd className="mt-1">{value}</dd>
    </div>
  );
}

function InjuryCard({ injury, primary = false, league = "NFL" }: { injury: Injury; primary?: boolean; league?: League }) {
  const nba = league === "NBA";
  const type = formatInjuryType(injury.injuryType);
  const stadium = injury.stadium;
  const surface = stadium
    ? [humanize(stadium.surfaceType), stadium.surfaceBrand]
        .filter(Boolean)
        .join(" · ")
    : injury.practiceSurface
      ? `${humanize(injury.practiceSurface)} (practice field)`
      : null;
  const location = stadium
    ? [stadium.name, [stadium.city, stadium.state].filter(Boolean).join(", ")]
        .filter(Boolean)
        .join(" — ")
    : null;

  return (
    <article
      aria-labelledby={`injury-${injury.id}`}
      className="glass lift rounded-2xl border border-l-4 p-4"
      style={{ borderLeftColor: "var(--accent)" }}
    >
      <div className="flex flex-wrap items-center gap-3">
        <span className={`rounded-sm px-3 py-1 text-sm font-semibold ${injury.injuryType === "ACL" ? "bg-teal/15 text-teal" : "bg-amber/15 text-amber"}`}>
          {type}
        </span>
        <h2 id={`injury-${injury.id}`} className="text-2xl font-[650] underline decoration-2 underline-offset-8" style={{ textDecorationColor: "var(--accent)" }}>
          {type} tear
          {injury.season != null && <> · {seasonLabel(league, injury.season)} season</>}
          {injury.injuryDate && (
            <>
              {" "}
              ·{" "}
              <time dateTime={injury.injuryDate.slice(0, 10)}>
                {formatDate(injury.injuryDate)}
              </time>
            </>
          )}
        </h2>
      </div>

      <div className="mt-6 flex flex-col gap-6 sm:flex-row sm:items-start">
        <figure className="flex shrink-0 flex-col items-center rounded-xl border border-border bg-bg/50 px-5 py-4">
          <InjuryBodyIcon type={injury.injuryType} side={injury.bodySide} size={120} />
          <figcaption className={`mt-2 text-sm font-semibold ${injury.injuryType === "ACL" ? "text-teal" : injury.injuryType === "Achilles" ? "text-amber" : "text-muted"}`}>
            {injuryCaption(injury.injuryType, injury.bodySide)}
          </figcaption>
        </figure>
      <dl className="grid flex-1 grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <Fact
          label={nba ? "Season / game" : "Season / week"}
          value={
            injury.season || injury.week
              ? [injury.season != null ? seasonLabel(league, injury.season) : null, injury.week ? `${nba ? "Game" : "Week"} ${injury.week}` : null]
                  .filter(Boolean)
                  .join(" · ")
              : null
          }
        />
        <Fact label="Phase" value={humanize(injury.phase)} />
        <Fact
          label="Opponent"
          value={
            injury.opponent
              ? `${injury.homeAway === "away" ? "@ " : injury.homeAway === "home" || nba ? "vs " : ""}${injury.opponent.name}`
              : null
          }
        />
        {location || !injury.practiceVenue ? (
          <Fact label={nba ? "Arena" : "Stadium"} value={location} />
        ) : (
          <Fact label="Practice site" value={injury.practiceVenue} />
        )}
        {!nba && <Fact label="Surface" value={surface} />}
        <Fact label="Mechanism" value={humanize(injury.mechanism)} />
        <Fact label="Side" value={humanize(injury.bodySide)} />
        <Fact
          label="Source"
          value={
            injury.source ? (
              /^https?:\/\//.test(injury.source) ? (
                <a
                  href={injury.source}
                  rel="noopener nofollow"
                  target="_blank"
                  className="break-all text-teal underline underline-offset-2 hover:no-underline"
                >
                  {new URL(injury.source).hostname.replace(/^www\./, "")}
                </a>
              ) : (
                injury.source
              )
            ) : null
          }
        />
      </dl>
      </div>

      {injury.severityNotes && (
        <p className="mt-6 text-muted">{injury.severityNotes}</p>
      )}

      <RecoveryTimeline injury={injury} primary={primary} />
    </article>
  );
}

function RecoveryTimeline({ injury, primary = false }: { injury: Injury; primary?: boolean }) {
  const updates = injury.updates;
  const latest = updates.at(-1);
  const reinjured = latest?.stage === "reinjured";

  return (
    <section className="mt-8" aria-labelledby={`timeline-${injury.id}`}>
      <h3 id={`timeline-${injury.id}`} className="border-l-4 pl-3 text-2xl font-[650]" style={{ borderLeftColor: "var(--accent)" }}>
        Recovery timeline
      </h3>
      <p className="mt-1 text-sm text-muted">
        Current stage:{" "}
        <strong className={`rounded-md border-l-[3px] bg-bg/60 px-2 py-0.5 ${reinjured ? "text-amber" : "text-teal"}`} style={{ borderLeftColor: "var(--accent)" }}>
          {latest ? STAGE_LABELS[latest.stage] : "Awaiting update"}
        </strong>
      </p>

      {!primary && (
        <div className="mt-4">
          <RecoveryStepper
            stage={latest?.stage ?? null}
            stageLabel={latest ? STAGE_LABELS[latest.stage] : null}
            dates={trackDates(updates)}
          />
        </div>
      )}

      {updates.length > 0 ? (
        <ol className="mt-8 space-y-6 border-l border-border pl-6">
          {[...updates].reverse().map((u) => (
            <li key={u.id} className="relative">
              <span
                aria-hidden="true"
                className={`absolute -left-[31px] top-1.5 h-3 w-3 rounded-full ${u.stage === "reinjured" ? "bg-amber" : "bg-teal"}`}
              />
              <p className="text-sm text-muted">
                {u.updateDate && (
                  <time dateTime={u.updateDate.slice(0, 10)}>
                    {formatDate(u.updateDate)}
                  </time>
                )}{" "}
                · {STAGE_LABELS[u.stage]}
              </p>
              {u.statusLabel && (
                <p className="mt-1 font-medium">{u.statusLabel}</p>
              )}
              {u.notes && <p className="mt-1 text-muted">{u.notes}</p>}
              {u.source && /^https?:\/\//.test(u.source) && (
                <a
                  href={u.source}
                  rel="noopener nofollow"
                  target="_blank"
                  className="mt-1 inline-block text-sm text-teal underline underline-offset-2 hover:no-underline"
                >
                  Source
                </a>
              )}
            </li>
          ))}
        </ol>
      ) : (
        <p className="mt-6 text-sm text-muted">No progress updates yet.</p>
      )}
    </section>
  );
}
