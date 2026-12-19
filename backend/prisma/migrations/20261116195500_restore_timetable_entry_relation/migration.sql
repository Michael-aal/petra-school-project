-- Restore the timetable relation omitted by the intentionally skipped
-- historical 20260911070535_add_admin_user_relation migration.
--
-- Existing entries are assigned to a dedicated recovery timetable per school.
-- This avoids attaching legacy entries to an unrelated timetable that may
-- already represent a specific academic schedule.

ALTER TABLE "TimetableEntry"
  ADD COLUMN IF NOT EXISTS "timetableId" TEXT;

INSERT INTO "Timetable" (
  "id",
  "schoolId",
  "name",
  "description",
  "createdAt",
  "updatedAt"
)
SELECT
  'legacy-' || md5('timetable-entry-recovery:' || schools."schoolId"::text),
  schools."schoolId",
  'Recovered Timetable Entries',
  'Automatically created to retain timetable entries created before timetable grouping was introduced.',
  CURRENT_TIMESTAMP,
  CURRENT_TIMESTAMP
FROM (
  SELECT DISTINCT "schoolId"
  FROM "TimetableEntry"
  WHERE "timetableId" IS NULL
) AS schools
WHERE NOT EXISTS (
  SELECT 1
  FROM "Timetable" AS existing
  WHERE existing."schoolId" = schools."schoolId"
    AND existing."name" = 'Recovered Timetable Entries'
);

UPDATE "TimetableEntry" AS entry
SET "timetableId" = (
  SELECT timetable."id"
  FROM "Timetable" AS timetable
  WHERE timetable."schoolId" = entry."schoolId"
    AND timetable."name" = 'Recovered Timetable Entries'
  ORDER BY timetable."createdAt" ASC, timetable."id" ASC
  LIMIT 1
)
WHERE entry."timetableId" IS NULL;

DO $$
BEGIN
  IF EXISTS (
    SELECT 1
    FROM "TimetableEntry"
    WHERE "timetableId" IS NULL
  ) THEN
    RAISE EXCEPTION 'Cannot enforce TimetableEntry.timetableId: one or more entries could not be assigned to a recovery timetable.';
  END IF;
END $$;

ALTER TABLE "TimetableEntry"
  ALTER COLUMN "timetableId" SET NOT NULL;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1
    FROM pg_constraint
    WHERE conname = 'TimetableEntry_timetableId_fkey'
      AND conrelid = '"TimetableEntry"'::regclass
  ) THEN
    ALTER TABLE "TimetableEntry"
      ADD CONSTRAINT "TimetableEntry_timetableId_fkey"
      FOREIGN KEY ("timetableId")
      REFERENCES "Timetable"("id")
      ON DELETE CASCADE
      ON UPDATE CASCADE;
  END IF;
END $$;
