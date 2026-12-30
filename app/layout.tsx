import Reveal from "@/components/Reveal";
import type { Metadata } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { ADSENSE_CLIENT } from "@/lib/ads";

const allo = localFont({
  src: "./fonts/AlloVariableFriendly.woff2",
  weight: "100 900",
  style: "normal",
  display: "swap",
  variable: "--font-allo",
  fallback: ["system-ui", "sans-serif"],
});
const plexSans = IBM_Plex_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700"], display: "swap", variable: "--font-plex-sans" });
const plexMono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500", "600"], display: "swap", variable: "--font-plex-mono" });

// Pre-paint: saved choice (localStorage "rr-theme") or the OS preference; admin stays dark. Keeps theme-color and color-scheme in step.
const THEME_SCRIPT =
  "(function(){var d=document.documentElement,t;try{t=localStorage.getItem('rr-theme')}catch(e){}if(t!=='light'&&t!=='dark')t=matchMedia('(prefers-color-scheme: light)').matches?'light':'dark';if(location.pathname.indexOf('/admin')===0)t='dark';d.dataset.theme=t;d.style.colorScheme=t;var m=document.querySelector('meta[name=\"theme-color\"]');if(m)m.setAttribute('content',t==='light'?'#F6F8F7':'#0A1210')})()";

const siteUrl = "https://rupturereport.com";
const siteName = "Rupture Report";
const siteDescription =
  "Tracking confirmed NFL ACL and Achilles tears, season by season: recovery timelines, playing surface, stadium and return-to-play data for every player.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${siteName} | NFL ACL & Achilles Tear Tracker`,
    template: `%s | ${siteName}`,
  },
  description: siteDescription,
  applicationName: siteName,
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName,
    title: `${siteName} | NFL ACL & Achilles Tear Tracker`,
    description: siteDescription,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteName} | NFL ACL & Achilles Tear Tracker`,
    description: siteDescription,
  },
  other: { "google-adsense-account": ADSENSE_CLIENT },
  robots: {
    index: true,
    follow: true,
    "max-snippet": -1,
    "max-image-preview": "large",
    "max-video-preview": -1,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning className={`${allo.variable} ${plexSans.variable} ${plexMono.variable}`}>
      <head>
        <meta name="theme-color" content="#0A1210" />
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body className="bg-bg font-sans text-text">
        {/* Before paint: enable scroll-in chart animations (skipped for reduced motion; undone if JS never hydrates). */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){var d=document.documentElement;if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;d.classList.add('rr-js');setTimeout(function(){if(!d.dataset.rrReveal)d.classList.remove('rr-js')},4000)})()",
          }}
        />
        {children}
        <Reveal />
      </body>
    </html>
  );
}