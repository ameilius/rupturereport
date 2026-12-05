-- 0031: NFL: Jadarian Price (SEA RB) torn ACL in practice (2026-12-05).
--   New tear: Jadarian Price (SEA RB) tore his ACL in a non-contact injury during Thursday practice on 2026-12-03 and is out for the season (Tom Pelissero, The Ringer / Netflix Sports, Dec 5, 2026: https://x.com/TomPelissero/status/2129304806606942384).
--   Practice injury: no week/stadium/opponent/surface (practice surface not reported). Knee side not reported (blank). Mechanism: non_contact. Phase: regular.
--   Bio: ESPN athlete 4685512, Pro-Football-Reference, and the official Seahawks roster agree on height and weight (5-11, 209 lb). ESPN and PFR agree on DOB 2003-10-09; the official roster lists age 23, which matches. Official roster, ESPN, PFR, and NFL.com agree he was the 2026 first-round pick, No. 32 overall.
--   Prior history (sourced): ruptured his left Achilles at Notre Dame in June 2022 and missed that season (Notre Dame official athletics site; The Athletic, June 24, 2022). No prior ACL tear found.
-- League-qualified lookups; every statement is guarded, so re-running is a no-op.
SET NAMES utf8mb4;

-- Jadarian Price (NFL SEA)
INSERT INTO players (league, first_name, last_name, slug, position, team_id)
SELECT 'NFL', 'Jadarian', 'Price', 'jadarian-price', 'RB', (SELECT id FROM teams WHERE league = 'NFL' AND abbreviation = 'SEA')
WHERE NOT EXISTS (SELECT 1 FROM players WHERE slug = 'jadarian-price');
UPDATE players SET dob = COALESCE(dob, '2003-10-09'), height_in = COALESCE(height_in, 71), weight_lb = COALESCE(weight_lb, 209), headshot_path = COALESCE(headshot_path, '/players/jadarian-price.png'), team_id = COALESCE((SELECT id FROM teams WHERE league = 'NFL' AND abbreviation = 'SEA'), team_id) WHERE slug = 'jadarian-price' AND league = 'NFL';

-- Tear: jadarian-price ACL 2026-12-03
INSERT INTO injuries (player_id, injury_type, injury_date, season, week, stadium_id, home_away, opponent_id, mechanism, body_side, phase, severity_notes, source)
SELECT p.id, 'ACL', '2026-12-03', COALESCE((SELECT CAST(s.v AS UNSIGNED) FROM settings s WHERE s.k = 'current_season'), 2026),
       NULL, NULL, NULL, NULL, 'non_contact', NULL, 'regular',
       'Tore his ACL in a non-contact injury during Thursday practice (Dec 3) ahead of Week 13 and is out for the season. 2026 first-round pick (No. 32 overall) from Notre Dame. Previously ruptured his left Achilles at Notre Dame in June 2022 and missed that season.',
       'https://x.com/TomPelissero/status/2129304806606942384'
FROM players p WHERE p.slug = 'jadarian-price' AND p.league = 'NFL'
  AND NOT EXISTS (SELECT 1 FROM injuries i WHERE i.player_id = p.id AND i.injury_type = 'ACL' AND i.injury_date = '2026-12-03');

-- Update: jadarian-price diagnosis 2026-12-05
INSERT INTO progress_updates (injury_id, update_date, stage, status_label, notes, source)
SELECT i.id, '2026-12-05', 'diagnosis', 'Torn ACL confirmed; out for season', 'Tom Pelissero reported a torn ACL suffered in Thursday''s practice, a non-contact injury; out for the season.', 'https://x.com/TomPelissero/status/2129304806606942384'
FROM injuries i JOIN players p ON p.id = i.player_id
WHERE p.slug = 'jadarian-price' AND p.league = 'NFL' AND i.injury_type = 'ACL' AND i.injury_date = '2026-12-03'
  AND NOT EXISTS (SELECT 1 FROM progress_updates x WHERE x.injury_id = i.id AND x.stage = 'diagnosis' AND x.update_date = '2026-12-05');
