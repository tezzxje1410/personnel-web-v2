package com.example.backend.teaching;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "lecturer")
public class Lecturer {

	@Id
	@Column(name = "lecturerid")
	private Long lecturerId;

	@Column(name = "facultyrank", length = 100)
	private String facultyRank;

	@Column(name = "tenurestatus", length = 50)
	private String tenureStatus;

	@Column(name = "researcharea", length = 200)
	private String researchArea;

	protected Lecturer() {}

	public Long getLecturerId()   { return lecturerId; }
	public String getFacultyRank(){ return facultyRank; }
	public String getTenureStatus(){ return tenureStatus; }
	public String getResearchArea(){ return researchArea; }
}
