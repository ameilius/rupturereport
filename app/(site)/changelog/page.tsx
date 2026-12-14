import type { Metadata } from "next";
import Link from "next/link";
import Byline from "@/components/Byline";
import { CHANGELOG } from "@/lib/changelog";
import { formatDate } from "@/lib/format";
import { defaultOgImage } from "@/lib/og";
import { SITE_NAME, SITE_URL, breadcrumbJsonLd, organizationRef } from "@/lib/structured-data";

const title = "Changelog";
const description = "Dated log of Rupture Report data additions, corrections, method changes and site updates for the NFL and NBA tear trackers.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/changelog" },
  openGraph: { type: "website", url: "/changelog", title: `${title} | ${SITE_NAME}`, description, images: [defaultOgImage] },
  twitter: { card: "summary_large_image", title: `${title} | ${SITE_NAME}`, description, images: [defaultOgImage.url] },
};

const ld = (o: unknown) => ({ __html: JSON.stringify(o).replace(/</g, "\\u003c") });
const kindClass: Record<string, string> = {
  Correction: "border-amber/40 bg-amber/15 text-amber",
  Data: "border-teal/40 bg-teal/15 text-teal",
  Method: "border-border bg-bg/60 text-text/80",
  Site: "border-border bg-bg/60 text-muted",
};

export default function ChangelogPage() {
  const dates = [...new Set(CHANGELOG.map((e) => e.date))];
  const json = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${SITE_URL}/changelog#page`,
    url: `${SITE_URL}/changelog`,
    name: `${SITE_NAME} changelog`,
    description,
    dateModified: CHANGELOG[0]?.date,
    publisher: organizationRef,
  };
  return (
    <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <script type="application/ld+json" dangerouslySetInnerHTML={ld(json)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={ld(breadcrumbJsonLd([["Home", "/"], ["Changelog", "/changelog"]]))} />
      <nav aria-label="Breadcrumb" className="text-sm text-muted"><Link href="/" className="hover:text-teal">Home</Link></nav>
      <h1 className="rr-h1 mt-6 font-bold tracking-tight">Changelog</h1>
      <p className="mt-4 text-lg text-text/90">
        Every data correction, new batch of tears, method change and notable site update, newest first. Individual player
        updates are also dated on each player&apos;s page history.
      </p>
      <p className="mt-3 text-sm text-muted">
        <Byline /> · Last entry <time dateTime={CHANGELOG[0]?.date}>{formatDate(CHANGELOG[0]?.date ?? null)}</time> ·{" "}
        <Link href="/methodology#corrections" className="text-teal hover:underline">Corrections policy</Link>
      </p>
      <ol className="mt-10 space-y-8 border-l border-border pl-6">
        {dates.map((d) => (
          <li key={d} className="relative">
            <span aria-hidden="true" className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full bg-teal" />
            <h2 className="text-sm font-semibold text-muted"><time dateTime={d}>{formatDate(d)}</time></h2>
            <ul className="mt-2 space-y-3">
              {CHANGELOG.filter((e) => e.date === d).map((e, i) => (
                <li key={i} className="text-base leading-relaxed">
                  <span className={`mr-2 inline-block rounded-sm border px-2 py-0.5 text-xs font-semibold uppercase tracking-wider ${kindClass[e.kind]}`}>
                    {e.league ? `${e.league} · ` : ""}{e.kind}
                  </span>
                  {e.text}
                  {e.href && <> <Link href={e.href} className="text-sm text-teal underline underline-offset-2 hover:no-underline">View</Link></>}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </main>
  );
}
