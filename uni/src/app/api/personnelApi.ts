import { Personnel } from "../components/personnel-data";
import type { SalaryReport } from "./roleTypes";

const API_BASE_URL =
	(import.meta as any).env?.VITE_API_URL ?? "http://localhost:8080";

function toCreatePayload(person: Personnel) {
	// Backend generates `id`, so we intentionally omit it here.
	return {
		firstName: person.firstName,
		lastName: person.lastName,
		email: person.email,
		phone: person.phone,
		department: person.department,
		position: person.position,
		employmentType: person.employmentType,
		salary: person.salary,
		hireDate: person.hireDate,
		status: person.status,
		officeLocation: person.officeLocation,
	};
}

async function handleJsonResponse(res: Response) {
	if (!res.ok) {
		let message = `Request failed: ${res.status}`;
		try {
			const text = await res.text();
			if (text) message = `${message} - ${text}`;
		} catch {
			// ignore
		}
		throw new Error(message);
	}
	return res.json();
}

export async function getPersonnel(): Promise<Personnel[]> {
	const res = await fetch(`${API_BASE_URL}/api/personnel`);
	return handleJsonResponse(res);
}

export async function getPersonnelById(id: number): Promise<Personnel> {
	const res = await fetch(`${API_BASE_URL}/api/personnel/${id}`);
	return handleJsonResponse(res);
}

export async function createPersonnel(person: Personnel): Promise<Personnel> {
	const res = await fetch(`${API_BASE_URL}/api/personnel`, {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(toCreatePayload(person)),
	});
	return handleJsonResponse(res);
}

export async function updatePersonnel(
	id: number,
	person: Personnel
): Promise<Personnel> {
	const res = await fetch(`${API_BASE_URL}/api/personnel/${id}`, {
		method: "PUT",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(toCreatePayload(person)),
	});
	return handleJsonResponse(res);
}

export async function deletePersonnel(id: number): Promise<void> {
	const res = await fetch(`${API_BASE_URL}/api/personnel/${id}`, {
		method: "DELETE",
	});
	if (!res.ok && res.status !== 204) {
		await handleJsonResponse(res);
	}
}

// ─── Schedule Change Requests ────────────────────────────────────────────────
import type { TeachingAssignment, DegreeQualification, StaffShift, ScheduleChangeRequest, DegreeUpdateRequest } from "./roleTypes";

export async function getTeachingAssignments(): Promise<TeachingAssignment[]> {
	const res = await fetch(`${API_BASE_URL}/api/teaching-assignments`);
	return handleJsonResponse(res);
}

export async function getTeachingAssignmentsByLecturer(lecturerId: number): Promise<TeachingAssignment[]> {
	const res = await fetch(`${API_BASE_URL}/api/teaching-assignments?lecturerId=${lecturerId}`);
	return handleJsonResponse(res);
}

// ─── Degree Qualifications ────────────────────────────────────────────────────
export async function getDegreesByPerson(personId: number): Promise<DegreeQualification[]> {
	const res = await fetch(`${API_BASE_URL}/api/degrees?personId=${personId}`);
	return handleJsonResponse(res);
}

// ─── Staff Shifts ─────────────────────────────────────────────────────────────
export async function getStaffShifts(): Promise<StaffShift[]> {
	const res = await fetch(`${API_BASE_URL}/api/shifts`);
	return handleJsonResponse(res);
}

export async function getStaffShiftById(staffId: number): Promise<StaffShift> {
	const res = await fetch(`${API_BASE_URL}/api/shifts/${staffId}`);
	return handleJsonResponse(res);
}

// ─── Schedule Change Requests ─────────────────────────────────────────────────
export async function getScheduleRequests(): Promise<ScheduleChangeRequest[]> {
	const res = await fetch(`${API_BASE_URL}/api/schedule-requests`);
	return handleJsonResponse(res);
}
export async function getScheduleRequestsByPerson(personId: number): Promise<ScheduleChangeRequest[]> {
	const res = await fetch(`${API_BASE_URL}/api/schedule-requests/person/${personId}`);
	return handleJsonResponse(res);
}
export async function submitScheduleRequest(data: {
	personId: number; assignmentId?: number | null; courseName: string;
	currentSemester: string; requestedSemester: string;
	requestedTimeSlot: string; reason: string;
}): Promise<ScheduleChangeRequest> {
	const res = await fetch(`${API_BASE_URL}/api/schedule-requests`, {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify(data),
	});
	return handleJsonResponse(res);
}
export async function approveScheduleRequest(id: number, approverId: number, note?: string): Promise<ScheduleChangeRequest> {
	const params = new URLSearchParams({ approverId: String(approverId), note: note ?? '' });
	const res = await fetch(`${API_BASE_URL}/api/schedule-requests/${id}/approve?${params}`, { method: 'PATCH' });
	return handleJsonResponse(res);
}
export async function rejectScheduleRequest(id: number, approverId: number, note?: string): Promise<ScheduleChangeRequest> {
	const params = new URLSearchParams({ approverId: String(approverId), note: note ?? '' });
	const res = await fetch(`${API_BASE_URL}/api/schedule-requests/${id}/reject?${params}`, { method: 'PATCH' });
	return handleJsonResponse(res);
}

// ─── Degree / Research Update Requests ───────────────────────────────────────
export async function getDegreeRequests(): Promise<DegreeUpdateRequest[]> {
	const res = await fetch(`${API_BASE_URL}/api/degree-requests`);
	return handleJsonResponse(res);
}
export async function getDegreeRequestsByPerson(personId: number): Promise<DegreeUpdateRequest[]> {
	const res = await fetch(`${API_BASE_URL}/api/degree-requests/person/${personId}`);
	return handleJsonResponse(res);
}

export async function submitDegreeRequest(data: {
	personId: number; requestType: string;
	degreeTitle?: string; institutionName?: string; yearObtained?: number;
	researchTitle?: string; researchDescription?: string; publicationUrl?: string;
}): Promise<DegreeUpdateRequest> {
	const res = await fetch(`${API_BASE_URL}/api/degree-requests`, {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify(data),
	});
	return handleJsonResponse(res);
}
export async function approveDegreeRequest(id: number, approverId: number, note?: string): Promise<DegreeUpdateRequest> {
	const params = new URLSearchParams({ approverId: String(approverId), note: note ?? '' });
	const res = await fetch(`${API_BASE_URL}/api/degree-requests/${id}/approve?${params}`, { method: 'PATCH' });
	return handleJsonResponse(res);
}
export async function rejectDegreeRequest(id: number, approverId: number, note?: string): Promise<DegreeUpdateRequest> {
	const params = new URLSearchParams({ approverId: String(approverId), note: note ?? '' });
	const res = await fetch(`${API_BASE_URL}/api/degree-requests/${id}/reject?${params}`, { method: 'PATCH' });
	return handleJsonResponse(res);
}

// ── Accountant ───────────────────────────────────────────────────────────────
export async function getSalaryReports(): Promise<SalaryReport[]> {
  const res = await fetch(`${API_BASE_URL}/api/payroll/lecturer-calculation`);
  return handleJsonResponse(res);
}

