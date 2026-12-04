-- 0029: NFL: Deshaun Watson (CLE QB) prior ACL history on the Nov 29 2026 left ACL row.
--   The 2026 tear is his third torn ACL: left ACL at Clemson in 2014, right ACL with Houston in 2017.
--   Also notes (as background only) the Oct 2024 right Achilles tear and Jan 2025 re-rupture of that tendon.
--   Appends two sentences to injuries.severity_notes so /stats Repeat tears can match the
--   "third torn ACL" sentence. Does not insert any injuries or progress_updates rows.
--   Re-running is a no-op once the third-ACL sentence is already present.
SET NAMES utf8mb4;

UPDATE injuries i
JOIN players p ON p.id = i.player_id
SET i.severity_notes = CONCAT(
  TRIM(i.severity_notes),
  CASE WHEN RIGHT(TRIM(i.severity_notes), 1) IN ('.', '!', '?') THEN ' ' ELSE '. ' END,
  'This is his third torn ACL, after his left ACL at Clemson in 2014 and his right ACL with Houston in 2017. He also tore his right Achilles in October 2024 and re-ruptured that tendon in January 2025.'
)
WHERE p.slug = 'deshaun-watson' AND p.league = 'NFL'
  AND i.injury_type = 'ACL' AND i.injury_date = '2026-11-29' AND i.body_side = 'left'
  AND i.severity_notes IS NOT NULL
  AND i.severity_notes NOT LIKE '%This is his third torn ACL, after his left ACL at Clemson in 2014%';
