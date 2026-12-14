import Link from "next/link";
import Byline from "@/components/Byline";
import { formatDate, formatUpdatedET } from "@/lib/format";
import { ARTICLES, GUIDES_PATH, articlePath, type ArticleMeta } from "@/lib/articles";
import { homePath, statsPath, playersPath } from "@/lib/leagues";
import { SITE_URL, organizationRef, breadcrumbJsonLd } from "@/lib/structured-data";
import { editorRef } from "@/lib/editorial";
import { statsOgImage, OG_STYLE } from "@/lib/og";

export const prose = "space-y-4 text-base leading-relaxed text-text";
export const h2 = "text-2xl font-[650] tracking-tight";
export const link = "text-teal underline underline-offset-2 hover:no-underline";
export const th = "py-2 pr-3 text-left text-xs font-semibold uppercase tracking-wider text-muted";
export const td = "py-2.5 pr-3 align-top";

const ld = (o: unknown) => ({ __html: JSON.stringify(o).replace(/</g, "\\u003c") });

/** Horizontal count bars (one color), label · bar · number. */
export function CountBars({ rows, color = "var(--color-teal)" }: { rows: { label: string; n: number }[]; color?: string }) {
  const max = Math.max(1, ...rows.map((r) => r.n));
  return (
    <div className="mt-4 grid grid-cols-[minmax(0,11rem)_1fr_2rem] items-center gap-x-3 gap-y-2.5 text-sm sm:grid-cols-[14rem_1fr_2.5rem]">
      {rows.map((r) => (
        <div key={r.label} className="contents">
          <span className="truncate">{r.label}</span>
          <span className="h-2.5 bg-border/60" aria-hidden="true">
            <span className="block h-full" style={{ width: r.n ? `${Math.max(4, (r.n / max) * 100)}%` : "0%", background: color }} />
          </span>
          <b className="text-right tabular-nums">{r.n}</b>
        </div>
      ))}
    </div>
  );
}

export function Tiles({ items }: { items: { k: string; v: React.ReactNode; note?: React.ReactNode }[] }) {
  return (
    <div className={`mt-8 grid gap-px overflow-hidden rounded-2xl border border-border bg-border grid-cols-2 ${items.length >= 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
      {items.map((t) => (
        <div key={t.k} className="min-w-0 bg-surface px-4 py-3.5">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted">{t.k}</p>
          <p className="mt-2 font-display text-3xl font-[560] leading-none tracking-tight">{t.v}</p>
          {t.note && <p className="mt-1.5 text-xs text-muted">{t.note}</p>}
        </div>
      ))}
    </div>
  );
}

export function HowWeCount({ extra }: { extra?: React.ReactNode }) {
  return (
    <section className="rr-gap-lg rounded-2xl border border-border bg-surface p-4 sm:p-5" aria-labelledby="how-we-count">
      <h2 id="how-we-count" className="text-xs font-semibold uppercase tracking-wider text-muted">How we count</h2>
      <p className="mt-2 text-sm leading-relaxed text-text/90">
        Confirmed full ACL and Achilles ruptures only, from team or league announcements or named, established reporters. Partial
        and &ldquo;feared&rdquo; tears are not counted. Position is the player&apos;s listed roster position at the time of the tear.
        Details that haven&apos;t been reported stay blank rather than estimated, and every number on this page is computed from
        the tracker, so it updates when a new tear or recovery milestone is confirmed. {extra}{" "}
        <Link href="/methodology" className={link}>Full methodology</Link>.
      </p>
    </section>
  );
}

export function ArticleShell({
  meta,
  updated,
  children,
}: {
  meta: ArticleMeta;
  updated: string | null;
  children: React.ReactNode;
}) {
  const url = `${SITE_URL}${articlePath(meta.slug)}`;
  const og = statsOgImage(meta.league, OG_STYLE);
  const nba = meta.league === "NBA";
  const related = ARTICLES.filter((a) => a.league === meta.league && a.slug !== meta.slug);
  const json = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${url}#article`,
    headline: meta.title,
    description: meta.description,
    url,
    mainEntityOfPage: url,
    image: [`${SITE_URL}${og.url}`],
    datePublished: meta.published,
    ...(updated ? { dateModified: updated } : {}),
    author: organizationRef,
    editor: editorRef,
    publisher: organizationRef,
    articleSection: `${meta.league} data guides`,
    about: { "@type": "SportsOrganization", name: meta.league },
    isAccessibleForFree: true,
    inLanguage: "en-US",
  };
  return (
    <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
      <script type="application/ld+json" dangerouslySetInnerHTML={ld(json)} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={ld(breadcrumbJsonLd([["Home", "/"], ["Guides", GUIDES_PATH], [meta.title, articlePath(meta.slug)]]))}
      />
      <nav aria-label="Breadcrumb" className="text-sm text-muted">
        <ol className="flex flex-wrap gap-2">
          <li><Link href={homePath(meta.league)} className="hover:text-teal">{nba ? "NBA" : "Home"}</Link></li>
          <li aria-hidden="true">/</li>
          <li><Link href={nba ? `${GUIDES_PATH}#nba` : GUIDES_PATH} className="hover:text-teal">Guides</Link></li>
        </ol>
      </nav>
      <p className="mt-6 text-xs font-semibold uppercase tracking-[.12em] text-teal">{meta.league} · Data guide · {meta.kicker}</p>
      <h1 className="rr-h1 mt-3 font-bold tracking-tight">{meta.title}</h1>
      <p className="mt-4 flex flex-wrap gap-x-2 gap-y-1 text-sm text-muted" data-article-meta>
        <Byline />
        <span aria-hidden="true">·</span>
        <span>Published <time dateTime={meta.published}>{formatDate(meta.published)}</time></span>
        {updated && (
          <>
            <span aria-hidden="true">·</span>
            <span>Data as of <time dateTime={updated}>{formatUpdatedET(updated)}</time></span>
          </>
        )}
        <span aria-hidden="true">·</span>
        <Link href="/methodology" className="text-teal hover:underline">Methodology</Link>
      </p>
      {children}
      <section className="rr-gap-lg border-t border-border pt-6" aria-labelledby="more-guides">
        <h2 id="more-guides" className="text-xs font-semibold uppercase tracking-wider text-muted">More {meta.league} data</h2>
        <ul className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
          {related.map((a) => (
            <li key={a.slug}><Link href={articlePath(a.slug)} className={link}>{a.title}</Link></li>
          ))}
          <li><Link href={statsPath(meta.league)} className={link}>{meta.league} tear stats</Link></li>
          <li><Link href={playersPath(meta.league)} className={link}>All tracked {meta.league} players</Link></li>
          <li><Link href={homePath(meta.league)} className={link}>{meta.league} ACL &amp; Achilles tracker</Link></li>
          <li><Link href="/changelog" className={link}>Changelog</Link></li>
        </ul>
      </section>
    </main>
  );
}
