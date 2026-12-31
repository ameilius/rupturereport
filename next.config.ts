import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  poweredByHeader: false,
  experimental: {
    agentFeedback: true,
    // admin image uploads (5 MB cap enforced server-side) + multipart overhead
    serverActions: { bodySizeLimit: "6mb" },
  },
  cacheComponents: true,
  // Serve fully resolved <head> metadata (no streamed metadata) to search + AI crawlers.
  htmlLimitedBots:
    /Googlebot|Google-Extended|Google-InspectionTool|Bingbot|bingbot|BingPreview|DuckDuckBot|YandexBot|Baiduspider|Slurp|Applebot|OAI-SearchBot|ChatGPT-User|GPTBot|PerplexityBot|Perplexity-User|ClaudeBot|Claude-User|Claude-SearchBot|anthropic-ai|CCBot|Amazonbot|meta-externalagent|facebookexternalhit|Twitterbot|LinkedInBot|Slackbot|Discordbot|WhatsApp|TelegramBot|redditbot|embedly|Iframely/i,
  partialPrefetching: true,
  // "/nfl" mirrors the NBA's "/nba" prefix, but NFL pages live at the root. Send guessed /nfl URLs there.
  async redirects() {
    return [
      { source: "/nfl", destination: "/", permanent: true },
      { source: "/nfl/:path*", destination: "/:path*", permanent: true },
    ];
  },
  // Unversioned public images: 1-day browser cache, 30-day edge cache, 7-day SWR.
  // Headshot/brand filenames are stable and sometimes replaced — purge the URL at Cloudflare after deploy (see scripts/weekly/README.md).
  // Do not add Cache-Control for HTML pages here.
  async headers() {
    const images = {
      key: "Cache-Control",
      value: "public, max-age=86400, s-maxage=2592000, stale-while-revalidate=604800",
    };
    const textFiles = {
      key: "Cache-Control",
      value: "public, max-age=300, s-maxage=3600",
    };
    const sitemapCache = {
      key: "Cache-Control",
      value: "public, max-age=300, s-maxage=300",
    };
    // Security headers. Pages use a CSP that allows Next.js inline hydration scripts, GA4 and AdSense
    // (Google notes AdSense domains change over time, so the Google hosts use wildcards).
    // /embed/* is excluded: those cards are meant to be framed anywhere and send their own
    // "frame-ancestors *" CSP from app/embed/[league]/route.ts.
    const baseSecurity = [
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
    ];
    const csp = [
      "default-src 'self'",
      "base-uri 'self'",
      "object-src 'none'",
      "frame-ancestors 'none'",
      "form-action 'self'",
      "script-src 'self' 'unsafe-inline' https://challenges.cloudflare.com https://*.googletagmanager.com https://*.google-analytics.com https://*.googlesyndication.com https://*.googleadservices.com https://*.doubleclick.net https://*.adtrafficquality.google https://fundingchoicesmessages.google.com https://www.google.com https://*.gstatic.com https://static.cloudflareinsights.com",
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob: https:",
      "font-src 'self' data:",
      "connect-src 'self' https://challenges.cloudflare.com https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com https://*.googlesyndication.com https://*.googleadservices.com https://*.doubleclick.net https://*.adtrafficquality.google https://fundingchoicesmessages.google.com https://www.google.com https://*.gstatic.com https://cloudflareinsights.com",
      "frame-src 'self' https://challenges.cloudflare.com https://*.googlesyndication.com https://*.doubleclick.net https://*.adtrafficquality.google https://fundingchoicesmessages.google.com https://www.google.com",
      "worker-src 'self' blob:",
      "upgrade-insecure-requests",
    ].join("; ");
    return [
      {
        source: "/",
        headers: [...baseSecurity, { key: "X-Frame-Options", value: "DENY" }, { key: "Content-Security-Policy", value: csp }],
      },
      {
        source: "/((?!embed(?:/|$)).*)",
        headers: [...baseSecurity, { key: "X-Frame-Options", value: "DENY" }, { key: "Content-Security-Policy", value: csp }],
      },
      { source: "/embed/:path*", headers: baseSecurity },
      { source: "/players/:slug.png", headers: [images] },
      { source: "/brand/:path*", headers: [images] },
      { source: "/teams/:path*", headers: [images] },
      { source: "/media/:path*", headers: [images] },
      { source: "/ads.txt", headers: [textFiles, { key: "Content-Type", value: "text/plain; charset=utf-8" }] },
      { source: "/robots.txt", headers: [textFiles] },
      { source: "/sitemap.xml", headers: [sitemapCache] },
      { source: "/c67a44f7fac4e5b7a7e58420b9c4c2ac.txt", headers: [textFiles, { key: "Content-Type", value: "text/plain; charset=utf-8" }] },
      { source: "/llms.txt", headers: [textFiles] },
      { source: "/llms-full.txt", headers: [textFiles] },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
