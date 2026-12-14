import { X_PROFILE_URL } from "@/lib/structured-data";

/** A league median is shown on player pages only when at least this many dated surgeries back it. */
export const MIN_MEDIAN_N = 3;

/** Public byline for edited pages: the brand X account, no personal name. */
export const EDITOR = { handle: "@rupturereports", url: X_PROFILE_URL } as const;

/** schema.org author/editor reference for the byline. */
export const editorRef = {
  "@type": "Organization",
  name: "Rupture Report (@rupturereports)",
  url: X_PROFILE_URL,
} as const;
