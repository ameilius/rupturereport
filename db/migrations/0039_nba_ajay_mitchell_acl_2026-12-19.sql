-- 0039: NBA: Ajay Mitchell (OKC G) torn left ACL & MCL, Dec 18, 2026 at CHA (announced 2026-12-19).
--   New tear: Ajay Mitchell tore the ACL and MCL in his left knee during the second quarter of the Thunder's 121-109 road loss to the Charlotte Hornets on Fri 2026-12-18 at Spectrum Center.
--   His left knee buckled on a drive and he was carried off the court. The Thunder announced Saturday (2026-12-19) that he will miss the remainder of the 2026-27 season; surgery has not yet been scheduled.
--   Sources: Shams Charania (https://x.com/ShamsCharania/status/2134365373277606181); ESPN, Tim MacMahon (https://www.espn.com/nba/story/_/id/50829048/thunder-lose-ajay-mitchell-season-torn-acl-mcl).
--   Regular season game, away at CHA, Spectrum Center. NBA has no playing surface field displayed. Side: left. Mechanism blank (sources say knee buckled on a drive; contact/non-contact not explicitly stated).
--   Bio: NBA.com (1642349), ESPN (4900671), StatMuse and Wikipedia agree: Guard (G), 6-4 (76 in), 190 lb, DOB 2002-06-25.
-- League-qualified lookups; every statement is guarded, so re-running is a no-op.
SET NAMES utf8mb4;

-- Ajay Mitchell (NBA OKC)
INSERT INTO players (league, first_name, last_name, slug, position, team_id)
SELECT 'NBA', 'Ajay', 'Mitchell', 'ajay-mitchell', 'G', (SELECT id FROM teams WHERE league = 'NBA' AND abbreviation = 'OKC')
WHERE NOT EXISTS (SELECT 1 FROM players WHERE slug = 'ajay-mitchell');
UPDATE players SET dob = COALESCE(dob, '2002-06-25'), height_in = COALESCE(height_in, 76), weight_lb = COALESCE(weight_lb, 190), headshot_path = COALESCE(headshot_path, '/players/ajay-mitchell.png'), team_id = COALESCE((SELECT id FROM teams WHERE league = 'NBA' AND abbreviation = 'OKC'), team_id) WHERE slug = 'ajay-mitchell' AND league = 'NBA';

-- Tear: ajay-mitchell ACL 2026-12-18
INSERT INTO injuries (player_id, injury_type, injury_date, season, week, stadium_id, home_away, opponent_id, mechanism, body_side, phase, severity_notes, source)
SELECT p.id, 'ACL', '2026-12-18', COALESCE((SELECT CAST(v AS UNSIGNED) FROM settings WHERE k = 'current_season_nba'), 2026),
       NULL, (SELECT id FROM stadiums WHERE league = 'NBA' AND slug = 'spectrum-center'), 'away', (SELECT id FROM teams WHERE league = 'NBA' AND abbreviation = 'CHA'), NULL, 'left', 'regular',
       'Tore the ACL and MCL in his left knee in the second quarter of the Thunder''s 121-109 loss at the Hornets on Dec. 18, 2026; his knee buckled on a drive and he was carried off the court. Out for the remainder of the 2026-27 season; surgery has not yet been scheduled.',
       'https://www.espn.com/nba/story/_/id/50829048/thunder-lose-ajay-mitchell-season-torn-acl-mcl'
FROM players p WHERE p.slug = 'ajay-mitchell' AND p.league = 'NBA'
  AND NOT EXISTS (SELECT 1 FROM injuries i WHERE i.player_id = p.id AND i.injury_type = 'ACL' AND i.injury_date = '2026-12-18');

-- Update: ajay-mitchell diagnosis 2026-12-19
INSERT INTO progress_updates (injury_id, update_date, stage, status_label, notes, source)
SELECT i.id, '2026-12-19', 'diagnosis', 'Torn ACL & MCL confirmed; out for season', 'Thunder announced Saturday that Mitchell tore the ACL and MCL in his left knee and will miss the rest of the 2026-27 season; surgery has not yet been scheduled (Shams Charania, ESPN).', 'https://x.com/ShamsCharania/status/2134365373277606181'
FROM injuries i JOIN players p ON p.id = i.player_id
WHERE p.slug = 'ajay-mitchell' AND p.league = 'NBA' AND i.injury_type = 'ACL' AND i.injury_date = '2026-12-18'
  AND NOT EXISTS (SELECT 1 FROM progress_updates x WHERE x.injury_id = i.id AND x.stage = 'diagnosis' AND x.update_date = '2026-12-19');
