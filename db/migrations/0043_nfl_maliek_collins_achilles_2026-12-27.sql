-- 0043: NFL: Maliek Collins (CLE DT) torn Achilles, Week 16 at BAL (2026-12-27). Added 2026-12-28.
--   New tear: Maliek Collins tore his Achilles on the second play of overtime of the Browns' 23-20 Week 16 road loss to the Ravens on Sun 2026-12-27
--   (M&T Bank Stadium) and did not return after being helped off the field (ESPN: https://www.espn.com/nfl/story/_/id/50901107/browns-lose-dt-maliek-collins-torn-achilles).
--   After the game, coach Todd Monken said it was "an Achilles issue" with more tests Monday (Heavy; CBS Sports/RotoWire, citing Mike Garafolo and Zac Jackson).
--   Diagnosis: Adam Schefter, Dec 28, 2026, per source: "Browns DT Maliek Collins tore his Achilles during Sunday's loss in Baltimore, per source.
--   Collins is expected to be back for the start of next season." (https://x.com/AdamSchefter/status/2137566601037729975).
--   Also reported by ESPN, NBC Sports/PFT, Mary Kay Cabot (cleveland.com) and Scott Petrak. Season-ending.
--   Game injury, regular season, away. Side blank: no source names left or right (he left the locker room with his right foot in a boot, per Zac Jackson via CBS Sports,
--   but a boot alone is not treated as confirmation of the side). Mechanism blank: not reported. Surgery: Cabot says he will have surgery; no date reported, so no surgery update.
--   Surface: in-game tear, from the stadium record (M&T Bank Stadium = natural grass).
--   Bio: official Browns roster and ESPN athlete 3040471 agree (6-2, 310 lb, DT, No. 96, Nebraska); DOB 1995-04-08 from ESPN and the Browns roster structured data.
--   Prior history: quad injury in Dec 2025 ended his 2025 season (ESPN). No prior ACL or Achilles tear found.
-- League-qualified lookups; every statement is guarded, so re-running is a no-op.
SET NAMES utf8mb4;

-- Maliek Collins (NFL CLE)
INSERT INTO players (league, first_name, last_name, slug, position, team_id)
SELECT 'NFL', 'Maliek', 'Collins', 'maliek-collins', 'DT', (SELECT id FROM teams WHERE league = 'NFL' AND abbreviation = 'CLE')
WHERE NOT EXISTS (SELECT 1 FROM players WHERE slug = 'maliek-collins');
UPDATE players SET dob = COALESCE(dob, '1995-04-08'), height_in = COALESCE(height_in, 74), weight_lb = COALESCE(weight_lb, 310), headshot_path = COALESCE(headshot_path, '/players/maliek-collins.png'), team_id = COALESCE((SELECT id FROM teams WHERE league = 'NFL' AND abbreviation = 'CLE'), team_id) WHERE slug = 'maliek-collins' AND league = 'NFL';

-- Tear: maliek-collins Achilles 2026-12-27
INSERT INTO injuries (player_id, injury_type, injury_date, season, week, stadium_id, home_away, opponent_id, mechanism, body_side, phase, severity_notes, source)
SELECT p.id, 'Achilles', '2026-12-27', COALESCE((SELECT CAST(s.v AS UNSIGNED) FROM settings s WHERE s.k = 'current_season'), 2026),
       16, (SELECT id FROM stadiums WHERE league = 'NFL' AND slug = 'mt-bank-stadium'), 'away', (SELECT id FROM teams WHERE league = 'NFL' AND abbreviation = 'BAL'), NULL, NULL, 'regular',
       'Tore his Achilles on the second play of overtime of the Browns'' 23-20 Week 16 road loss to the Ravens at M&T Bank Stadium and was helped off the field. Adam Schefter reported the torn Achilles the next day. Out for the season; expected back for the start of next season.',
       'https://www.espn.com/nfl/story/_/id/50901107/browns-lose-dt-maliek-collins-torn-achilles'
FROM players p WHERE p.slug = 'maliek-collins' AND p.league = 'NFL'
  AND NOT EXISTS (SELECT 1 FROM injuries i WHERE i.player_id = p.id AND i.injury_type = 'Achilles' AND i.injury_date = '2026-12-27');

-- Update: maliek-collins diagnosis 2026-12-28
INSERT INTO progress_updates (injury_id, update_date, stage, status_label, notes, source)
SELECT i.id, '2026-12-28', 'diagnosis', 'Torn Achilles confirmed; out for season', 'Adam Schefter reported that Collins tore his Achilles during Sunday''s loss in Baltimore, per source, and is expected to be back for the start of next season.', 'https://x.com/AdamSchefter/status/2137566601037729975'
FROM injuries i JOIN players p ON p.id = i.player_id
WHERE p.slug = 'maliek-collins' AND p.league = 'NFL' AND i.injury_type = 'Achilles' AND i.injury_date = '2026-12-27'
  AND NOT EXISTS (SELECT 1 FROM progress_updates x WHERE x.injury_id = i.id AND x.stage = 'diagnosis' AND x.update_date = '2026-12-28');
