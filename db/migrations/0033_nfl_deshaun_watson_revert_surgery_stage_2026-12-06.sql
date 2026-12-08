-- 0033: NFL: Deshaun Watson (CLE QB) — revert Surgery stage back to Diagnosis (report date 2026-12-06).
--   The Dec 5, 2026 Surgery update (migration 0030, commit e8fc6e6) treated Pelissero's
--   "knee reconstruction" report as the ACL surgery. On Dec 6, Ian Rapoport and Adam Schefter
--   reported that the Nov 30 surgery repaired a tibial plateau fracture and a torn LCL, and that
--   the ACL surgery is expected in March:
--   https://www.espn.com/nfl/story/_/id/50691775/deshaun-watson-set-2nd-surgery-march-lcl-repair
--   Removes that Surgery progress update so the latest stage is Diagnosis again, and adds a
--   Dec 6, 2026 Diagnosis note citing the ESPN report. Does not change the Nov 30 diagnosis
--   update, injuries.severity_notes, or the player bio.
-- League-qualified lookups; every statement is guarded, so re-running is a no-op.
SET NAMES utf8mb4;

-- Remove the Dec 5, 2026 surgery-stage update added in 0030.
DELETE pu FROM progress_updates pu
JOIN injuries i ON i.id = pu.injury_id
JOIN players p ON p.id = i.player_id
WHERE p.slug = 'deshaun-watson' AND p.league = 'NFL'
  AND i.injury_type = 'ACL' AND i.injury_date = '2026-11-29'
  AND pu.stage = 'surgery' AND pu.update_date = '2026-12-05'
  AND pu.source = 'https://x.com/YahooSports/status/2129221268893286858';

-- Update: deshaun-watson diagnosis 2026-12-06 (Nov 30 procedure was fracture + LCL; ACL surgery expected March)
INSERT INTO progress_updates (injury_id, update_date, stage, status_label, notes, source)
SELECT i.id, '2026-12-06', 'diagnosis', 'ACL reconstruction expected in March',
       'Nov 30 surgery repaired a tibial plateau fracture and torn LCL; ACL reconstruction expected in March, per Ian Rapoport and Adam Schefter.',
       'https://www.espn.com/nfl/story/_/id/50691775/deshaun-watson-set-2nd-surgery-march-lcl-repair'
FROM injuries i JOIN players p ON p.id = i.player_id
WHERE p.slug = 'deshaun-watson' AND p.league = 'NFL' AND i.injury_type = 'ACL' AND i.injury_date = '2026-11-29'
  AND NOT EXISTS (
    SELECT 1 FROM progress_updates x
    WHERE x.injury_id = i.id AND x.stage = 'diagnosis' AND x.update_date = '2026-12-06'
  );
