package com.example.backend.degreerequest;

import jakarta.persistence.*;
import java.time.Instant;
import org.hibernate.annotations.CreationTimestamp;

@Entity
@Table(name = "degree_update_request")
public class DegreeUpdateRequest {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "requestid")
	private Long requestId;

	/** The lecturer who submitted this request */
	@Column(name = "personid", nullable = false)
	private Long personId;

	/** ADD_DEGREE | UPDATE_RESEARCH */
	@Column(name = "requesttype", nullable = false, length = 30)
	private String requestType;

	// ── Degree fields (for ADD_DEGREE) ──────────────────────────────────────────
	@Column(name = "degreetitle", length = 200)
	private String degreeTitle;

	@Column(name = "institutionname", length = 200)
	private String institutionName;

	@Column(name = "yearobtained")
	private Integer yearObtained;

	// ── Research fields (for UPDATE_RESEARCH) ────────────────────────────────────
	@Column(name = "researchtitle", length = 300)
	private String researchTitle;

	@Column(name = "researchdescription", columnDefinition = "TEXT")
	private String researchDescription;

	@Column(name = "publicationurl", length = 500)
	private String publicationUrl;

	// ── Workflow ──────────────────────────────────────────────────────────────────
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

	protected DegreeUpdateRequest() {}

	public DegreeUpdateRequest(Long personId, String requestType,
			String degreeTitle, String institutionName, Integer yearObtained,
			String researchTitle, String researchDescription, String publicationUrl) {
		this.personId            = personId;
		this.requestType         = requestType;
		this.degreeTitle         = degreeTitle;
		this.institutionName     = institutionName;
		this.yearObtained        = yearObtained;
		this.researchTitle       = researchTitle;
		this.researchDescription = researchDescription;
		this.publicationUrl      = publicationUrl;
		this.status              = "PENDING";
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

	public Long    getRequestId()           { return requestId; }
	public Long    getPersonId()            { return personId; }
	public String  getRequestType()         { return requestType; }
	public String  getDegreeTitle()         { return degreeTitle; }
	public String  getInstitutionName()     { return institutionName; }
	public Integer getYearObtained()        { return yearObtained; }
	public String  getResearchTitle()       { return researchTitle; }
	public String  getResearchDescription() { return researchDescription; }
	public String  getPublicationUrl()      { return publicationUrl; }
	public String  getStatus()              { return status; }
	public Long    getApprovedBy()          { return approvedBy; }
	public String  getReviewerNote()        { return reviewerNote; }
	public Instant getCreatedAt()           { return createdAt; }
}
