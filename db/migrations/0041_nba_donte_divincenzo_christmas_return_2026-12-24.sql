-- 0041: NBA: Donte DiVincenzo set for Christmas Day season debut (reported 2026-12-24).
--   ESPN (Shams Charania and Dave McMenamin), Dec 24, 2026: will make his 2026-27 season debut Friday, Dec 25, 2026 against the Oklahoma City Thunder,
--   eight months to the day (244 days) after tearing his right Achilles on April 25, 2026. Stage stays practice_full until he plays.
-- League-qualified lookups; every statement is guarded, so re-running is a no-op.
SET NAMES utf8mb4;

-- Update: donte-divincenzo practice_full 2026-12-24
INSERT INTO progress_updates (injury_id, update_date, stage, status_label, notes, source)
SELECT i.id, '2026-12-24', 'practice_full', 'Set for Christmas Day debut', 'Set to make his 2026-27 season debut on Christmas Day (Dec. 25, 2026) against the Oklahoma City Thunder, eight months to the day (244 days) after tearing his right Achilles on April 25, 2026 (Shams Charania and Dave McMenamin, ESPN).', 'https://www.espn.com/nba/story/_/id/50868864/minnesota-timberwolves-donte-divincenzo-achilles-nba'
FROM injuries i JOIN players p ON p.id = i.player_id
WHERE p.slug = 'donte-divincenzo' AND p.league = 'NBA' AND i.injury_type = 'Achilles' AND i.injury_date = '2026-04-25'
  AND NOT EXISTS (SELECT 1 FROM progress_updates x WHERE x.injury_id = i.id AND x.stage = 'practice_full' AND x.update_date = '2026-12-24');
