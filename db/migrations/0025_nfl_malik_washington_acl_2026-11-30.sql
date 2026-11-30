-- 0025: NFL: Malik Washington (MIA WR) torn ACL, Week 12 vs NYJ (2026-11-30).
--   New tear: Malik Washington (MIA WR) tore his ACL in the first quarter of the Dolphins' 23-12 Week 12 home loss to the Jets on Sun 2026-11-29 at Hard Rock Stadium.
--   Carted off after an 8-yard catch and ruled out (NFL.com Week 12 injury roundup; Miami Herald).
--   Diagnosis: Ian Rapoport, NFL Network, Nov 30, 2026: tore his ACL, out for the season (https://x.com/RapSheet/status/2127448831839064151).
--   Side not reported; mechanism left blank. No surgery update yet.
--   Surface: in-game tear, from the stadium record (Hard Rock Stadium = natural grass).
--   Bio from the official Dolphins roster (5-8, 192 lb, WR). DOB left blank: the Dolphins roster (2000-10-20) and ESPN (2001-01-04) disagree.
-- League-qualified lookups; every statement is guarded, so re-running is a no-op.
SET NAMES utf8mb4;

-- Malik Washington (NFL MIA)
INSERT INTO players (league, first_name, last_name, slug, position, team_id)
SELECT 'NFL', 'Malik', 'Washington', 'malik-washington', 'WR', (SELECT id FROM teams WHERE league = 'NFL' AND abbreviation = 'MIA')
WHERE NOT EXISTS (SELECT 1 FROM players WHERE slug = 'malik-washington');
UPDATE players SET height_in = COALESCE(height_in, 68), weight_lb = COALESCE(weight_lb, 192), headshot_path = COALESCE(headshot_path, '/players/malik-washington.png'), team_id = COALESCE((SELECT id FROM teams WHERE league = 'NFL' AND abbreviation = 'MIA'), team_id) WHERE slug = 'malik-washington' AND league = 'NFL';

-- Tear: malik-washington ACL 2026-11-29
INSERT INTO injuries (player_id, injury_type, injury_date, season, week, stadium_id, home_away, opponent_id, mechanism, body_side, phase, severity_notes, source)
SELECT p.id, 'ACL', '2026-11-29', COALESCE((SELECT CAST(s.v AS UNSIGNED) FROM settings s WHERE s.k = 'current_season'), 2026),
       12, (SELECT id FROM stadiums WHERE league = 'NFL' AND slug = 'hard-rock-stadium'), 'home', (SELECT id FROM teams WHERE league = 'NFL' AND abbreviation = 'NYJ'), NULL, NULL, 'regular',
       'Injured in the first quarter of the Dolphins'' 23-12 Week 12 home loss to the Jets at Hard Rock Stadium. Carted off and ruled out. Out for the season.',
       'https://x.com/RapSheet/status/2127448831839064151'
FROM players p WHERE p.slug = 'malik-washington' AND p.league = 'NFL'
  AND NOT EXISTS (SELECT 1 FROM injuries i WHERE i.player_id = p.id AND i.injury_type = 'ACL' AND i.injury_date = '2026-11-29');

-- Update: malik-washington diagnosis 2026-11-30
INSERT INTO progress_updates (injury_id, update_date, stage, status_label, notes, source)
SELECT i.id, '2026-11-30', 'diagnosis', 'Torn ACL confirmed; out for season', 'Ian Rapoport and Mike Garafolo of NFL Network reported a torn ACL; out for the season.', 'https://x.com/RapSheet/status/2127448831839064151'
FROM injuries i JOIN players p ON p.id = i.player_id
WHERE p.slug = 'malik-washington' AND p.league = 'NFL' AND i.injury_type = 'ACL' AND i.injury_date = '2026-11-29'
  AND NOT EXISTS (SELECT 1 FROM progress_updates x WHERE x.injury_id = i.id AND x.stage = 'diagnosis' AND x.update_date = '2026-11-30');
