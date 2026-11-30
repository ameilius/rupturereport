-- 0026: NFL: Malik Washington (MIA WR) date of birth.
--   DOB 2000-10-20 from the official Dolphins roster (owner chose it over ESPN's 2001-01-04).
--   Only sets the value when it is NULL or different, so re-running is a no-op.
SET NAMES utf8mb4;

UPDATE players SET dob = '2000-10-20'
WHERE slug = 'malik-washington' AND league = 'NFL' AND (dob IS NULL OR dob <> '2000-10-20');
