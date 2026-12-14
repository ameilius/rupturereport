-- 0034: NFL: De'Von Achane (MIA RB) — mark the Nov 11, 2026 surgery update as "surgery date not reported".
--   Head coach Jeff Hafley said on Nov. 11 that Achane "had his surgery" but did not give a date:
--   https://www.miamidolphins.com/news/transcript-hc-jeff-hafley-press-conference-november-11
--   The note said "The surgery date was not given." instead of the standard phrase, so /stats used the
--   Nov 11 report date as the surgery date (45 days after the tear) in the tear-to-surgery figures.
--   This swaps in the standard phrase (lib/recovery.ts SURGERY_DATE_NOT_REPORTED) so the update stays on
--   the timeline but is excluded from tear-to-surgery stats. Stage, label, date and source are unchanged.
-- League-qualified lookup; guarded so re-running is a no-op.
SET NAMES utf8mb4;

UPDATE progress_updates pu
JOIN injuries i ON i.id = pu.injury_id
JOIN players p ON p.id = i.player_id
SET pu.notes = REPLACE(pu.notes, 'The surgery date was not given.', 'The surgery date was not reported.')
WHERE p.slug = 'devon-achane' AND p.league = 'NFL'
  AND i.injury_type = 'ACL' AND i.injury_date = '2026-09-27'
  AND pu.stage = 'surgery' AND pu.update_date = '2026-11-11'
  AND pu.notes LIKE '%The surgery date was not given.%'
  AND pu.notes NOT LIKE '%The surgery date was not reported.%';
