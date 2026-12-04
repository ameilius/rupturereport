import { TRACK, trackIndex } from "@/lib/recovery";

function shortDate(d: string) {
  return new Date(d.slice(0, 10) + "T00:00:00Z").toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" });
}

/** Full 5-step stepper (server-rendered). Horizontal on sm+, vertical on mobile. */
export function RecoveryStepper({
  stage,
  stageLabel,
  dates,
  color = "var(--color-teal)",
}: {
  stage: string | null;
  stageLabel: string | null;
  dates: (string | null)[];
  color?: string;
}) {
  const cur = trackIndex(stage);
  const reinjured = stage === "reinjured";
  return (
    <ol
      aria-label={`Recovery progress: ${stageLabel ?? "awaiting update"}`}
      className="relative grid grid-cols-1 gap-0 sm:grid-cols-5"
    >
      {TRACK.map((t, i) => {
        const done = i < cur;
        const current = i === cur;
        // Chart timeline: done = teal diamonds, current = signal red (amber if re-injured, teal once back).
        const fill = !current ? color : reinjured ? "var(--color-amber)" : t.key === "return" ? color : "var(--color-rupture)";
        return (
          <li
            key={t.key}
            aria-current={current ? "step" : undefined}
            className="relative flex items-start gap-3 pb-5 last:pb-0 sm:flex-col sm:items-center sm:gap-2 sm:pb-0 sm:text-center"
          >
            {i < TRACK.length - 1 && (
              <>
                {/* connector: vertical on mobile, horizontal on sm+ */}
                <span aria-hidden="true" className="absolute left-[11px] top-6 h-[calc(100%-1.5rem)] w-0.5 overflow-hidden bg-border sm:hidden">
                  {done && <span className="rr-fill-y block h-full w-full" style={{ background: color, animationDelay: `${i * 160}ms` }} />}
                </span>
                <span aria-hidden="true" className="absolute left-[calc(50%+14px)] right-[calc(-50%+14px)] top-[11px] hidden h-0.5 overflow-hidden bg-border sm:block">
                  {done && <span className="rr-fill-x block h-full w-full" style={{ background: color, animationDelay: `${i * 160}ms` }} />}
                </span>
              </>
            )}
            <span
              data-tip={`${t.label} · ${dates[i] ? shortDate(dates[i]!) : done || current ? "date not reported" : "not reached yet"}`}
              aria-hidden="true"
              className="rr-tip rr-tip-below rr-pop relative inline-flex h-6 w-6 shrink-0 cursor-default items-center justify-center rounded-full"
              style={{ animationDelay: `${i * 160}ms` }}
            >
              {current && (
                <span className="rr-halo absolute inset-1 rotate-45" style={{ background: fill }} />
              )}
              <span
                className="relative inline-flex h-4 w-4 rotate-45 items-center justify-center border"
                style={
                  done
                    ? { background: color, borderColor: color }
                    : current
                      ? { background: fill, borderColor: fill, boxShadow: `0 0 0 4px color-mix(in srgb, ${fill} 22%, transparent)` }
                      : { background: "var(--color-surface)", borderColor: "var(--color-muted)" }
                }
              />
            </span>
            <span className="min-w-0">
              <span className={`block font-mono text-[11px] font-medium uppercase tracking-[0.08em] ${done || current ? "text-text" : "text-muted"}`}>
                {t.label}
                <span className="sr-only">{done ? " (completed)" : current ? " (current)" : " (upcoming)"}</span>
              </span>
              {current && stageLabel && stageLabel !== t.label && (
                <span className="block text-xs" style={{ color: fill }}>{stageLabel}</span>
              )}
              <span className={`block text-xs ${done || current ? "text-muted" : "text-muted/50"}`}>
                {dates[i] ? <time dateTime={dates[i]!.slice(0, 10)}>{shortDate(dates[i]!)}</time> : done || current ? "—" : ""}
              </span>
            </span>
          </li>
        );
      })}
    </ol>
  );
}

/** Compact 5-segment bar for tables; visible text label kept alongside. */
export function MiniStageBar({ stage, label }: { stage: string | null; label: string }) {
  const cur = trackIndex(stage);
  const reinjured = stage === "reinjured";
  const step = cur >= 0 ? `step ${cur + 1} of ${TRACK.length}` : "no update yet";
  return (
    <span className="inline-flex flex-col gap-1">
      <span className="flex gap-0.5" role="img" aria-label={`Recovery: ${label} (${step})`}>
        {TRACK.map((t, i) => (
          <span
            key={t.key}
            style={{ animationDelay: `${i * 70}ms` }}
            className={`rr-seg h-1.5 w-4 rounded-sm ${
              i < cur ? "bg-teal" : i === cur ? (reinjured ? "bg-amber" : "bg-teal rr-glow") : "bg-border"
            }`}
          />
        ))}
      </span>
      <span className="text-xs text-muted" aria-hidden="true">{label}</span>
    </span>
  );
}
