package com.example.backend.schedulerequest;

public record CreateScheduleChangeRequest(
		Long   personId,
		Long   assignmentId,
		String courseName,
		String currentSemester,
		String requestedSemester,
		String requestedTimeSlot,
		String reason
) {}
