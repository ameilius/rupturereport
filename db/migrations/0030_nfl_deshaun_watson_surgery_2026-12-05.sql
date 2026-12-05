-- 0030: NFL: Deshaun Watson surgery-stage update (report date 2026-12-05).
--   Tom Pelissero via Yahoo Sports, Dec 5, 2026: knee reconstruction surgery;
--   expected to miss the entire 2027 season. The actual surgery date was not
--   reported, so notes include "The surgery date was not reported." and this
--   row must not count toward days-from-tear-to-surgery (lib/stats.ts) or fill
--   the Recovery stepper surgery date (lib/recovery.ts).
--   Tenure/release speculation from the same report is omitted (not treated as fact).
-- League-qualified lookups; every statement is guarded, so re-running is a no-op.
SET NAMES utf8mb4;

-- Update: deshaun-watson surgery 2026-12-05 (report date; surgery calendar date unknown)
INSERT INTO progress_updates (injury_id, update_date, stage, status_label, notes, source)
SELECT i.id, '2026-12-05', 'surgery', 'Expected to miss the entire 2027 season', 'Knee reconstruction surgery; expected to miss the entire 2027 season, per Tom Pelissero. The surgery date was not reported.', 'https://x.com/YahooSports/status/2129221268893286858'
FROM injuries i JOIN players p ON p.id = i.player_id
WHERE p.slug = 'deshaun-watson' AND p.league = 'NFL' AND i.injury_type = 'ACL' AND i.injury_date = '2026-11-29'
  AND NOT EXISTS (SELECT 1 FROM progress_updates x WHERE x.injury_id = i.id AND x.stage = 'surgery' AND x.update_date = '2026-12-05');
