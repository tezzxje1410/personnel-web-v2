package com.example.backend.degreerequest;

public record CreateDegreeUpdateRequest(
		Long    personId,
		String  requestType,
		String  degreeTitle,
		String  institutionName,
		Integer yearObtained,
		String  researchTitle,
		String  researchDescription,
		String  publicationUrl
) {}
