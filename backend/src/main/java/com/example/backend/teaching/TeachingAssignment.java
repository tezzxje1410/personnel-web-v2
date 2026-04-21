package com.example.backend.teaching;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "teaching_assignment")
public class TeachingAssignment {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "assignmentid")
	private Long assignmentId;

	@Column(name = "lecturerid", nullable = false)
	private Long lecturerId;

	@Column(name = "courseid", nullable = false)
	private Long courseId;

	@Column(name = "teachingrole", length = 50)
	private String teachingRole;

	@Column(name = "semester", length = 20)
	private String semester;

	@Column(name = "academicyear")
	private Integer academicYear;

	protected TeachingAssignment() {}

	public Long getAssignmentId() { return assignmentId; }
	public Long getLecturerId()   { return lecturerId; }
	public Long getCourseId()     { return courseId; }
	public String getTeachingRole() { return teachingRole; }
	public String getSemester()   { return semester; }
	public Integer getAcademicYear() { return academicYear; }
}
