/** Five-step recovery track mapped from the progress_updates.stage enum (client-safe, no DB imports). */
export const TRACK = [
  { key: "diagnosis", label: "Diagnosis", stages: ["diagnosis"] },
  { key: "surgery", label: "Surgery", stages: ["surgery"] },
  { key: "rehab", label: "Rehab", stages: ["immobilization", "non_weight_bearing", "weight_bearing", "jogging", "cutting"] },
  { key: "practice", label: "Practice", stages: ["practice_limited", "practice_full"] },
  { key: "return", label: "Return", stages: ["game_ready", "returned"] },
] as const;

/** Index of the track step for a stage; -1 for unknown/none. "reinjured" restarts at Diagnosis. */
export function trackIndex(stage: string | null | undefined): number {
  if (!stage) return -1;
  if (stage === "reinjured") return 0;
  return TRACK.findIndex((t) => (t.stages as readonly string[]).includes(stage));
}

/**
 * Notes phrase that marks a surgery-stage update as "stage known, calendar
 * date of surgery unknown." Used so a report-dated Surgery update can move
 * current stage without counting toward days-from-tear-to-surgery or filling
 * the stepper date.
 */
export const SURGERY_DATE_NOT_REPORTED = "The surgery date was not reported.";

/** Notes phrase for a surgery update dated by its report date. The date still counts, but is labeled approximate. */
export const SURGERY_DATE_APPROXIMATE = "date approximate";

export function surgeryDateApproximate(u: { stage: string; notes?: string | null }): boolean {
  return u.stage === "surgery" && (u.notes ?? "").toLowerCase().includes(SURGERY_DATE_APPROXIMATE);
}

export function surgeryDateKnown(u: { stage: string; notes?: string | null }): boolean {
  return u.stage !== "surgery" || !(u.notes ?? "").includes(SURGERY_DATE_NOT_REPORTED);
}

/** Earliest known date per track step from progress updates (after the most recent re-injury). */
export function trackDates(updates: { stage: string; updateDate: string | null; notes?: string | null }[]): (string | null)[] {
  const lastRe = updates.map((u) => u.stage).lastIndexOf("reinjured");
  const relevant = lastRe >= 0 ? updates.slice(lastRe) : updates;
  const out: (string | null)[] = TRACK.map(() => null);
  for (const u of relevant) {
    const i = trackIndex(u.stage);
    const date = surgeryDateKnown(u) ? u.updateDate : null;
    if (i >= 0 && date && (!out[i] || date < out[i]!)) out[i] = date;
  }
  return out;
}
