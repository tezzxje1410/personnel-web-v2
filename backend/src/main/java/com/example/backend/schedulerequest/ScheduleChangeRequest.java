package com.example.backend.schedulerequest;

import jakarta.persistence.*;
import java.time.Instant;
import org.hibernate.annotations.CreationTimestamp;

@Entity
@Table(name = "schedule_change_request")
public class ScheduleChangeRequest {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "requestid")
	private Long requestId;

	/** The lecturer who submitted this request */
	@Column(name = "personid", nullable = false)
	private Long personId;

	/** Which teaching assignment to change (nullable — lecturer describes it) */
	@Column(name = "assignmentid")
	private Long assignmentId;

	/** Course name as free-text (shown in the request) */
	@Column(name = "coursename", length = 200)
	private String courseName;

	@Column(name = "currentsemester", length = 50)
	private String currentSemester;

	@Column(name = "requestedsemester", length = 50)
	private String requestedSemester;

	@Column(name = "requestedtimeslot", length = 100)
	private String requestedTimeSlot;

	@Column(name = "reason", columnDefinition = "TEXT")
	private String reason;

	/** PENDING | APPROVED | REJECTED */
	@Column(name = "status", nullable = false, length = 20)
	private String status = "PENDING";

	@Column(name = "approvedby")
	private Long approvedBy;

	@Column(name = "reviewernote", columnDefinition = "TEXT")
	private String reviewerNote;

	@CreationTimestamp
	@Column(name = "createdat", nullable = false, updatable = false)
	private Instant createdAt;

	protected ScheduleChangeRequest() {}

	public ScheduleChangeRequest(Long personId, Long assignmentId, String courseName,
			String currentSemester, String requestedSemester,
			String requestedTimeSlot, String reason) {
		this.personId          = personId;
		this.assignmentId      = assignmentId;
		this.courseName        = courseName;
		this.currentSemester   = currentSemester;
		this.requestedSemester = requestedSemester;
		this.requestedTimeSlot = requestedTimeSlot;
		this.reason            = reason;
		this.status            = "PENDING";
	}

	public void approve(Long approverId, String note) {
		this.status      = "APPROVED";
		this.approvedBy  = approverId;
		this.reviewerNote = note;
	}

	public void reject(Long approverId, String note) {
		this.status      = "REJECTED";
		this.approvedBy  = approverId;
		this.reviewerNote = note;
	}

	public Long    getRequestId()        { return requestId; }
	public Long    getPersonId()         { return personId; }
	public Long    getAssignmentId()     { return assignmentId; }
	public String  getCourseName()       { return courseName; }
	public String  getCurrentSemester()  { return currentSemester; }
	public String  getRequestedSemester(){ return requestedSemester; }
	public String  getRequestedTimeSlot(){ return requestedTimeSlot; }
	public String  getReason()           { return reason; }
	public String  getStatus()           { return status; }
	public Long    getApprovedBy()       { return approvedBy; }
	public String  getReviewerNote()     { return reviewerNote; }
	public Instant getCreatedAt()        { return createdAt; }
}
