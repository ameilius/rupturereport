import Link from "next/link";
import HubJumpLink from "@/components/HubJumpLink";
import { PlayerAvatar } from "@/components/TeamImages";
import { playerPath, playersPath, statsPath, type League } from "@/lib/leagues";
import type { TrackerRow } from "@/lib/tracker";

function shortDate(d: string | null | undefined) {
  if (!d) return "";
  return new Date(d + "T12:00:00Z").toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" });
}

/** Quick paths to search, latest tears and recent returns near the top of the current season hub. */
export default function HubShortcuts({
  league,
  rows,
  earlier,
}: {
  league: League;
  rows: TrackerRow[];
  earlier: TrackerRow[];
}) {
  const latest = [...rows]
    .filter((r) => r.injuryDate)
    .sort((a, b) => (b.injuryDate! < a.injuryDate! ? -1 : b.injuryDate! > a.injuryDate! ? 1 : 0))
    .slice(0, 3);
  const returns = [...rows, ...earlier]
    .filter((r) => r.stage === "returned" && r.returnDate)
    .sort((a, b) => (b.returnDate! < a.returnDate! ? -1 : 1))
    .slice(0, 2);
  const place = league === "NBA" ? "court" : "field";

  return (
    <section aria-labelledby="hub-shortcuts" className="mt-5" data-hub-shortcuts>
      <h2 id="hub-shortcuts" className="sr-only">Find a player</h2>
      <HubJumpLink
        target="t-tq"
        className="flex h-11 items-center gap-2 rounded-lg border border-border bg-surface/90 px-3 text-sm text-muted"
      >
        <svg aria-hidden="true" viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
          <circle cx="9" cy="9" r="6" />
          <path d="m13.5 13.5 4 4" strokeLinecap="round" />
        </svg>
        Search player or team
      </HubJumpLink>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-border bg-surface/80 p-4">
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted">Latest tears</h3>
            <HubJumpLink target="t-heading" className="text-xs text-teal hover:underline">Full list</HubJumpLink>
          </div>
          <ul className="mt-2 divide-y divide-border">
            {latest.map((r) => (
              <li key={r.slug}>
                <Link href={playerPath(league, r.slug)} className="flex items-center gap-3 py-2 hover:text-teal">
                  <PlayerAvatar name={r.name} team={r.team} headshotPath={r.headshot} size={32} league={league} />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-semibold">{r.name}</span>
                    <span className="block truncate text-xs text-muted">
                      {r.team} · {r.injuryType} · {shortDate(r.injuryDate)}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-xl border border-border bg-surface/80 p-4">
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted">Back on the {place}</h3>
            <Link href={playersPath(league)} className="text-xs text-teal hover:underline">All players</Link>
          </div>
          <ul className="mt-2 divide-y divide-border">
            {returns.map((r) => (
              <li key={r.slug}>
                <Link href={playerPath(league, r.slug)} className="flex items-center gap-3 py-2 hover:text-teal">
                  <PlayerAvatar name={r.name} team={r.team} headshotPath={r.headshot} size={32} league={league} />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-semibold">{r.name}</span>
                    <span className="block truncate text-xs text-muted">
                      {r.team} · {r.injuryType} · returned {shortDate(r.returnDate)}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm">
            <Link href={statsPath(league)} className="text-teal underline underline-offset-2">{league} stats</Link>
            <Link href={playersPath(league)} className="text-teal underline underline-offset-2">All {league} players</Link>
          </p>
        </div>
      </div>
    </section>
  );
}
