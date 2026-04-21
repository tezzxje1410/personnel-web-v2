package com.example.backend.degree;

public record DegreeQualificationResponse(
	Long   qualificationId,
	Long   personId,
	String degreeTitle,
	String institutionName,
	Integer yearObtained
) {
	static DegreeQualificationResponse from(DegreeQualification d) {
		return new DegreeQualificationResponse(
			d.getQualificationId(),
			d.getPersonId(),
			d.getDegreeTitle(),
			d.getInstitutionName(),
			d.getYearObtained()
		);
	}
}
