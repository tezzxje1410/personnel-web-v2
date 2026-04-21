package com.example.backend.staffrequest;

import java.time.LocalDate;

public record CreateStaffRequest(
		Long personId,
		String requestType,
		LocalDate startDate,
		LocalDate endDate,
		String reason
) {}
