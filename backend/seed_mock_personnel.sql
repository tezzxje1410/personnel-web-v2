-- ============================================================
-- MOCK DATA: Populate person table with realistic HR data
-- Updates the 30 legacy rows + inserts 20 new full records
-- ============================================================

-- ─── Step 1: Update existing 30 legacy rows with full HR info ───────────────

UPDATE person SET
  department = 'Computer Science', position = 'Professor',
  employmenttype = 'Full-Time', salary = 95000, officelocation = 'Block A, Room 101'
WHERE personid = 1;

UPDATE person SET
  department = 'Mathematics', position = 'Associate Professor',
  employmenttype = 'Full-Time', salary = 87000, officelocation = 'Block B, Room 205'
WHERE personid = 2;

UPDATE person SET
  department = 'Physics', position = 'Professor',
  employmenttype = 'Full-Time', salary = 92000, officelocation = 'Block C, Room 310'
WHERE personid = 3;

UPDATE person SET
  department = 'Chemistry', position = 'Associate Professor',
  employmenttype = 'Full-Time', salary = 84000, officelocation = 'Block D, Room 112'
WHERE personid = 4;

UPDATE person SET
  department = 'Computer Science', position = 'Assistant Professor',
  employmenttype = 'Full-Time', salary = 76000, officelocation = 'Block A, Room 215'
WHERE personid = 5;

UPDATE person SET
  department = 'English', position = 'Lecturer',
  employmenttype = 'Full-Time', salary = 65000, officelocation = 'Block E, Room 301'
WHERE personid = 6;

UPDATE person SET
  department = 'Mathematics', position = 'Professor',
  employmenttype = 'Full-Time', salary = 98000, officelocation = 'Block B, Room 110'
WHERE personid = 7;

UPDATE person SET
  department = 'Psychology', position = 'Associate Professor',
  employmenttype = 'Full-Time', salary = 81000, officelocation = 'Block F, Room 208'
WHERE personid = 8;

UPDATE person SET
  department = 'Computer Science', position = 'Lecturer',
  employmenttype = 'Full-Time', salary = 68000, officelocation = 'Block A, Room 320'
WHERE personid = 9;

UPDATE person SET
  department = 'Engineering', position = 'Professor',
  employmenttype = 'Full-Time', salary = 105000, officelocation = 'Block G, Room 401'
WHERE personid = 10;

UPDATE person SET
  department = 'Computer Science', position = 'Associate Professor',
  employmenttype = 'Full-Time', salary = 88000, officelocation = 'Block A, Room 118'
WHERE personid = 11;

UPDATE person SET
  department = 'Mathematics', position = 'Lecturer',
  employmenttype = 'Part-Time', salary = 52000, officelocation = 'Block B, Room 330'
WHERE personid = 12;

UPDATE person SET
  department = 'Biology', position = 'Assistant Professor',
  employmenttype = 'Full-Time', salary = 73000, officelocation = 'Block H, Room 225'
WHERE personid = 13;

UPDATE person SET
  department = 'Biology', position = 'Associate Professor',
  employmenttype = 'Full-Time', salary = 83000, officelocation = 'Block H, Room 310'
WHERE personid = 14;

UPDATE person SET
  department = 'Physics', position = 'Associate Professor',
  employmenttype = 'Full-Time', salary = 89000, officelocation = 'Block C, Room 220'
WHERE personid = 15;

UPDATE person SET
  department = 'English', position = 'Associate Professor',
  employmenttype = 'Full-Time', salary = 79000, officelocation = 'Block E, Room 115'
WHERE personid = 16;

UPDATE person SET
  department = 'History', position = 'Professor',
  employmenttype = 'Full-Time', salary = 91000, officelocation = 'Block I, Room 202'
WHERE personid = 17;

UPDATE person SET
  department = 'Chemistry', position = 'Professor',
  employmenttype = 'Full-Time', salary = 97000, officelocation = 'Block D, Room 305'
WHERE personid = 18;

UPDATE person SET
  department = 'Computer Science', position = 'Lecturer',
  employmenttype = 'Full-Time', salary = 71000, officelocation = 'Block A, Room 408'
WHERE personid = 19;

UPDATE person SET
  department = 'Psychology', position = 'Lecturer',
  employmenttype = 'Part-Time', salary = 55000, officelocation = 'Block F, Room 101'
WHERE personid = 20;

INSERT INTO teaching_assignment (lecturerid, courseid, teachingrole, semester, academicyear) VALUES (20, 20, 'Teaching Assistant', 'Fall', 2025);

-- ─── RESEARCH PROJECTS ─────────────────────────────────────────────────────────────
INSERT INTO research_project (title, description, startdate, enddate, fundingamount, fundingsource, status) VALUES 
('AI in Personnel Management', 'Using machine learning for automated CV screening.', '2025-01-10', '2026-12-30', 250000, 'National Science Foundation', 'ONGOING'),
('Data Privacy in Universities', 'Studying student data protection in modern LMS systems.', '2024-05-15', '2025-05-15', 120000, 'Department of Education', 'ONGOING')
ON CONFLICT DO NOTHING;

INSERT INTO research_project_member (projectid, lecturerid, memberrole) VALUES 
(1, 11, 'LEAD'),
(1, 13, 'CO_INVESTIGATOR'),
(2, 11, 'MEMBER'),
(2, 14, 'LEAD')
ON CONFLICT DO NOTHING;

UPDATE person SET
  department = 'Computer Science', position = 'Teaching Assistant',
  employmenttype = 'Part-Time', salary = 38000, officelocation = 'Block A, Room 502'
WHERE personid = 21;

UPDATE person SET
  department = 'Mathematics', position = 'Associate Professor',
  employmenttype = 'Full-Time', salary = 85000, officelocation = 'Block B, Room 215'
WHERE personid = 22;

UPDATE person SET
  department = 'Computer Science', position = 'Assistant Professor',
  employmenttype = 'Full-Time', salary = 77000, officelocation = 'Block A, Room 312'
WHERE personid = 23;

UPDATE person SET
  department = 'Engineering', position = 'Associate Professor',
  employmenttype = 'Full-Time', salary = 93000, officelocation = 'Block G, Room 220'
WHERE personid = 24;

UPDATE person SET
  department = 'Physics', position = 'Lecturer',
  employmenttype = 'Full-Time', salary = 64000, officelocation = 'Block C, Room 408'
WHERE personid = 25;

UPDATE person SET
  department = 'Administration', position = 'Administrator',
  employmenttype = 'Full-Time', salary = 58000, officelocation = 'Admin Block, Room 102'
WHERE personid = 26;

UPDATE person SET
  department = 'Administration', position = 'Staff',
  employmenttype = 'Full-Time', salary = 42000, officelocation = 'Admin Block, Room 201'
WHERE personid = 27;

UPDATE person SET
  department = 'Administration', position = 'Administrator',
  employmenttype = 'Full-Time', salary = 54000, officelocation = 'Admin Block, Room 305'
WHERE personid = 28;

UPDATE person SET
  department = 'Engineering', position = 'Assistant Professor',
  employmenttype = 'Full-Time', salary = 78000, officelocation = 'Block G, Room 115'
WHERE personid = 29;

UPDATE person SET
  department = 'Administration', position = 'Staff',
  employmenttype = 'Part-Time', salary = 35000, officelocation = 'Admin Block, Room 410'
WHERE personid = 30;

-- ─── Step 2: Delete the test row created earlier via API ────────────────────
DELETE FROM person WHERE email = 'test.user99@university.edu';

-- ─── Step 3: Insert 20 brand-new fully-populated personnel ───────────────────

INSERT INTO person (firstname, lastname, email, phonenumber, hiredate, employmentstatus,
                    department, position, employmenttype, salary, officelocation)
VALUES
  ('Alice',    'Thompson',  'alice.thompson@university.edu',    '(312) 555-2001', '2022-03-15', 'Active',    'Computer Science',        'Assistant Professor',   'Full-Time', 72000, 'Block A, Room 410'),
  ('Carlos',   'Mendez',    'carlos.mendez@university.edu',     '(312) 555-2002', '2019-08-01', 'Active',    'Business Administration',  'Associate Professor',   'Full-Time', 85000, 'Block J, Room 101'),
  ('Priya',    'Sharma',    'priya.sharma@university.edu',      '(312) 555-2003', '2021-01-10', 'Active',    'Computer Science',        'Lecturer',              'Full-Time', 67000, 'Block A, Room 505'),
  ('James',    'Okafor',    'james.okafor@university.edu',      '(312) 555-2004', '2020-06-20', 'Active',    'Engineering',             'Professor',             'Full-Time', 110000,'Block G, Room 310'),
  ('Sofia',    'Reyes',     'sofia.reyes@university.edu',       '(312) 555-2005', '2023-02-01', 'Active',    'Arts & Humanities',       'Lecturer',              'Part-Time', 48000, 'Block K, Room 202'),
  ('Liam',     'O''Brien',  'liam.obrien@university.edu',       '(312) 555-2006', '2018-09-01', 'Active',    'Mathematics',             'Professor',             'Full-Time', 96000, 'Block B, Room 401'),
  ('Mei',      'Zhang',     'mei.zhang@university.edu',         '(312) 555-2007', '2022-11-15', 'Active',    'Chemistry',               'Assistant Professor',   'Full-Time', 74000, 'Block D, Room 210'),
  ('Omar',     'Hassan',    'omar.hassan@university.edu',       '(312) 555-2008', '2017-04-10', 'On Leave',  'Physics',                 'Associate Professor',   'Full-Time', 86000, 'Block C, Room 105'),
  ('Isabella', 'Ferrari',   'isabella.ferrari@university.edu',  '(312) 555-2009', '2024-01-08', 'Active',    'Psychology',              'Teaching Assistant',    'Part-Time', 32000, 'Block F, Room 310'),
  ('Ethan',    'Kim',       'ethan.kim@university.edu',         '(312) 555-2010', '2016-07-01', 'Active',    'Computer Science',        'Department Chair',      'Full-Time', 115000,'Block A, Room 201'),
  ('Amara',    'Diallo',    'amara.diallo@university.edu',      '(312) 555-2011', '2023-09-01', 'Active',    'Biology',                 'Lecturer',              'Full-Time', 63000, 'Block H, Room 410'),
  ('Noah',     'Patel',     'noah.patel@university.edu',        '(312) 555-2012', '2020-03-15', 'Active',    'Engineering',             'Associate Professor',   'Full-Time', 91000, 'Block G, Room 405'),
  ('Fatima',   'Al-Rashid', 'fatima.alrashid@university.edu',  '(312) 555-2013', '2019-11-01', 'Active',    'Arts & Humanities',       'Associate Professor',   'Full-Time', 80000, 'Block K, Room 315'),
  ('Lucas',    'Andersen',  'lucas.andersen@university.edu',    '(312) 555-2014', '2021-08-20', 'Active',    'History',                 'Assistant Professor',   'Full-Time', 71000, 'Block I, Room 108'),
  ('Yuna',     'Park',      'yuna.park@university.edu',         '(312) 555-2015', '2015-05-01', 'Active',    'Mathematics',             'Professor',             'Full-Time', 99000, 'Block B, Room 305'),
  ('Marcus',   'Williams',  'marcus.williams@university.edu',   '(312) 555-2016', '2022-07-15', 'Inactive',  'Administration',          'Administrator',         'Full-Time', 56000, 'Admin Block, Room 115'),
  ('Chloe',    'Dupont',    'chloe.dupont@university.edu',      '(312) 555-2017', '2023-04-01', 'Active',    'English',                 'Lecturer',              'Part-Time', 46000, 'Block E, Room 410'),
  ('Raj',      'Krishnan',  'raj.krishnan@university.edu',      '(312) 555-2018', '2018-02-01', 'Active',    'Computer Science',        'Research Fellow',       'Full-Time', 82000, 'Block A, Room 115'),
  ('Elena',    'Petrov',    'elena.petrov@university.edu',      '(312) 555-2019', '2020-10-15', 'On Leave',  'Chemistry',               'Associate Professor',   'Full-Time', 84000, 'Block D, Room 420'),
  ('Tom',      'Bradley',   'tom.bradley@university.edu',       '(312) 555-2020', '2024-03-01', 'Active',    'Business Administration',  'Teaching Assistant',    'Contract',  36000, 'Block J, Room 210');
