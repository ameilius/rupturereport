-- 0027: NFL: Deshaun Watson (CLE QB) torn left ACL, Week 12 vs LV (2026-11-30).
--   New tear: Deshaun Watson (CLE QB) tore his left ACL in the Browns' 16-13 Week 12 Sunday Night Football home loss to the Raiders on Sun 2026-11-29 at Huntington Bank Field.
--   Injured on a sideline scramble with 1:15 left; carted off and hospitalized.
--   Diagnosis: Tom Pelissero, NFL Network, Nov 30, 2026: torn left ACL, to be reconstructed in the coming months after the fracture and ligaments repaired Nov 30 have healed (https://x.com/TomPelissero/status/2127542506057351416).
--   Also: fractured left tibial plateau and lateral ligament damage; surgery Nov 30 repaired the fracture and lateral ligaments, not the ACL (Ian Rapoport, https://x.com/RapSheet/status/2127476424520986950). Browns ruled him out for the season.
--   Side: left (reported). Mechanism left blank. No surgery-stage update: the ACL reconstruction has not happened yet.
--   Week 12 verified against the ESPN scoreboard. Surface from the stadium record (Huntington Bank Field = natural grass).
--   Bio: ESPN athlete 3122840 and the official Browns roster agree (DOB 1995-09-14, 6-3, 223 lb).
-- League-qualified lookups; every statement is guarded, so re-running is a no-op.
SET NAMES utf8mb4;

-- Deshaun Watson (NFL CLE)
INSERT INTO players (league, first_name, last_name, slug, position, team_id)
SELECT 'NFL', 'Deshaun', 'Watson', 'deshaun-watson', 'QB', (SELECT id FROM teams WHERE league = 'NFL' AND abbreviation = 'CLE')
WHERE NOT EXISTS (SELECT 1 FROM players WHERE slug = 'deshaun-watson');
UPDATE players SET dob = COALESCE(dob, '1995-09-14'), height_in = COALESCE(height_in, 75), weight_lb = COALESCE(weight_lb, 223), headshot_path = COALESCE(headshot_path, '/players/deshaun-watson.png'), team_id = COALESCE((SELECT id FROM teams WHERE league = 'NFL' AND abbreviation = 'CLE'), team_id) WHERE slug = 'deshaun-watson' AND league = 'NFL';

-- Tear: deshaun-watson ACL 2026-11-29
INSERT INTO injuries (player_id, injury_type, injury_date, season, week, stadium_id, home_away, opponent_id, mechanism, body_side, phase, severity_notes, source)
SELECT p.id, 'ACL', '2026-11-29', COALESCE((SELECT CAST(s.v AS UNSIGNED) FROM settings s WHERE s.k = 'current_season'), 2026),
       12, (SELECT id FROM stadiums WHERE league = 'NFL' AND slug = 'huntington-bank-field'), 'home', (SELECT id FROM teams WHERE league = 'NFL' AND abbreviation = 'LV'), NULL, 'left', 'regular',
       'Injured late in the Browns'' 16-13 Week 12 Sunday Night Football home loss to the Raiders at Huntington Bank Field. Also fractured his left tibial plateau with lateral ligament damage. Out for the season.',
       'https://x.com/TomPelissero/status/2127542506057351416'
FROM players p WHERE p.slug = 'deshaun-watson' AND p.league = 'NFL'
  AND NOT EXISTS (SELECT 1 FROM injuries i WHERE i.player_id = p.id AND i.injury_type = 'ACL' AND i.injury_date = '2026-11-29');

-- Update: deshaun-watson diagnosis 2026-11-30
INSERT INTO progress_updates (injury_id, update_date, stage, status_label, notes, source)
SELECT i.id, '2026-11-30', 'diagnosis', 'Torn left ACL confirmed; out for season', 'Tom Pelissero of NFL Network reported a torn left ACL, to be reconstructed in the coming months after the tibial plateau fracture and lateral ligaments, repaired Nov 30, have healed. Out for the season.', 'https://x.com/TomPelissero/status/2127542506057351416'
FROM injuries i JOIN players p ON p.id = i.player_id
WHERE p.slug = 'deshaun-watson' AND p.league = 'NFL' AND i.injury_type = 'ACL' AND i.injury_date = '2026-11-29'
  AND NOT EXISTS (SELECT 1 FROM progress_updates x WHERE x.injury_id = i.id AND x.stage = 'diagnosis' AND x.update_date = '2026-11-30');
