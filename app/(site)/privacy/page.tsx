import type { Metadata } from "next";
import Link from "next/link";
import { EmailLink } from "@/components/EmailLink";
import { defaultOgImage } from "@/lib/og";
import { SITE_NAME, SITE_URL, organizationRef, breadcrumbJsonLd } from "@/lib/structured-data";

const title = "Privacy Policy";
const description =
  "How Rupture Report uses cookies, Google Analytics and Google AdSense, how to opt out of personalized ads, and how consent works for visitors in the EEA, UK and Switzerland.";
const effective = "December 1, 2026";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/privacy" },
  openGraph: { type: "website", url: "/privacy", title: `${title} | ${SITE_NAME}`, description, images: [defaultOgImage] },
  twitter: { card: "summary_large_image", title: `${title} | ${SITE_NAME}`, description, images: [defaultOgImage.url] },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${SITE_URL}/privacy#page`,
  url: `${SITE_URL}/privacy`,
  name: `${title} | ${SITE_NAME}`,
  description,
  publisher: organizationRef,
};

const ext = "text-teal hover:underline";

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd([["Home", "/"], ["Privacy policy", "/privacy"]])).replace(/</g, "\\u003c"),
        }}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <nav aria-label="Breadcrumb" className="text-sm text-muted">
        <Link href="/" className="hover:text-teal">Home</Link>
      </nav>
      <h1 className="rr-h1 mt-6 font-bold tracking-tight">Privacy policy</h1>
      <p className="mt-4 text-sm text-muted">Effective {effective}</p>

      <section className="mt-8 space-y-4 text-muted">
        <h2 className="text-2xl font-[650] text-text">The short version</h2>
        <p>
          {SITE_NAME} tracks ACL and Achilles tears across leagues, currently the NFL and NBA. There are no accounts, sign-ups or
          comments, so we don&apos;t ask you for personal information. Like most websites, we use cookies for traffic
          measurement (Google Analytics) and for advertising (Google AdSense), as described below.
        </p>
      </section>

      <section className="mt-8 space-y-4 text-muted">
        <h2 className="text-2xl font-[650] text-text">Analytics (Google Analytics 4)</h2>
        <p>
          We use Google Analytics 4 to understand how the site is used: which pages are viewed, how visitors arrive (for
          example from search or social links), and general device, browser and approximate location information. Google
          Analytics uses cookies and similar technologies to collect this. We use the reports only in aggregate to
          improve the site, and we don&apos;t sell this data.
        </p>
        <p>
          Learn how Google uses this information at{" "}
          <a href="https://policies.google.com/technologies/partner-sites" className={ext} rel="noopener" target="_blank">
            How Google uses information from sites or apps that use its services
          </a>
          . You can opt out of Google Analytics with the{" "}
          <a href="https://tools.google.com/dlpage/gaoptout" className={ext} rel="noopener" target="_blank">
            Google Analytics opt-out browser add-on
          </a>
          .
        </p>
      </section>

      <section className="mt-8 space-y-4 text-muted">
        <h2 className="text-2xl font-[650] text-text">Advertising (Google AdSense)</h2>
        <p>We use Google AdSense to show ads, which helps keep the site free.</p>
        <ul className="list-disc space-y-2 pl-6">
          <li>Third-party vendors, including Google, use cookies to serve ads based on a user&apos;s prior visits to this website or other websites.</li>
          <li>
            Google&apos;s use of advertising cookies enables it and its partners to serve ads to our visitors based on their visit to
            this site and/or other sites on the Internet.
          </li>
          <li>
            You may opt out of personalized advertising by visiting{" "}
            <a href="https://adssettings.google.com" className={ext} rel="noopener" target="_blank">Google Ads Settings</a>. You can also opt
            out of some third-party vendors&apos; use of cookies for personalized advertising at{" "}
            <a href="https://www.aboutads.info/choices/" className={ext} rel="noopener" target="_blank">www.aboutads.info</a>.
          </li>
        </ul>
        <p>
          Other third-party vendors and ad networks that Google certifies may also serve ads on this site and use cookies to do so.
          You can see and manage those vendors in the consent message (where shown) and opt out of their personalized advertising at{" "}
          <a href="https://www.aboutads.info/choices/" className={ext} rel="noopener" target="_blank">www.aboutads.info</a> or{" "}
          <a href="https://www.youronlinechoices.eu/" className={ext} rel="noopener" target="_blank">www.youronlinechoices.eu</a>. Read
          more in{" "}
          <a href="https://policies.google.com/technologies/ads" className={ext} rel="noopener" target="_blank">Google&apos;s advertising policies</a>.
        </p>
        <p>
          Ads appear only in clearly labelled &ldquo;Advertisement&rdquo; spaces. {SITE_NAME} doesn&apos;t choose the individual
          ads shown and doesn&apos;t endorse the advertisers.
        </p>
      </section>

      <section className="mt-8 space-y-4 text-muted">
        <h2 className="text-2xl font-[650] text-text">Visitors in the EEA, UK and Switzerland</h2>
        <p>
          If you visit from the European Economic Area, the United Kingdom or Switzerland, you&apos;ll see a consent message
          provided through Google&apos;s certified consent management platform (part of the IAB Transparency &amp; Consent Framework).
          It lets you accept, reject or customise the use of cookies and personal data for advertising. If you don&apos;t consent,
          you may still see non-personalized or limited ads. You can change your choice at any time from the privacy and cookie
          settings link the message provides.
        </p>
      </section>

      <section className="mt-8 space-y-4 text-muted">
        <h2 className="text-2xl font-[650] text-text">Managing cookies</h2>
        <p>
          You can block or delete cookies in your browser settings. The site still works without them, though ads may be less
          relevant.
        </p>
      </section>

      <section className="mt-8 space-y-4 text-muted">
        <h2 className="text-2xl font-[650] text-text">Emails you send us</h2>
        <p>
          If you email us or use the contact form (for example with a correction), we use your address and message only to reply
          and to fix the data. We don&apos;t add you to any mailing list. The contact form uses Cloudflare Turnstile to block
          spam, which may process technical information such as your IP address and browser details; see{" "}
          <a href="https://www.cloudflare.com/turnstile-privacy-policy/" className={ext} rel="noopener" target="_blank">
            Cloudflare&apos;s Turnstile privacy policy
          </a>
          .
        </p>
      </section>

      <section className="mt-8 space-y-4 text-muted">
        <h2 className="text-2xl font-[650] text-text">Children</h2>
        <p>The site is not directed at children under 13, and we don&apos;t knowingly collect information from them.</p>
      </section>

      <section className="mt-8 space-y-4 text-muted">
        <h2 className="text-2xl font-[650] text-text">Changes and contact</h2>
        <p>
          We&apos;ll update this page if our practices change and revise the effective date above. Questions about privacy:{" "}
          <EmailLink user="contact" domain="rupturereport.com" className="text-teal hover:underline" />. See also our{" "}
          <Link href="/terms" className={ext}>terms &amp; data license</Link>.
        </p>
      </section>
    </main>
  );
}
