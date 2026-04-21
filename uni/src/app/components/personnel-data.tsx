export interface Personnel {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  department: string | null;
  position: string | null;
  employmentType: 'Full-Time' | 'Part-Time' | 'Contract' | 'Adjunct' | null;
  salary: number | null;
  hireDate: string;
  status: 'Active' | 'On Leave' | 'Inactive';
  officeLocation: string | null;
}

export const departments = [
  'Computer Science',
  'Mathematics',
  'Physics',
  'Chemistry',
  'Biology',
  'English',
  'History',
  'Psychology',
  'Business Administration',
  'Engineering',
  'Arts & Humanities',
  'Administration'
];

export const positions = [
  'Professor',
  'Associate Professor',
  'Assistant Professor',
  'Lecturer',
  'Teaching Assistant',
  'Research Fellow',
  'Department Chair',
  'Dean',
  'Administrator',
  'Staff'
];

const firstNames = [
  'James', 'Mary', 'Robert', 'Patricia', 'Michael', 'Jennifer', 'William', 'Linda',
  'David', 'Elizabeth', 'Richard', 'Susan', 'Joseph', 'Jessica', 'Thomas', 'Sarah',
  'Charles', 'Karen', 'Daniel', 'Nancy', 'Matthew', 'Lisa', 'Anthony', 'Betty',
  'Mark', 'Margaret', 'Donald', 'Sandra', 'Steven', 'Ashley', 'Paul', 'Dorothy',
  'Andrew', 'Kimberly', 'Joshua', 'Emily', 'Kenneth', 'Donna', 'Kevin', 'Michelle',
  'Brian', 'Carol', 'George', 'Amanda', 'Timothy', 'Melissa', 'Ronald', 'Deborah',
  'Edward', 'Stephanie', 'Jason', 'Rebecca', 'Jeffrey', 'Sharon', 'Ryan', 'Laura',
  'Jacob', 'Cynthia', 'Gary', 'Kathleen', 'Nicholas', 'Amy', 'Eric', 'Angela',
  'Jonathan', 'Shirley', 'Stephen', 'Anna', 'Larry', 'Brenda', 'Justin', 'Pamela'
];

const lastNames = [
  'Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis',
  'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson',
  'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin', 'Lee', 'Perez', 'Thompson',
  'White', 'Harris', 'Sanchez', 'Clark', 'Ramirez', 'Lewis', 'Robinson', 'Walker',
  'Young', 'Allen', 'King', 'Wright', 'Scott', 'Torres', 'Nguyen', 'Hill', 'Flores',
  'Green', 'Adams', 'Nelson', 'Baker', 'Hall', 'Rivera', 'Campbell', 'Mitchell',
  'Carter', 'Roberts', 'Phillips', 'Evans', 'Turner', 'Parker', 'Collins', 'Edwards',
  'Stewart', 'Morris', 'Murphy', 'Cook', 'Rogers', 'Morgan', 'Peterson', 'Cooper',
  'Reed', 'Bailey', 'Bell', 'Gomez', 'Kelly', 'Howard', 'Ward', 'Cox', 'Diaz', 'Richardson'
];

export function generateMockPersonnel(): Personnel[] {
  const personnel: Personnel[] = [];

  for (let i = 0; i < 120; i++) {
    const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
    const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
    const department = departments[Math.floor(Math.random() * departments.length)];
    const position = positions[Math.floor(Math.random() * positions.length)];
    const employmentTypes: Personnel['employmentType'][] = ['Full-Time', 'Full-Time', 'Full-Time', 'Part-Time', 'Contract', 'Adjunct'];
    const statuses: Personnel['status'][] = ['Active', 'Active', 'Active', 'Active', 'On Leave', 'Inactive'];

    personnel.push({
      id: 1000 + i,
      firstName,
      lastName,
      email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}${i}@university.edu`,
      phone: `(${Math.floor(Math.random() * 900 + 100)}) ${Math.floor(Math.random() * 900 + 100)}-${Math.floor(Math.random() * 9000 + 1000)}`,
      department,
      position,
      employmentType: employmentTypes[Math.floor(Math.random() * employmentTypes.length)],
      salary: Math.floor(Math.random() * 120000 + 40000),
      hireDate: new Date(2005 + Math.floor(Math.random() * 21), Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1).toISOString().split('T')[0],
      status: statuses[Math.floor(Math.random() * statuses.length)],
      officeLocation: `Building ${String.fromCharCode(65 + Math.floor(Math.random() * 10))}, Room ${Math.floor(Math.random() * 400 + 100)}`
    });
  }

  return personnel.sort((a, b) => a.lastName.localeCompare(b.lastName));
}

export function getInitialPersonnel(): Personnel[] {
  // Clear old cached data so fresh 120-person data is always generated
  localStorage.removeItem('university-personnel');
  const initial = generateMockPersonnel();
  localStorage.setItem('university-personnel', JSON.stringify(initial));
  return initial;
}

export function savePersonnel(personnel: Personnel[]): void {
  localStorage.setItem('university-personnel', JSON.stringify(personnel));
}
