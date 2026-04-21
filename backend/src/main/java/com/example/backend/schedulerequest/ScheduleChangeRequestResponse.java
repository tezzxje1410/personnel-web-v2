package com.example.backend.schedulerequest;

import java.time.Instant;

public record ScheduleChangeRequestResponse(
		Long   requestId,
		Long   personId,
		Long   assignmentId,
		String courseName,
		String currentSemester,
		String requestedSemester,
		String requestedTimeSlot,
		String reason,
		String status,
		Long   approvedBy,
		String reviewerNote,
		Instant createdAt
) {
	public static ScheduleChangeRequestResponse from(ScheduleChangeRequest r) {
		return new ScheduleChangeRequestResponse(
				r.getRequestId(), r.getPersonId(), r.getAssignmentId(),
				r.getCourseName(), r.getCurrentSemester(), r.getRequestedSemester(),
				r.getRequestedTimeSlot(), r.getReason(), r.getStatus(),
				r.getApprovedBy(), r.getReviewerNote(), r.getCreatedAt());
	}
}
