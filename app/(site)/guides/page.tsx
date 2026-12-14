import type { Metadata } from "next";
import Link from "next/link";
import Byline from "@/components/Byline";
import { ARTICLES, GUIDES_PATH, articlePath } from "@/lib/articles";
import { LEAGUES, statsPath } from "@/lib/leagues";
import { defaultOgImage } from "@/lib/og";
import { SITE_NAME, SITE_URL, breadcrumbJsonLd, organizationRef } from "@/lib/structured-data";
import { formatDate } from "@/lib/format";

const title = "Data Guides: ACL & Achilles Tears by the Numbers";
const description =
  "Evergreen NFL and NBA guides built from Rupture Report's own tracked tears: positions, turf vs grass, tear-to-surgery times, return timelines.";

export const metadata: Metadata = {
  title: { absolute: `${title} | ${SITE_NAME}` },
  description,
  alternates: { canonical: GUIDES_PATH },
  openGraph: { type: "website", url: GUIDES_PATH, title, description, images: [defaultOgImage] },
  twitter: { card: "summary_large_image", title, description, images: [defaultOgImage.url] },
};

const ld = (o: unknown) => ({ __html: JSON.stringify(o).replace(/</g, "\\u003c") });

export default function GuidesIndex() {
  const json = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${SITE_URL}${GUIDES_PATH}#page`,
    url: `${SITE_URL}${GUIDES_PATH}`,
    name: title,
    description,
    publisher: organizationRef,
    hasPart: ARTICLES.map((a) => ({ "@type": "Article", headline: a.title, url: `${SITE_URL}${articlePath(a.slug)}`, datePublished: a.published })),
  };
  return (
    <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
      <script type="application/ld+json" dangerouslySetInnerHTML={ld(json)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={ld(breadcrumbJsonLd([["Home", "/"], ["Guides", GUIDES_PATH]]))} />
      <nav aria-label="Breadcrumb" className="text-sm text-muted"><Link href="/" className="hover:text-teal">Home</Link></nav>
      <h1 className="rr-h1 mt-6 font-bold tracking-tight">Data guides</h1>
      <p className="mt-4 max-w-2xl text-lg text-text/90">
        Longer reads built from our own tracker: every number is computed from confirmed, sourced tears, and each guide keeps
        its league separate. The numbers update as new tears and recovery milestones are confirmed.
      </p>
      <p className="mt-3 text-sm text-muted"><Byline /> · <Link href="/methodology" className="text-teal hover:underline">How we count</Link></p>
      {LEAGUES.map((L) => (
        <section key={L} id={L.toLowerCase()} className="rr-gap-lg scroll-mt-24" aria-labelledby={`guides-${L}`}>
          <h2 id={`guides-${L}`} className="border-l-4 border-teal pl-3 text-2xl font-[650]">{L} guides</h2>
          <ul className="mt-4 grid gap-4 sm:grid-cols-2">
            {ARTICLES.filter((a) => a.league === L).map((a) => (
              <li key={a.slug} className="glass lift rounded-2xl border p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted">{L} · {a.kicker}</p>
                <h3 className="mt-2 text-lg font-[650] leading-snug">
                  <Link href={articlePath(a.slug)} className="hover:text-teal">{a.title}</Link>
                </h3>
                <p className="mt-2 text-sm text-muted">{a.description}</p>
                <p className="mt-2 text-xs text-muted">Published {formatDate(a.published)}</p>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm"><Link href={statsPath(L)} className="text-teal hover:underline">All {L} tear stats →</Link></p>
        </section>
      ))}
    </main>
  );
}
