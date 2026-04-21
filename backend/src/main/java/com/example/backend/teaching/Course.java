package com.example.backend.teaching;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "course")
public class Course {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "courseid")
	private Long courseId;

	@Column(name = "coursecode", length = 20)
	private String courseCode;

	@Column(name = "coursename", length = 200)
	private String courseName;

	@Column(name = "credits")
	private Integer credits;

	@Column(name = "departmentid")
	private Long departmentId;

	protected Course() {}

	public Long getCourseId()    { return courseId; }
	public String getCourseCode(){ return courseCode; }
	public String getCourseName(){ return courseName; }
	public Integer getCredits()  { return credits; }
	public Long getDepartmentId(){ return departmentId; }
}
