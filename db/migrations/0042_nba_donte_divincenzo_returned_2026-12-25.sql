-- 0042: NBA: Donte DiVincenzo returned to the NBA court on Christmas Day, Dec. 25, 2026.
--   NBA.com box score: 23:42, 13 points (4-10 FG, 4-9 3P, 1-2 FT), 0 rebounds, 3 assists, in Minnesota's 114-107 loss to the Oklahoma City Thunder.
--   244 days after tearing his right Achilles on April 25, 2026. AP on NBA.com: season debut Friday, back in 244 days.
-- League-qualified lookups; every statement is guarded, so re-running is a no-op.
SET NAMES utf8mb4;

-- Update: donte-divincenzo returned 2026-12-25
INSERT INTO progress_updates (injury_id, update_date, stage, status_label, notes, source)
SELECT i.id, '2026-12-25', 'returned', 'Returned to NBA court', 'Made his 2026-27 season debut on Christmas Day, Dec. 25, 2026, against the Oklahoma City Thunder, 244 days after tearing his right Achilles on April 25, 2026. He played 23:42 off the bench with 13 points (4-of-10 FG, 4-of-9 from three), 0 rebounds and 3 assists in Minnesota''s 114-107 loss.', 'https://www.nba.com/game/okc-vs-min-0022600013/box-score'
FROM injuries i JOIN players p ON p.id = i.player_id
WHERE p.slug = 'donte-divincenzo' AND p.league = 'NBA' AND i.injury_type = 'Achilles' AND i.injury_date = '2026-04-25'
  AND NOT EXISTS (SELECT 1 FROM progress_updates x WHERE x.injury_id = i.id AND x.stage = 'returned' AND x.update_date = '2026-12-25');
