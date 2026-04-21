-- ============================================================
-- MIGRATION: Merge `personnel` table into `person`
-- Run this ONCE against an existing database.
-- If starting fresh (docker compose down -v), this is NOT needed
-- because Hibernate will create the unified `person` table via ddl-auto.
-- ============================================================

-- Step 1: Add new columns to `person` (from former `personnel` table)
ALTER TABLE person
    ADD COLUMN IF NOT EXISTS department     VARCHAR(120),
    ADD COLUMN IF NOT EXISTS position       VARCHAR(120),
    ADD COLUMN IF NOT EXISTS employmenttype VARCHAR(50),
    ADD COLUMN IF NOT EXISTS salary         BIGINT,
    ADD COLUMN IF NOT EXISTS officelocation VARCHAR(200);

-- Step 2: Copy data from `personnel` into `person`
-- (matches on email as the natural key)
UPDATE person p
SET
    department     = pe.department,
    position       = pe.position,
    employmenttype = pe.employmenttype,
    salary         = pe.salary,
    officelocation = pe.officelocation,
    employmentstatus = COALESCE(p.employmentstatus, pe.status)
FROM personnel pe
WHERE p.email = pe.email;

-- Step 3: Insert any `personnel` rows that have no matching `person` row
INSERT INTO person (firstname, lastname, email, phonenumber, hiredate, employmentstatus,
                    department, position, employmenttype, salary, officelocation)
SELECT
    pe.firstname,
    pe.lastname,
    pe.email,
    pe.phone,
    pe.hiredate,
    pe.status,
    pe.department,
    pe.position,
    pe.employmenttype,
    pe.salary,
    pe.officelocation
FROM personnel pe
WHERE NOT EXISTS (
    SELECT 1 FROM person p WHERE p.email = pe.email
);

-- Step 4: Update child tables that used UUID personnelid → use person.personid
-- (Only needed if contract/payroll/working_schedule/staff_request tables existed
--  with UUID FK columns — Hibernate will recreate them with bigint FKs on fresh start)

-- Step 5: Drop the old personnel table
DROP TABLE IF EXISTS personnel;

-- Done.
