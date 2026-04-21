package com.example.backend.staffrequest;

import java.time.Instant;
import java.time.LocalDate;

public record StaffRequestResponse(
		Long requestId,
		Long personId,
		String requestType,
		LocalDate startDate,
		LocalDate endDate,
		String reason,
		String status,
		Long approvedBy,
		Instant createdAt
) {
	public static StaffRequestResponse from(StaffRequest r) {
		return new StaffRequestResponse(
				r.getRequestId(), r.getPersonId(), r.getRequestType(),
				r.getStartDate(), r.getEndDate(), r.getReason(),
				r.getStatus(), r.getApprovedBy(), r.getCreatedAt());
	}
}
