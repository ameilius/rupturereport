/** Readable label for a cited source URL: "espn.com", or "X: @handle" for posts on X. */
export function sourceLabel(url: string): string {
  try {
    const u = new URL(url);
    const host = u.hostname.replace(/^www\./, "");
    if (host === "x.com" || host === "twitter.com") {
      const handle = u.pathname.split("/").filter(Boolean)[0];
      return handle ? `X: @${handle}` : "x.com";
    }
    return host;
  } catch {
    return url;
  }
}

/** Unique http(s) source URLs for a player's tears and updates, in first-cited order. */
export function playerSources(injuries: { source: string | null; updates: { source: string | null }[] }[]): string[] {
  const out: string[] = [];
  for (const i of injuries) {
    for (const s of [i.source, ...i.updates.map((u) => u.source)]) {
      if (s && /^https?:\/\//.test(s) && !out.includes(s)) out.push(s);
    }
  }
  return out;
}
