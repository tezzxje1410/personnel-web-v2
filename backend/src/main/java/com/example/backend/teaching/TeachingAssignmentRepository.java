package com.example.backend.teaching;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import java.util.List;

public interface TeachingAssignmentRepository extends JpaRepository<TeachingAssignment, Long> {

	/** Join teaching_assignment → course → person (lecturer) to produce a flat projection. */
	@Query("""
		SELECT new com.example.backend.teaching.TeachingAssignmentResponse(
			ta.assignmentId,
			p.firstName,
			p.lastName,
			c.courseCode,
			c.courseName,
			c.credits,
			ta.teachingRole,
			ta.semester,
			ta.academicYear
		)
		FROM TeachingAssignment ta
		JOIN Course c   ON c.courseId   = ta.courseId
		JOIN Lecturer l ON l.lecturerId = ta.lecturerId
		JOIN Person p   ON p.personId   = l.lecturerId
		ORDER BY ta.academicYear DESC, ta.semester, c.courseName
	""")
	List<TeachingAssignmentResponse> findAllWithDetails();

	@Query("""
		SELECT new com.example.backend.teaching.TeachingAssignmentResponse(
			ta.assignmentId,
			p.firstName,
			p.lastName,
			c.courseCode,
			c.courseName,
			c.credits,
			ta.teachingRole,
			ta.semester,
			ta.academicYear
		)
		FROM TeachingAssignment ta
		JOIN Course c   ON c.courseId   = ta.courseId
		JOIN Lecturer l ON l.lecturerId = ta.lecturerId
		JOIN Person p   ON p.personId   = l.lecturerId
		WHERE ta.lecturerId = :lecturerId
		ORDER BY ta.academicYear DESC, ta.semester
	""")
	List<TeachingAssignmentResponse> findByLecturerId(Long lecturerId);
}
