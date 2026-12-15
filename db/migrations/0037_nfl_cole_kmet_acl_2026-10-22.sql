-- 0037: NFL: Cole Kmet (CHI TE) torn right ACL (media-reported), Week 7 vs NE (2026-10-22). Added 2026-12-14.
--   Injury: right knee, 4th quarter (5:46 left) of the Bears' 30-24 Thursday night home win over the Patriots at Soldier Field on 2026-10-22, after an 8-yard catch,
--   brought down by Christian Gonzalez and Robert Spillane; could not bear weight; carted off (ESPN, Courtney Cronin, Oct 22/23).
--   Oct 23: after testing, Ben Johnson said he would miss the rest of the season; placed on injured reserve (ESPN: https://www.espn.com/nfl/story/_/id/50259989/bears-te-cole-kmet-season-knee-injury-vs-pats).
--   Ligament: the Bears never publicly named it ("serious knee injury"). ACL per media reports: CBS Sports, Dec 14, 2026 ("Cole Kmet is out for the year with his torn ACL from October",
--   https://www.cbssports.com/nfl/news/bears-suffer-two-major-injuries-devin-bush-jr-stephen-carlson-acl-tears-impact/); Pro Football Rumors and NBC Sports/PFT (Dec 14); Rapoport's Dec 14 post lists "Cole Kmet (ACL)".
--   No credible source found saying it was a different ligament. Dr. Chao video analysis (Yahoo/Heavy) deliberately not used.
--   Surgery: Kmet said on the Hoge & Jahns podcast he had surgery in Los Angeles with Dr. Neal ElAttrache and has begun rehab (A to Z Sports, Dec 10, 2026). No date reported, so the update carries the
--   standard "The surgery date was not reported." marker and is left out of tear-to-surgery stats. Stage: Surgery (no specific rehab milestone reported).
--   Mechanism blank: he was tackled, but USA Today notes the knee may have buckled before the hits. Surface from the stadium record (Soldier Field = natural grass).
--   Bio: official Bears roster, ESPN athlete 4258595, FOX Sports and The Athletic agree (6-6, 257 lb, DOB 1999-03-10).
-- League-qualified lookups; every statement is guarded, so re-running is a no-op.
SET NAMES utf8mb4;

-- Cole Kmet (NFL CHI)
INSERT INTO players (league, first_name, last_name, slug, position, team_id)
SELECT 'NFL', 'Cole', 'Kmet', 'cole-kmet', 'TE', (SELECT id FROM teams WHERE league = 'NFL' AND abbreviation = 'CHI')
WHERE NOT EXISTS (SELECT 1 FROM players WHERE slug = 'cole-kmet');
UPDATE players SET dob = COALESCE(dob, '1999-03-10'), height_in = COALESCE(height_in, 78), weight_lb = COALESCE(weight_lb, 257), headshot_path = COALESCE(headshot_path, '/players/cole-kmet.png'), team_id = COALESCE((SELECT id FROM teams WHERE league = 'NFL' AND abbreviation = 'CHI'), team_id) WHERE slug = 'cole-kmet' AND league = 'NFL';

-- Tear: cole-kmet ACL 2026-10-22
INSERT INTO injuries (player_id, injury_type, injury_date, season, week, stadium_id, home_away, opponent_id, mechanism, body_side, phase, severity_notes, source)
SELECT p.id, 'ACL', '2026-10-22', COALESCE((SELECT CAST(s.v AS UNSIGNED) FROM settings s WHERE s.k = 'current_season'), 2026),
       7, (SELECT id FROM stadiums WHERE league = 'NFL' AND slug = 'soldier-field'), 'home', (SELECT id FROM teams WHERE league = 'NFL' AND abbreviation = 'NE'), NULL, 'right', 'regular',
       'Hurt his right knee late in the fourth quarter of the Bears'' Week 7 home win over the Patriots after an 8-yard catch; carted off and placed on injured reserve the next day, out for the season. The Bears called it a serious knee injury and never named the ligament; CBS Sports and other outlets report it as a torn ACL.',
       'https://www.cbssports.com/nfl/news/bears-suffer-two-major-injuries-devin-bush-jr-stephen-carlson-acl-tears-impact/'
FROM players p WHERE p.slug = 'cole-kmet' AND p.league = 'NFL'
  AND NOT EXISTS (SELECT 1 FROM injuries i WHERE i.player_id = p.id AND i.injury_type = 'ACL' AND i.injury_date = '2026-10-22');

-- Update: cole-kmet diagnosis 2026-10-23
INSERT INTO progress_updates (injury_id, update_date, stage, status_label, notes, source)
SELECT i.id, '2026-10-23', 'diagnosis', 'Season-ending knee injury; placed on IR', 'After testing, coach Ben Johnson said Kmet will miss the rest of the season with a serious right knee injury; the Bears placed him on injured reserve. The team did not name the ligament.', 'https://www.espn.com/nfl/story/_/id/50259989/bears-te-cole-kmet-season-knee-injury-vs-pats'
FROM injuries i JOIN players p ON p.id = i.player_id
WHERE p.slug = 'cole-kmet' AND p.league = 'NFL' AND i.injury_type = 'ACL' AND i.injury_date = '2026-10-22'
  AND NOT EXISTS (SELECT 1 FROM progress_updates x WHERE x.injury_id = i.id AND x.stage = 'diagnosis' AND x.update_date = '2026-10-23');

-- Update: cole-kmet surgery 2026-12-10 (reported; date not given)
INSERT INTO progress_updates (injury_id, update_date, stage, status_label, notes, source)
SELECT i.id, '2026-12-10', 'surgery', 'Surgery done; rehab under way', 'Kmet said on the Hoge & Jahns podcast that he had surgery in Los Angeles with Dr. Neal ElAttrache a few days after arriving there and has started rehab. The surgery date was not reported.', 'https://atozsports.com/nfl/chicago-bears-news/bears-cole-kmet-knee-injury-recovery-process-fan-support/'
FROM injuries i JOIN players p ON p.id = i.player_id
WHERE p.slug = 'cole-kmet' AND p.league = 'NFL' AND i.injury_type = 'ACL' AND i.injury_date = '2026-10-22'
  AND NOT EXISTS (SELECT 1 FROM progress_updates x WHERE x.injury_id = i.id AND x.stage = 'surgery' AND x.update_date = '2026-12-10');
