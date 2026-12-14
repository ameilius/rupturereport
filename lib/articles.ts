/**
 * Evergreen data guides built only from Rupture Report's own tracked data (numbers are computed live).
 * Each guide belongs to one league; NFL and NBA guides never mix data.
 */
import type { League } from "@/lib/leagues";

export interface ArticleMeta {
  slug: string;
  league: League;
  title: string;
  /** Meta / OG description (<= 160 chars). */
  description: string;
  /** Short label for cards and the index. */
  kicker: string;
  published: string; // YYYY-MM-DD
}

export const ARTICLES: ArticleMeta[] = [
  {
    slug: "nfl-achilles-tears-2026-by-position",
    league: "NFL",
    title: "NFL Achilles Tears in 2026 by Position",
    description: "Every confirmed NFL Achilles tear of the 2026 season, by position group, setting and team, with a source for each player. Counts update live.",
    kicker: "Positions",
    published: "2026-12-14",
  },
  {
    slug: "nfl-acl-achilles-tears-turf-vs-grass-2026",
    league: "NFL",
    title: "NFL ACL & Achilles Tears in 2026: Turf vs Grass, Games vs Practice",
    description: "Where 2026 NFL ACL and Achilles tears happened: games vs practice, and artificial turf vs natural or hybrid grass for game-day tears. Counts, not rates.",
    kicker: "Surface & setting",
    published: "2026-12-14",
  },
  {
    slug: "nfl-tear-to-surgery-times-2026",
    league: "NFL",
    title: "How Fast Do NFL Players Have ACL and Achilles Surgery? 2026 Data",
    description: "Days from tear to surgery for every 2026 NFL ACL and Achilles tear with a reported surgery date, the season median, and which cases are left out and why.",
    kicker: "Tear to surgery",
    published: "2026-12-14",
  },
  {
    slug: "nfl-acl-return-timelines",
    league: "NFL",
    title: "NFL ACL Return Timelines From Tracked Recoveries",
    description: "Tear, surgery, practice and first game back for every tracked NFL ACL recovery that has reached practice. Small sample, labeled with n; not a projection.",
    kicker: "Return timelines",
    published: "2026-12-14",
  },
  {
    slug: "nba-achilles-tears-2026-27",
    league: "NBA",
    title: "NBA Achilles Tears in the 2026-27 Season",
    description: "Every confirmed NBA Achilles tear counted in the 2026-27 season: who, when, game or practice, days to surgery and where each recovery stands.",
    kicker: "Achilles tears",
    published: "2026-12-14",
  },
];

export const articlePath = (slug: string) => `/guides/${slug}`;
export const articlesFor = (league: League) => ARTICLES.filter((a) => a.league === league);
export const getArticle = (slug: string) => ARTICLES.find((a) => a.slug === slug) ?? null;
export const GUIDES_PATH = "/guides";
