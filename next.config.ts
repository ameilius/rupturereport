import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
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
    return [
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
