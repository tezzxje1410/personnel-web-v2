package com.example.backend.research;

import java.time.LocalDate;

public record ResearchProjectResponse(
		Long projectId,
		String title,
		String description,
		LocalDate startDate,
		LocalDate endDate,
		Long fundingAmount,
		String fundingSource,
		String status
) {
	public static ResearchProjectResponse from(ResearchProject p) {
		return new ResearchProjectResponse(
				p.getProjectId(), p.getTitle(), p.getDescription(),
				p.getStartDate(), p.getEndDate(), p.getFundingAmount(),
				p.getFundingSource(), p.getStatus());
	}
}
