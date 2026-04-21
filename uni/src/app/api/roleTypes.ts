// ─── Teaching Assignments ─────────────────────────────────────────────────────
export interface TeachingAssignment {
  assignmentId: number;
  lecturerFirstName: string;
  lecturerLastName: string;
  courseCode: string;
  courseName: string;
  credits: number;
  teachingRole: string;
  semester: string;
  academicYear: number;
  lecturerFullName: string;
}

export interface DegreeQualification {
  qualificationId: number;
  personId: number;
  degreeTitle: string;
  institutionName: string;
  yearObtained: number;
}

export interface StaffShift {
  staffId: number;
  firstName: string;
  lastName: string;
  staffType: string;
  assignedShift: string;
  certification: string;
  employmentStatus: string;
}

export interface ScheduleChangeRequest {
  requestId: number;
  personId: number;
  assignmentId: number | null;
  courseName: string;
  currentSemester: string;
  requestedSemester: string;
  requestedTimeSlot: string;
  reason: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  approvedBy: number | null;
  reviewerNote: string | null;
  createdAt: string;
}

export interface DegreeUpdateRequest {
  requestId: number;
  personId: number;
  requestType: 'ADD_DEGREE' | 'UPDATE_RESEARCH';
  degreeTitle: string | null;
  institutionName: string | null;
  yearObtained: number | null;
  researchTitle: string | null;
  researchDescription: string | null;
  publicationUrl: string | null;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  approvedBy: number | null;
  reviewerNote: string | null;
  createdAt: string;
}
