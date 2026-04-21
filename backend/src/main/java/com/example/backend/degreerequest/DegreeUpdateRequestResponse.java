package com.example.backend.degreerequest;

import java.time.Instant;

public record DegreeUpdateRequestResponse(
		Long    requestId,
		Long    personId,
		String  requestType,
		String  degreeTitle,
		String  institutionName,
		Integer yearObtained,
		String  researchTitle,
		String  researchDescription,
		String  publicationUrl,
		String  status,
		Long    approvedBy,
		String  reviewerNote,
		Instant createdAt
) {
	public static DegreeUpdateRequestResponse from(DegreeUpdateRequest r) {
		return new DegreeUpdateRequestResponse(
				r.getRequestId(), r.getPersonId(), r.getRequestType(),
				r.getDegreeTitle(), r.getInstitutionName(), r.getYearObtained(),
				r.getResearchTitle(), r.getResearchDescription(), r.getPublicationUrl(),
				r.getStatus(), r.getApprovedBy(), r.getReviewerNote(), r.getCreatedAt());
	}
}
