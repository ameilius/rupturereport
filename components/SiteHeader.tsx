import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import CopyrightYear from "@/components/CopyrightYear";
import LeagueSwitcher, { MainNavLinks } from "@/components/LeagueSwitcher";
import ThemeToggle from "@/components/ThemeToggle";
import XBrandLink from "@/components/XBrandLink";
import InstagramBrandLink from "@/components/InstagramBrandLink";
import type { League } from "@/lib/leagues";

export function SiteHeader({ league }: { league?: League } = {}) {
  return (
    <header className="rr-focus-scope sticky top-0 z-40 border-b border-border bg-bg">
      <div className="rr-hdr mx-auto flex min-h-14 max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-2 sm:px-6 sm:py-0">
        <Link href="/" aria-label="Rupture Report home" className="rr-logo flex items-center">
          <Image
            src="/brand/logo-horizontal-white-64.png"
            alt="Rupture Report"
            width={427}
            height={64}
            priority
            className="rr-logo-dark hidden h-6 w-auto sm:block"
          />
          <Image
            src="/brand/logo-horizontal-charcoal-64.png"
            alt="Rupture Report"
            width={427}
            height={64}
            loading="eager"
            className="rr-logo-light hidden h-6 w-auto sm:block"
          />
          <Image
            src="/brand/icon-white-64.png"
            alt="Rupture Report"
            width={64}
            height={64}
            priority
            className="rr-logo-dark h-7 w-auto sm:hidden"
          />
          <Image
            src="/brand/icon-charcoal-64.png"
            alt="Rupture Report"
            width={64}
            height={64}
            loading="eager"
            className="rr-logo-light h-7 w-auto sm:hidden"
          />
        </Link>
        <Suspense fallback={<nav aria-label="League" className="rr-sw"><Link href="/">NFL</Link><Link href="/nba">NBA</Link></nav>}>
          <LeagueSwitcher league={league} />
        </Suspense>
        <nav aria-label="Main" className="rr-nav flex items-center gap-5 text-sm">
          <Suspense fallback={<><Link href="/" className="text-muted hover:text-text">Tracker</Link><Link href="/players" className="text-muted hover:text-text">Players</Link><Link href="/stats" className="text-muted hover:text-text">Stats</Link><Link href="/guides" className="text-muted hover:text-text">Guides</Link></>}>
            <MainNavLinks league={league} />
          </Suspense>
          <Link href="/contact" className="text-muted hover:text-text">Contact</Link>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}

type FooterLink = [label: string, href: string];
const FOOTER_COLUMNS: { title: string; links: FooterLink[] }[] = [
  { title: "NFL", links: [["Tracker", "/"], ["Players", "/players"], ["Stats", "/stats"]] },
  { title: "NBA", links: [["Tracker", "/nba"], ["Players", "/nba/players"], ["Stats", "/nba/stats"]] },
  { title: "The tracker", links: [["Data guides", "/guides"], ["Methodology", "/methodology"], ["Changelog", "/changelog"], ["About", "/about"], ["Contact", "/contact"]] },
];

export function SiteFooter() {
  return (
    <footer className="rr-focus-scope mt-20 border-t border-border bg-bg">
      <div className="mx-auto max-w-6xl px-4 pt-12 pb-6 sm:px-6">
        <div className="grid gap-10 md:grid-cols-[1.6fr_3fr] md:gap-12">
          <div className="max-w-xs">
            <Link href="/" aria-label="Rupture Report home" className="inline-flex items-center gap-3">
              <Image src="/brand/icon-white-64.png" alt="" width={64} height={64} className="rr-logo-dark h-8 w-auto" />
              <Image src="/brand/icon-charcoal-64.png" alt="" width={64} height={64} className="rr-logo-light h-8 w-auto" />
              <span className="font-display text-lg font-semibold text-text">Rupture Report</span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Tracking confirmed ACL and Achilles tears, league by league: NFL and NBA, from injury to return.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
              <Link href="/contact" className="text-sm text-teal hover:underline">contact<span>@</span>rupturereport.com</Link>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                <XBrandLink />
                <InstagramBrandLink />
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3">
            {FOOTER_COLUMNS.map((col) => (
              <nav key={col.title} aria-label={`${col.title} links`}>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted">{col.title}</p>
                <ul className="mt-4 grid gap-y-3 text-sm">
                  {col.links.map(([label, href]) => (
                    <li key={href}><Link href={href} className="text-text hover:text-teal">{label}</Link></li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-3 border-t border-border pt-5 text-xs text-muted md:flex-row md:items-center md:justify-between">
          <nav aria-label="Legal" className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="w-full md:w-auto">© <CopyrightYear /> Rupture Report</span>
            <Link href="/terms" className="hover:text-teal">Terms &amp; data license</Link>
            <Link href="/privacy" className="hover:text-teal">Privacy policy</Link>
          </nav>
          <p>Data from public team and league reports · Team logos and player images © their respective owners.</p>
        </div>
      </div>
    </footer>
  );
}
