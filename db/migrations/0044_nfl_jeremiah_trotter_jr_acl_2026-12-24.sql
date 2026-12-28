-- 0044: NFL: Jeremiah Trotter Jr. (PHI LB) torn ACL, Week 16 vs HOU (2026-12-24). Added 2026-12-28.
--   New tear: Jeremiah Trotter Jr. hurt his knee early in the second quarter of the Eagles' 17-13 Week 16 home loss to the Texans on Thu 2026-12-24
--   (Lincoln Financial Field). His leg appeared to give out while engaged in a block; he was carted to the locker room after being evaluated in the medical tent
--   and ruled out (ESPN, Tim McManus: https://www.espn.com/nfl/story/_/id/50876393/eagles-lb-jeremiah-trotter-carted-knee-injury-vs-texans).
--   ESPN play-by-play: injured on a Woody Marks run with 12:56 left in the second quarter (NBC Sports/PFT says 12:50). He had been listed on the injury report
--   with a knee injury during Week 16 prep (NBC Sports/PFT; RotoWire).
--   Diagnosis: Mike Garafolo, Dec 28, 2026, sources say: "#Eagles LB Jeremiah Trotter Jr. suffered a torn ACL in Thursday's loss to the #Texans, sources say."
--   (https://x.com/MikeGarafolo/status/2137583356921446626).
--   Game injury, regular season, home. Side blank: NBC Sports/PFT wrote that his right knee "appeared to buckle", but no diagnosis report names the side.
--   Mechanism blank: he was engaged with a blocker, but no source states contact or non-contact for the tear.
--   Surgery: not reported.
--   Surface: in-game tear, from the stadium record (Lincoln Financial Field = hybrid grass).
--   Bio: official Eagles roster and ESPN athlete 4432777 agree (6-0, 225 lb, LB, No. 54, Clemson). DOB 2002-12-24 from ESPN; NBC Sports Philadelphia reported he turned 24
--   on game day, Dec 24. Drafted by Philadelphia in the fifth round (No. 155) of the 2024 NFL Draft (ESPN; NBC Sports Philadelphia).
--   Prior history: no prior ACL or Achilles tear found.
-- League-qualified lookups; every statement is guarded, so re-running is a no-op.
SET NAMES utf8mb4;

-- Jeremiah Trotter Jr. (NFL PHI)
INSERT INTO players (league, first_name, last_name, slug, position, team_id)
SELECT 'NFL', 'Jeremiah', 'Trotter Jr.', 'jeremiah-trotter-jr', 'LB', (SELECT id FROM teams WHERE league = 'NFL' AND abbreviation = 'PHI')
WHERE NOT EXISTS (SELECT 1 FROM players WHERE slug = 'jeremiah-trotter-jr');
UPDATE players SET dob = COALESCE(dob, '2002-12-24'), height_in = COALESCE(height_in, 72), weight_lb = COALESCE(weight_lb, 225), headshot_path = COALESCE(headshot_path, '/players/jeremiah-trotter-jr.png'), team_id = COALESCE((SELECT id FROM teams WHERE league = 'NFL' AND abbreviation = 'PHI'), team_id) WHERE slug = 'jeremiah-trotter-jr' AND league = 'NFL';

-- Tear: jeremiah-trotter-jr ACL 2026-12-24
INSERT INTO injuries (player_id, injury_type, injury_date, season, week, stadium_id, home_away, opponent_id, mechanism, body_side, phase, severity_notes, source)
SELECT p.id, 'ACL', '2026-12-24', COALESCE((SELECT CAST(s.v AS UNSIGNED) FROM settings s WHERE s.k = 'current_season'), 2026),
       16, (SELECT id FROM stadiums WHERE league = 'NFL' AND slug = 'lincoln-financial-field'), 'home', (SELECT id FROM teams WHERE league = 'NFL' AND abbreviation = 'HOU'), NULL, NULL, 'regular',
       'Hurt his knee early in the second quarter of the Eagles'' 17-13 Week 16 home loss to the Texans at Lincoln Financial Field; his leg appeared to give out while engaged in a block. Carted to the locker room and ruled out. Mike Garafolo reported the torn ACL on Dec. 28.',
       'https://www.espn.com/nfl/story/_/id/50876393/eagles-lb-jeremiah-trotter-carted-knee-injury-vs-texans'
FROM players p WHERE p.slug = 'jeremiah-trotter-jr' AND p.league = 'NFL'
  AND NOT EXISTS (SELECT 1 FROM injuries i WHERE i.player_id = p.id AND i.injury_type = 'ACL' AND i.injury_date = '2026-12-24');

-- Update: jeremiah-trotter-jr diagnosis 2026-12-28
INSERT INTO progress_updates (injury_id, update_date, stage, status_label, notes, source)
SELECT i.id, '2026-12-28', 'diagnosis', 'Torn ACL confirmed', 'Mike Garafolo of NFL Network reported, citing sources, that Trotter suffered a torn ACL in Thursday''s loss to the Texans, calling it a tough end to a breakout season.', 'https://x.com/MikeGarafolo/status/2137583356921446626'
FROM injuries i JOIN players p ON p.id = i.player_id
WHERE p.slug = 'jeremiah-trotter-jr' AND p.league = 'NFL' AND i.injury_type = 'ACL' AND i.injury_date = '2026-12-24'
  AND NOT EXISTS (SELECT 1 FROM progress_updates x WHERE x.injury_id = i.id AND x.stage = 'diagnosis' AND x.update_date = '2026-12-28');
