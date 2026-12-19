-- Restore only the timetable schema omitted when the incompatible
-- historical 20260911070535_add_admin_user_relation migration is skipped.
-- Keep this migration safe for both fresh and existing databases.

CREATE TABLE IF NOT EXISTS "Timetable" (
  "id" TEXT NOT NULL,
  "schoolId" INTEGER NOT NULL,
  "name" TEXT NOT NULL,
  "description" TEXT,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "Timetable_pkey" PRIMARY KEY ("id")
);

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1
    FROM pg_constraint
    WHERE conname = 'Timetable_schoolId_fkey'
      AND conrelid = '"Timetable"'::regclass
  ) THEN
    ALTER TABLE "Timetable"
      ADD CONSTRAINT "Timetable_schoolId_fkey"
      FOREIGN KEY ("schoolId")
      REFERENCES "School"("id")
      ON DELETE CASCADE
      ON UPDATE CASCADE;
  END IF;
END $$;

ALTER TABLE "TimetableEntry"
  ADD COLUMN IF NOT EXISTS "timetableId" TEXT;

-- Match the authoritative Prisma relation's cascading school ownership.
DO $$
BEGIN
  IF EXISTS (
    SELECT 1
    FROM pg_constraint
    WHERE conname = 'TimetableEntry_schoolId_fkey'
      AND conrelid = '"TimetableEntry"'::regclass
      AND confdeltype <> 'c'
  ) THEN
    ALTER TABLE "TimetableEntry"
      DROP CONSTRAINT "TimetableEntry_schoolId_fkey";
  END IF;

  IF NOT EXISTS (
    SELECT 1
    FROM pg_constraint
    WHERE conname = 'TimetableEntry_schoolId_fkey'
      AND conrelid = '"TimetableEntry"'::regclass
  ) THEN
    ALTER TABLE "TimetableEntry"
      ADD CONSTRAINT "TimetableEntry_schoolId_fkey"
      FOREIGN KEY ("schoolId")
      REFERENCES "School"("id")
      ON DELETE CASCADE
      ON UPDATE CASCADE;
  END IF;
END $$;

-- Preserve valid same-school timetable assignments. Missing, dangling, and
-- cross-school assignments are moved to a recovery timetable for that school.
INSERT INTO "Timetable" (
  "id",
  "schoolId",
  "name",
  "description",
  "createdAt",
  "updatedAt"
)
SELECT
  'legacy-' || md5('timetable-entry-recovery:' || entries."schoolId"::text),
  entries."schoolId",
  'Recovered Timetable Entries',
  'Automatically created to retain timetable entries created before timetable grouping was introduced.',
  CURRENT_TIMESTAMP,
  CURRENT_TIMESTAMP
FROM (
  SELECT DISTINCT entry."schoolId"
  FROM "TimetableEntry" AS entry
  LEFT JOIN "Timetable" AS assigned
    ON assigned."id" = entry."timetableId"
   AND assigned."schoolId" = entry."schoolId"
  WHERE assigned."id" IS NULL
) AS entries
WHERE NOT EXISTS (
  SELECT 1
  FROM "Timetable" AS existing
  WHERE existing."schoolId" = entries."schoolId"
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
WHERE NOT EXISTS (
  SELECT 1
  FROM "Timetable" AS assigned
  WHERE assigned."id" = entry."timetableId"
    AND assigned."schoolId" = entry."schoolId"
);

DO $$
BEGIN
  IF EXISTS (
    SELECT 1
    FROM "TimetableEntry" AS entry
    LEFT JOIN "Timetable" AS assigned
      ON assigned."id" = entry."timetableId"
     AND assigned."schoolId" = entry."schoolId"
    WHERE assigned."id" IS NULL
  ) THEN
    RAISE EXCEPTION 'Cannot enforce TimetableEntry.timetableId: one or more entries could not be assigned to a timetable belonging to the same school.';
  END IF;
END $$;

ALTER TABLE "TimetableEntry"
  ALTER COLUMN "timetableId" SET NOT NULL;

CREATE INDEX IF NOT EXISTS "TimetableEntry_schoolId_dayOfWeek_startTime_idx"
  ON "TimetableEntry"("schoolId", "dayOfWeek", "startTime");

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
