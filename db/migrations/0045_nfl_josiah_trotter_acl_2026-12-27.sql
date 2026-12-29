-- 0045: NFL: Josiah Trotter (TB LB) torn ACL, Week 16 at ATL (2026-12-27). Added 2026-12-28.
--   New tear: Josiah Trotter hurt his knee early in the third quarter of the Buccaneers' 26-9 Week 16 road win at the Falcons on Sun 2026-12-27
--   (Mercedes-Benz Stadium). ESPN play-by-play: injured during the play with 14:10 left in the third quarter
--   (https://www.espn.com/nfl/game/_/gameId/401873146).
--   NBC Sports: non-contact knee injury on a pass rush when his knee buckled as he tried to change directions; carted off and ruled out
--   (https://www.nbcsports.com/nfl/josiah-trotter/0000019f-af74-dd3d-abdf-bf7df0900000/news). Buccaneers Wire also reports a non-contact knee injury.
--   Diagnosis: Adam Schefter, Dec 28, 2026, per league sources; tests that day revealed the torn ACL.
--   (https://x.com/AdamSchefter/status/2137717032586235959). Also ESPN and Pro Football Rumors, which report the end of his rookie season.
--   Game injury, regular season, away. Side blank: no source names left or right. Mechanism: non_contact (NBC Sports, Buccaneers Wire).
--   Surgery: not reported.
--   Surface: in-game tear, from the stadium record (Mercedes-Benz Stadium = artificial, FieldTurf).
--   Bio: official Buccaneers roster (LB, No. 45), ESPN athlete 4870998 and Wikipedia agree on name Josiah Trotter (no suffix), 6-2, 237 lb, DOB 2005-04-15.
--   Draft pick differs: Bucs roster and ESPN player data say 2026 second round, No. 46; ESPN's Dec 28 story says No. 48. Not stored or published.
--   Prior history: missed his 2023 freshman season at West Virginia after a lower-leg/knee injury requiring surgery; the reports found do not name an ACL or Achilles tear.
-- League-qualified lookups; every statement is guarded, so re-running is a no-op.
SET NAMES utf8mb4;

-- Josiah Trotter (NFL TB)
INSERT INTO players (league, first_name, last_name, slug, position, team_id)
SELECT 'NFL', 'Josiah', 'Trotter', 'josiah-trotter', 'LB', (SELECT id FROM teams WHERE league = 'NFL' AND abbreviation = 'TB')
WHERE NOT EXISTS (SELECT 1 FROM players WHERE slug = 'josiah-trotter');
UPDATE players SET dob = COALESCE(dob, '2005-04-15'), height_in = COALESCE(height_in, 74), weight_lb = COALESCE(weight_lb, 237), headshot_path = COALESCE(headshot_path, '/players/josiah-trotter.png'), team_id = COALESCE((SELECT id FROM teams WHERE league = 'NFL' AND abbreviation = 'TB'), team_id) WHERE slug = 'josiah-trotter' AND league = 'NFL';

-- Tear: josiah-trotter ACL 2026-12-27
INSERT INTO injuries (player_id, injury_type, injury_date, season, week, stadium_id, home_away, opponent_id, mechanism, body_side, phase, severity_notes, source)
SELECT p.id, 'ACL', '2026-12-27', COALESCE((SELECT CAST(s.v AS UNSIGNED) FROM settings s WHERE s.k = 'current_season'), 2026),
       16, (SELECT id FROM stadiums WHERE league = 'NFL' AND slug = 'mercedes-benz-stadium'), 'away', (SELECT id FROM teams WHERE league = 'NFL' AND abbreviation = 'ATL'), 'non_contact', NULL, 'regular',
       'Tore his ACL early in the third quarter of the Buccaneers'' 26-9 Week 16 road win at the Falcons at Mercedes-Benz Stadium. Non-contact knee injury on a pass rush; carted off and ruled out. Adam Schefter reported the torn ACL the next day after tests. Out for the rest of his rookie season.',
       'https://www.espn.com/nfl/story/_/id/50905521/trotter-brothers-suffer-torn-acls'
FROM players p WHERE p.slug = 'josiah-trotter' AND p.league = 'NFL'
  AND NOT EXISTS (SELECT 1 FROM injuries i WHERE i.player_id = p.id AND i.injury_type = 'ACL' AND i.injury_date = '2026-12-27');

-- Update: josiah-trotter diagnosis 2026-12-28
INSERT INTO progress_updates (injury_id, update_date, stage, status_label, notes, source)
SELECT i.id, '2026-12-28', 'diagnosis', 'Torn ACL confirmed; out for season', 'Adam Schefter reported, per league sources, that tests revealed Josiah Trotter tore his ACL during Sunday''s win at Atlanta.', 'https://x.com/AdamSchefter/status/2137717032586235959'
FROM injuries i JOIN players p ON p.id = i.player_id
WHERE p.slug = 'josiah-trotter' AND p.league = 'NFL' AND i.injury_type = 'ACL' AND i.injury_date = '2026-12-27'
  AND NOT EXISTS (SELECT 1 FROM progress_updates x WHERE x.injury_id = i.id AND x.stage = 'diagnosis' AND x.update_date = '2026-12-28');
