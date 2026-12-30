import type { Metadata } from "next";
import Link from "next/link";
import { EmailLink } from "@/components/EmailLink";
import { defaultOgImage } from "@/lib/og";
import { INSTAGRAM_PROFILE_URL, SITE_NAME, SITE_URL, X_PROFILE_URL, organizationRef, breadcrumbJsonLd } from "@/lib/structured-data";

const title = "About";
const description =
  "Rupture Report is an independent tracker of confirmed ACL and Achilles tears in the NFL and NBA: how we source every entry, how often we update, and what the data is (and isn't).";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/about" },
  openGraph: { type: "website", url: "/about", title: `About ${SITE_NAME}`, description, images: [defaultOgImage] },
  twitter: { card: "summary_large_image", title: `About ${SITE_NAME}`, description, images: [defaultOgImage.url] },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  "@id": `${SITE_URL}/about#page`,
  url: `${SITE_URL}/about`,
  name: `About ${SITE_NAME}`,
  description,
  publisher: organizationRef,
  about: organizationRef,
};

const link = "text-teal hover:underline";

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd([["Home", "/"], ["About", "/about"]])).replace(/</g, "\\u003c") }}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <nav aria-label="Breadcrumb" className="text-sm text-muted">
        <Link href="/" className="hover:text-teal">Home</Link>
      </nav>
      <h1 className="rr-h1 mt-6 font-bold tracking-tight">About {SITE_NAME}</h1>

      <section className="mt-8 space-y-4 text-muted">
        <p className="text-lg text-text">
          {SITE_NAME} tracks confirmed ACL and Achilles tears, league by league, from the day of the injury to the day the
          player returns.
        </p>
        <p>
          Season-ending tendon and ligament tears are some of the most important injury news in pro sports, but the details are
          scattered across team releases, insider reports and transaction wires. We put them in one place: who tore what, when
          and where it happened, and where each player is in recovery. The tracker currently covers the{" "}
          <Link href="/" className={link}>NFL</Link> and the <Link href="/nba" className={link}>NBA</Link>, each kept separate with its
          own seasons, totals and <Link href="/stats" className={link}>stats</Link>.
        </p>
      </section>

      <section className="mt-8 space-y-4 text-muted">
        <h2 className="text-2xl font-[650] text-text">Who runs it</h2>
        <p>
          {SITE_NAME} is an independent project. It is not affiliated with, endorsed by or sponsored by any league, team, players&apos;
          association or media outlet. You can reach the editor at{" "}
          <EmailLink user="contact" domain="rupturereport.com" className={link} /> or on the <Link href="/contact" className={link}>contact page</Link>.
        </p>
        <p>
          Follow {SITE_NAME} on{" "}
          <a href={X_PROFILE_URL} rel="noopener noreferrer" target="_blank" className={link}>X</a> and{" "}
          <a href={INSTAGRAM_PROFILE_URL} rel="noopener noreferrer" target="_blank" className={link}>Instagram</a> as @rupturereports.
        </p>
      </section>

      <section className="mt-8 space-y-4 text-muted">
        <h2 className="text-2xl font-[650] text-text">How we source every entry</h2>
        <ul className="list-disc space-y-2 pl-6">
          <li>
            <span className="text-text">Confirmed tears only.</span> A tear is added once a team, the league or a named, established
            reporter confirms it. &ldquo;Feared&rdquo; or &ldquo;potential&rdquo; tears wait for confirmation, and partial tears aren&apos;t counted.
          </li>
          <li><span className="text-text">Every fact links to its source.</span> Each injury and each recovery update cites the report it came from.</li>
          <li>
            <span className="text-text">Blank beats guessed.</span> If a detail (such as which side, the exact mechanism or a surgery
            date) hasn&apos;t been reported, the field stays empty rather than estimated.
          </li>
          <li>
            <span className="text-text">Game context from the record.</span> Dates, opponents, home or away and venue come from the
            official schedule and game logs.
          </li>
          <li><span className="text-text">Leagues never mix.</span> Each league has its own pages, seasons and totals.</li>
        </ul>
        <p>
          The full rules, including how recovery stages and medians are computed, are in our{" "}
          <Link href="/methodology" className={link}>methodology</Link>. Pages are edited by{" "}
          <a href="https://x.com/rupturereports" rel="author noopener" target="_blank" className={link}>@rupturereports</a>.
        </p>
      </section>

      <section className="mt-8 space-y-4 text-muted">
        <h2 className="text-2xl font-[650] text-text">How often it&apos;s updated</h2>
        <p>
          New tears and recovery milestones (surgery, return to practice, return to play) are added as they&apos;re reported, usually
          within a day of confirmation, and the full list is reviewed every week. Each page shows when it was last updated.
          Spotted an error or a missing player? <Link href="/contact" className={link}>Send a correction</Link> with a source link;
          see the <Link href="/methodology#corrections" className={link}>corrections policy</Link>. Every correction and data batch is
          dated in the <Link href="/changelog" className={link}>changelog</Link>, and longer reads live in our{" "}
          <Link href="/guides" className={link}>data guides</Link>.
        </p>
      </section>

      <section className="mt-8 space-y-4 text-muted">
        <h2 className="text-2xl font-[650] text-text">Not medical advice</h2>
        <p className="rounded-lg border border-border bg-surface p-4 text-sm">
          {SITE_NAME} reports publicly available injury news. It is not medical advice, and recovery timelines shown here describe
          what has been reported about specific athletes, not what any individual should expect. If you&apos;re dealing with an
          injury, talk to a qualified medical professional.
        </p>
      </section>

      <section className="mt-8 space-y-4 text-muted">
        <h2 className="text-2xl font-[650] text-text">Using the data</h2>
        <p>
          The tear data is free to reuse with attribution under CC BY 4.0. See our <Link href="/terms" className={link}>terms &amp; data license</Link>{" "}
          and <Link href="/privacy" className={link}>privacy policy</Link>.
        </p>
      </section>
    </main>
  );
}
