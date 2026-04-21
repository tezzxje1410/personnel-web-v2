package com.example.backend.teaching;

public record TeachingAssignmentResponse(
	Long   assignmentId,
	String lecturerFirstName,
	String lecturerLastName,
	String courseCode,
	String courseName,
	Integer credits,
	String teachingRole,
	String semester,
	Integer academicYear
) {
	public String getLecturerFullName() {
		return lecturerFirstName + " " + lecturerLastName;
	}
}
