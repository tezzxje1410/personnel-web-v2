package com.example.backend.staffrequest;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import java.time.Instant;
import java.time.LocalDate;
import org.hibernate.annotations.CreationTimestamp;

@Entity
@Table(name = "staff_request")
public class StaffRequest {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "requestid")
	private Long requestId;

	@Column(name = "personid", nullable = false)
	private Long personId;

	/** LEAVE | OVERTIME | DOCUMENT | OTHER */
	@Column(name = "requesttype", nullable = false, length = 50)
	private String requestType;

	@Column(name = "startdate")
	private LocalDate startDate;

	@Column(name = "enddate")
	private LocalDate endDate;

	@Column(name = "reason", length = 500)
	private String reason;

	/** PENDING | APPROVED | REJECTED */
	@Column(name = "status", nullable = false, length = 50)
	private String status;

	@Column(name = "approvedby")
	private Long approvedBy;

	@CreationTimestamp
	@Column(name = "createdat", nullable = false, updatable = false)
	private Instant createdAt;

	protected StaffRequest() {}

	public StaffRequest(Long personId, String requestType,
			LocalDate startDate, LocalDate endDate, String reason) {
		this.personId    = personId;
		this.requestType = requestType;
		this.startDate   = startDate;
		this.endDate     = endDate;
		this.reason      = reason;
		this.status      = "PENDING";
	}

	public void approve(Long approverId) {
		this.status     = "APPROVED";
		this.approvedBy = approverId;
	}

	public void reject(Long approverId) {
		this.status     = "REJECTED";
		this.approvedBy = approverId;
	}

	public Long      getRequestId()  { return requestId; }
	public Long      getPersonId()   { return personId; }
	public String    getRequestType(){ return requestType; }
	public LocalDate getStartDate()  { return startDate; }
	public LocalDate getEndDate()    { return endDate; }
	public String    getReason()     { return reason; }
	public String    getStatus()     { return status; }
	public Long      getApprovedBy() { return approvedBy; }
	public Instant   getCreatedAt()  { return createdAt; }
}
