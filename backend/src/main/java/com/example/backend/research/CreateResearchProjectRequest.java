package com.example.backend.research;

import java.time.LocalDate;

public record CreateResearchProjectRequest(
		String title,
		String description,
		LocalDate startDate,
		LocalDate endDate,
		Long fundingAmount,
		String fundingSource,
		String status
) {}
