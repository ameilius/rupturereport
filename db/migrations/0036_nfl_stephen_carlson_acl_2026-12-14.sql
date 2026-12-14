-- 0036: NFL: Stephen Carlson (CHI TE) torn left ACL, Week 14 at MIA (2026-12-14).
--   New tear: Stephen Carlson injured his left knee on the Bears' opening drive (first quarter) of the Week 14 win at the Dolphins on Sun 2026-12-13 (Hard Rock Stadium),
--   trying to corral a pass, and did not return (ESPN, Courtney Cronin: https://www.espn.com/nfl/story/_/id/50771895/bears-lb-devin-bush-carted-field-knee-injury).
--   Diagnosis: Ian Rapoport, Dec 14, 2026: torn ACL (https://x.com/RapSheet/status/2132527686840897730). Not reported as season-ending, so no "out for season" wording.
--   Game injury, regular season, away. Side: left (ESPN). Mechanism blank: only the Chicago Sun-Times describes contact (helmet to the knee); ESPN does not, and it is not on this record's sources.
--   Surface: in-game tear, from the stadium record (Hard Rock Stadium = natural grass).
--   Bio: official Bears roster, ESPN athlete 3948283 and Pro-Football-Reference agree (6-4, 248 lb); ESPN and PFR agree on DOB 1996-12-12, matching the roster's age 30.
-- League-qualified lookups; every statement is guarded, so re-running is a no-op.
SET NAMES utf8mb4;

-- Stephen Carlson (NFL CHI)
INSERT INTO players (league, first_name, last_name, slug, position, team_id)
SELECT 'NFL', 'Stephen', 'Carlson', 'stephen-carlson', 'TE', (SELECT id FROM teams WHERE league = 'NFL' AND abbreviation = 'CHI')
WHERE NOT EXISTS (SELECT 1 FROM players WHERE slug = 'stephen-carlson');
UPDATE players SET dob = COALESCE(dob, '1996-12-12'), height_in = COALESCE(height_in, 76), weight_lb = COALESCE(weight_lb, 248), headshot_path = COALESCE(headshot_path, '/players/stephen-carlson.png'), team_id = COALESCE((SELECT id FROM teams WHERE league = 'NFL' AND abbreviation = 'CHI'), team_id) WHERE slug = 'stephen-carlson' AND league = 'NFL';

-- Tear: stephen-carlson ACL 2026-12-13
INSERT INTO injuries (player_id, injury_type, injury_date, season, week, stadium_id, home_away, opponent_id, mechanism, body_side, phase, severity_notes, source)
SELECT p.id, 'ACL', '2026-12-13', COALESCE((SELECT CAST(s.v AS UNSIGNED) FROM settings s WHERE s.k = 'current_season'), 2026),
       14, (SELECT id FROM stadiums WHERE league = 'NFL' AND slug = 'hard-rock-stadium'), 'away', (SELECT id FROM teams WHERE league = 'NFL' AND abbreviation = 'MIA'), NULL, 'left', 'regular',
       'Injured his left knee on the Bears'' opening drive of the Week 14 win at the Dolphins while trying to corral a pass; left the game and did not return. Torn ACL reported the next day.',
       'https://www.espn.com/nfl/story/_/id/50771895/bears-lb-devin-bush-carted-field-knee-injury'
FROM players p WHERE p.slug = 'stephen-carlson' AND p.league = 'NFL'
  AND NOT EXISTS (SELECT 1 FROM injuries i WHERE i.player_id = p.id AND i.injury_type = 'ACL' AND i.injury_date = '2026-12-13');

-- Update: stephen-carlson diagnosis 2026-12-14
INSERT INTO progress_updates (injury_id, update_date, stage, status_label, notes, source)
SELECT i.id, '2026-12-14', 'diagnosis', 'Torn ACL confirmed', 'Ian Rapoport of NFL Network reported a torn ACL suffered in Sunday''s win at Miami.', 'https://x.com/RapSheet/status/2132527686840897730'
FROM injuries i JOIN players p ON p.id = i.player_id
WHERE p.slug = 'stephen-carlson' AND p.league = 'NFL' AND i.injury_type = 'ACL' AND i.injury_date = '2026-12-13'
  AND NOT EXISTS (SELECT 1 FROM progress_updates x WHERE x.injury_id = i.id AND x.stage = 'diagnosis' AND x.update_date = '2026-12-14');
