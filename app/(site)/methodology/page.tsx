import type { Metadata } from "next";
import Link from "next/link";
import Byline from "@/components/Byline";
import { EmailLink } from "@/components/EmailLink";
import { formatDate } from "@/lib/format";
import { defaultOgImage } from "@/lib/og";
import { MIN_MEDIAN_N, editorRef } from "@/lib/editorial";
import { SITE_NAME, SITE_URL, breadcrumbJsonLd, organizationRef } from "@/lib/structured-data";

/** Bump when this page's rules change, and add a changelog entry. */
const REVIEWED = "2026-12-14";
const title = "Methodology & Corrections Policy";
const description =
  "How Rupture Report counts NFL and NBA ACL and Achilles tears: what qualifies, sourcing, recovery stages, computed stats, editorial review and how corrections work.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/methodology" },
  openGraph: { type: "article", url: "/methodology", title: `${title} | ${SITE_NAME}`, description, images: [defaultOgImage] },
  twitter: { card: "summary_large_image", title: `${title} | ${SITE_NAME}`, description, images: [defaultOgImage.url] },
};

const ld = (o: unknown) => ({ __html: JSON.stringify(o).replace(/</g, "\\u003c") });
const link = "text-teal underline underline-offset-2 hover:no-underline";
const H2 = ({ id, children }: { id: string; children: React.ReactNode }) => (
  <h2 id={id} className="scroll-mt-24 text-2xl font-[650] text-text">{children}</h2>
);

export default function MethodologyPage() {
  const json = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${SITE_URL}/methodology#article`,
    url: `${SITE_URL}/methodology`,
    headline: title,
    description,
    datePublished: REVIEWED,
    dateModified: REVIEWED,
    author: organizationRef,
    editor: editorRef,
    publisher: organizationRef,
    inLanguage: "en-US",
  };
  return (
    <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <script type="application/ld+json" dangerouslySetInnerHTML={ld(json)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={ld(breadcrumbJsonLd([["Home", "/"], ["Methodology", "/methodology"]]))} />
      <nav aria-label="Breadcrumb" className="text-sm text-muted"><Link href="/" className="hover:text-teal">Home</Link></nav>
      <h1 className="rr-h1 mt-6 font-bold tracking-tight">Methodology &amp; corrections policy</h1>
      <p className="mt-4 text-sm text-muted">
        <Byline /> · Reviewed <time dateTime={REVIEWED}>{formatDate(REVIEWED)}</time> ·{" "}
        <Link href="/changelog" className="text-teal hover:underline">Changelog</Link>
      </p>
      <p className="mt-6 text-lg text-text/90">
        {SITE_NAME} tracks confirmed ACL and Achilles tears in the NFL and the NBA, from the day of the injury to the day the player
        returns. This page explains exactly what we count, where the facts come from, how the numbers are computed and how we fix
        mistakes.
      </p>

      <nav aria-label="On this page" className="mt-8 rounded-2xl border border-border bg-surface p-4 text-sm">
        <p className="text-xs font-semibold uppercase tracking-wider text-muted">On this page</p>
        <ul className="mt-2 grid gap-1.5 sm:grid-cols-2">
          {[["what-counts", "What counts as a tear"], ["sources", "Sources"], ["fields", "What we record"], ["stages", "Recovery stages"], ["numbers", "How the numbers are computed"], ["editorial", "Editorial review"], ["corrections", "Corrections policy"], ["limits", "Limits of the data"]].map(([id, t]) => (
            <li key={id}><a href={`#${id}`} className={link}>{t}</a></li>
          ))}
        </ul>
      </nav>

      <section className="mt-10 space-y-4 text-muted">
        <H2 id="what-counts">What counts as a tear</H2>
        <ul className="list-disc space-y-2 pl-6">
          <li><span className="text-text">Confirmed full ruptures only.</span> We count a torn ACL or a torn (ruptured) Achilles tendon once it is confirmed. Partial tears are not counted, and neither are &ldquo;feared&rdquo; or &ldquo;potential&rdquo; tears; those wait until a confirmation is reported, and are dropped if it never comes.</li>
          <li><span className="text-text">Every setting.</span> Tears in games, practices, workouts, camps and the offseason all count. NFL seasons cover the offseason, preseason and regular season; NBA seasons cover Summer League, the offseason, preseason, regular season and playoffs.</li>
          <li><span className="text-text">Leagues never mix.</span> The NFL and NBA have separate pages, seasons, totals and guides. A number on an NFL page never includes an NBA tear, and the other way around.</li>
          <li><span className="text-text">Carryovers.</span> A tear from an earlier season is added when the player is still recovering going into a tracked season. It appears on that season&apos;s pages under &ldquo;still recovering&rdquo; but is never counted in the current season&apos;s totals.</li>
        </ul>
      </section>

      <section className="mt-10 space-y-4 text-muted">
        <H2 id="sources">Sources</H2>
        <p>
          A tear or a recovery update is added only when a team, the league or a named, established reporter confirms it. Team
          announcements, coaches&apos; press conferences and official transaction wires come first; national and beat reporters
          are cited by name. Every injury and every recovery update links to the report it came from, and each player page lists
          those links under &ldquo;What happened&rdquo;.
        </p>
      </section>

      <section className="mt-10 space-y-4 text-muted">
        <H2 id="fields">What we record</H2>
        <ul className="list-disc space-y-2 pl-6">
          <li><span className="text-text">Date, team and position.</span> Position is the player&apos;s listed roster position at the time of the tear. If a player is later waived, the page keeps his last team and says so.</li>
          <li><span className="text-text">Game context.</span> Season, week (NFL) or game, opponent, home or away and venue come from the official schedule and game record.</li>
          <li><span className="text-text">Playing surface (NFL only).</span> For game-day tears, the surface is the stadium&apos;s field: artificial turf, natural grass or hybrid grass. For practice tears, a practice-field surface is recorded only when a credible report states it, and practice surfaces are never mixed into game-surface stats. NBA games are all played on hardwood, so there is no surface field for the NBA.</li>
          <li><span className="text-text">Mechanism and side.</span> Contact or non-contact, and left or right, are recorded only when reported. Otherwise they stay blank; we don&apos;t infer them from video or descriptions.</li>
        </ul>
      </section>

      <section className="mt-10 space-y-4 text-muted">
        <H2 id="stages">Recovery stages</H2>
        <p>
          Each recovery update is dated with the day it was reported and filed under one of five steps: Diagnosis, Surgery, Rehab
          (from immobilization through weight-bearing, jogging and cutting), Practice (limited, then full) and Return (cleared or
          activated, then the first game back). A player&apos;s current stage is his latest dated update. A stage only moves forward
          on a cited report, and it moves back when a report shows an earlier step was wrong, as happened with{" "}
          <Link href="/players/deshaun-watson" className={link}>Deshaun Watson</Link> in December 2026.
        </p>
        <p>
          When a team confirms a surgery without saying when it happened, we record the Surgery stage with the note &ldquo;The
          surgery date was not reported.&rdquo; The update stays on the timeline but does not count as a surgery date in any
          stat. When a surgery is announced with only an approximate date, the report date is used and labeled as approximate.
        </p>
      </section>

      <section className="mt-10 space-y-4 text-muted">
        <H2 id="numbers">How the numbers are computed</H2>
        <ul className="list-disc space-y-2 pl-6">
          <li>Every total, split and median is computed live from the tracker, so it changes when a new tear or update is confirmed. Each page shows when its data last changed.</li>
          <li>Tear-to-surgery days run from the tear date to the first surgery update with a reported date. Season medians use every tear in that league and season with a dated surgery, and always show how many cases (n) they are based on. Player pages show a median only when at least {MIN_MEDIAN_N} dated surgeries support it.</li>
          <li>&ldquo;Comparable returns&rdquo; are tracked tears of the same type in the same league that have reached a first game back. They are shown with n and are reference points, not projections.</li>
          <li>Surface, setting and position numbers are counts, not injury rates. We don&apos;t track exposure (games, snaps or practices), so they can&apos;t show which surface or position is riskier.</li>
        </ul>
      </section>

      <section className="mt-10 space-y-4 text-muted">
        <H2 id="editorial">Editorial review</H2>
        <p>
          Pages are edited by <a href={editorRef.url} rel="author noopener" target="_blank" className={link}>@rupturereports</a>. The
          &ldquo;What happened&rdquo; account on each player page is written only from the sources cited on that page, and shows the
          date it was last reviewed against them. When a new update changes the story, the account and its review date change with
          it. Data guides are built from the same tracked data and list how they count at the bottom of each guide.
        </p>
      </section>

      <section className="mt-10 space-y-4 text-muted">
        <H2 id="corrections">Corrections policy</H2>
        <p>
          If something is wrong or missing, tell us on the <Link href="/contact" className={link}>contact page</Link> or at{" "}
          <EmailLink user="contact" domain="rupturereport.com" className={link} />, ideally with a link to the report. Every request is
          checked against the sources.
        </p>
        <ul className="list-disc space-y-2 pl-6">
          <li>Confirmed errors are fixed on every affected page, including stats and guides, which recompute automatically.</li>
          <li>Each correction is logged with its date and a plain description in the <Link href="/changelog" className={link}>changelog</Link>, so a change in a number can always be traced.</li>
          <li>A wrong stage is corrected with a dated, sourced update, and the correction is noted in the changelog with the reason.</li>
          <li>When reports conflict (for example on a date), we use the team&apos;s own announcement and note the other date on the player page.</li>
        </ul>
      </section>

      <section className="mt-10 space-y-4 text-muted">
        <H2 id="limits">Limits of the data</H2>
        <p>
          The tracker reflects what has been publicly reported. Some surgeries are never dated, some mechanisms are never described,
          and recovery milestones depend on what teams share. Samples are small, especially for returns, so we show n next to every
          computed figure. {SITE_NAME} is not medical advice; recovery timelines here describe specific athletes, not what any
          individual should expect. See also <Link href="/about" className={link}>About</Link> and the{" "}
          <Link href="/terms" className={link}>terms &amp; data license</Link>.
        </p>
      </section>
    </main>
  );
}
