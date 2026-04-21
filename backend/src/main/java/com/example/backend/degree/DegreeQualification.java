package com.example.backend.degree;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "degree_qualification")
public class DegreeQualification {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "qualificationid")
	private Long qualificationId;

	@Column(name = "personid", nullable = false)
	private Long personId;

	@Column(name = "degreetitle", length = 200)
	private String degreeTitle;

	@Column(name = "institutionname", length = 200)
	private String institutionName;

	@Column(name = "yearobtained")
	private Integer yearObtained;

	protected DegreeQualification() {}

	public Long getQualificationId() { return qualificationId; }
	public Long getPersonId()        { return personId; }
	public String getDegreeTitle()   { return degreeTitle; }
	public String getInstitutionName(){ return institutionName; }
	public Integer getYearObtained() { return yearObtained; }
}
