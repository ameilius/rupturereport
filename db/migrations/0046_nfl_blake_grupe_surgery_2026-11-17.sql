-- 0046: NFL: Blake Grupe (LAR K) knee surgery on Tuesday, Nov. 17, 2026, 30 days after his Oct. 18 ACL tear. Added 2026-12-29.
--   Sedalia Democrat (Jack Denebeim, Nov. 21, 2026): his father, Brad Grupe, said the surgery, performed by Dr. Neal ElAttrache on Tuesday, went well.
--   The article dates the surgery "Tuesday, Nov. 17" and ties it to the torn ACL. No conflicting report found.
-- League-qualified lookups; every statement is guarded, so re-running is a no-op.
SET NAMES utf8mb4;

-- Update: blake-grupe surgery 2026-11-17
INSERT INTO progress_updates (injury_id, update_date, stage, status_label, notes, source)
SELECT i.id, '2026-11-17', 'surgery', 'Knee surgery after ACL tear', 'Dr. Neal ElAttrache performed the surgery on Tuesday, Nov. 17, 2026. His father, Brad Grupe, told the Sedalia Democrat that it went well and that Grupe plans to rehab under the direction of the Rams.', 'https://sedaliademocrat.com/2026/11/21/local-students-send-get-well-cards-to-sedalias-blake-grupe-after-knee-injury/'
FROM injuries i JOIN players p ON p.id = i.player_id
WHERE p.slug = 'blake-grupe' AND p.league = 'NFL' AND i.injury_type = 'ACL' AND i.injury_date = '2026-10-18'
  AND NOT EXISTS (SELECT 1 FROM progress_updates x WHERE x.injury_id = i.id AND x.stage = 'surgery' AND x.update_date = '2026-11-17');
