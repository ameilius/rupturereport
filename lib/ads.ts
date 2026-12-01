/**
 * Google AdSense configuration. The publisher ID is public (it appears in page source and ads.txt).
 *
 * Ad slots stay completely inert (render nothing, reserve no space) until a real slot ID is set
 * below, so the site looks unchanged until AdSense approves the site and the units are created.
 * Auto ads stay OFF in the AdSense console: only these fixed, labelled slots ever show ads.
 */
export const ADSENSE_CLIENT = "ca-pub-6907935392505946";

/** Slot IDs from AdSense > Ads > By ad unit. Empty string = slot is a no-op. */
export const AD_SLOTS = {
  /** A: player pages, in-content, after the injury timeline and before the FAQ. */
  A: "",
  /** B: season hubs (NFL/NBA), after the full tracker list. */
  B: "",
  /** C: pre-footer leaderboard on content pages (player pages, hubs, stats). */
  C: "",
} as const;
export type AdSlotName = keyof typeof AD_SLOTS;

/** Our own audit bots must never load or request ads (invalid traffic). */
export const ADS_EXCLUDED_UA = /RuptureReport-audit|RR-audit/i;
