-- 0035: NFL: Devin Bush (CHI LB) torn right ACL, Week 14 at MIA (2026-12-14).
--   New tear: Devin Bush tore the ACL in his right knee early in the third quarter of the Bears' Week 14 win at the Dolphins on Sun 2026-12-13 (Hard Rock Stadium).
--   Went down awkwardly while defending a short pass and was carted off. Initially feared to be an MCL sprain; an MRI showed the torn ACL. Season-ending.
--   Diagnosis: Adam Schefter, Dec 14, 2026 (https://x.com/AdamSchefter/status/2132510795044970957); ESPN, Courtney Cronin (https://www.espn.com/nfl/story/_/id/50781175/source-bears-lb-devin-bush-torn-acl).
--   Game injury, regular season, away. Side: right (ESPN). Mechanism blank: ESPN does not say contact or non-contact.
--   Surface: in-game tear, from the stadium record (Hard Rock Stadium = natural grass; confirmed by Sporting News 2026 surface list and The Athletic).
--   Bio: official Bears roster, ESPN athlete 4036261, FOX Sports and USA Today agree (5-11, 234 lb, DOB 1998-07-18).
--   Prior history (ESPN): tore the ACL in the same knee with the Steelers in 2020.
-- League-qualified lookups; every statement is guarded, so re-running is a no-op.
SET NAMES utf8mb4;

-- Devin Bush (NFL CHI)
INSERT INTO players (league, first_name, last_name, slug, position, team_id)
SELECT 'NFL', 'Devin', 'Bush', 'devin-bush', 'LB', (SELECT id FROM teams WHERE league = 'NFL' AND abbreviation = 'CHI')
WHERE NOT EXISTS (SELECT 1 FROM players WHERE slug = 'devin-bush');
UPDATE players SET dob = COALESCE(dob, '1998-07-18'), height_in = COALESCE(height_in, 71), weight_lb = COALESCE(weight_lb, 234), headshot_path = COALESCE(headshot_path, '/players/devin-bush.png'), team_id = COALESCE((SELECT id FROM teams WHERE league = 'NFL' AND abbreviation = 'CHI'), team_id) WHERE slug = 'devin-bush' AND league = 'NFL';

-- Tear: devin-bush ACL 2026-12-13
INSERT INTO injuries (player_id, injury_type, injury_date, season, week, stadium_id, home_away, opponent_id, mechanism, body_side, phase, severity_notes, source)
SELECT p.id, 'ACL', '2026-12-13', COALESCE((SELECT CAST(s.v AS UNSIGNED) FROM settings s WHERE s.k = 'current_season'), 2026),
       14, (SELECT id FROM stadiums WHERE league = 'NFL' AND slug = 'hard-rock-stadium'), 'away', (SELECT id FROM teams WHERE league = 'NFL' AND abbreviation = 'MIA'), NULL, 'right', 'regular',
       'Tore the ACL in his right knee early in the third quarter of the Bears'' Week 14 win at the Dolphins, going down awkwardly while defending a short pass; carted off. Initially feared to be an MCL sprain; an MRI showed the torn ACL. Out for the season. Previously tore the ACL in the same knee with the Steelers in 2020.',
       'https://www.espn.com/nfl/story/_/id/50781175/source-bears-lb-devin-bush-torn-acl'
FROM players p WHERE p.slug = 'devin-bush' AND p.league = 'NFL'
  AND NOT EXISTS (SELECT 1 FROM injuries i WHERE i.player_id = p.id AND i.injury_type = 'ACL' AND i.injury_date = '2026-12-13');

-- Update: devin-bush diagnosis 2026-12-14
INSERT INTO progress_updates (injury_id, update_date, stage, status_label, notes, source)
SELECT i.id, '2026-12-14', 'diagnosis', 'Torn ACL confirmed; out for season', 'Adam Schefter reported a torn ACL in his right knee after an MRI; out for the season (ESPN).', 'https://x.com/AdamSchefter/status/2132510795044970957'
FROM injuries i JOIN players p ON p.id = i.player_id
WHERE p.slug = 'devin-bush' AND p.league = 'NFL' AND i.injury_type = 'ACL' AND i.injury_date = '2026-12-13'
  AND NOT EXISTS (SELECT 1 FROM progress_updates x WHERE x.injury_id = i.id AND x.stage = 'diagnosis' AND x.update_date = '2026-12-14');
