package com.example.backend.research;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import java.time.LocalDate;

@Entity
@Table(name = "research_project")
public class ResearchProject {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "projectid")
	private Long projectId;

	@Column(name = "title", nullable = false, length = 300)
	private String title;

	@Column(name = "description", length = 1000)
	private String description;

	@Column(name = "startdate")
	private LocalDate startDate;

	@Column(name = "enddate")
	private LocalDate endDate;

	@Column(name = "fundingamount")
	private Long fundingAmount;

	@Column(name = "fundingsource", length = 200)
	private String fundingSource;

	/** ONGOING | COMPLETED | PENDING */
	@Column(name = "status", nullable = false, length = 50)
	private String status;

	protected ResearchProject() {}

	public ResearchProject(String title, String description, LocalDate startDate,
			LocalDate endDate, Long fundingAmount, String fundingSource, String status) {
		this.title         = title;
		this.description   = description;
		this.startDate     = startDate;
		this.endDate       = endDate;
		this.fundingAmount = fundingAmount;
		this.fundingSource = fundingSource;
		this.status        = status;
	}

	public Long      getProjectId()    { return projectId; }
	public String    getTitle()        { return title; }
	public String    getDescription()  { return description; }
	public LocalDate getStartDate()    { return startDate; }
	public LocalDate getEndDate()      { return endDate; }
	public Long      getFundingAmount(){ return fundingAmount; }
	public String    getFundingSource(){ return fundingSource; }
	public String    getStatus()       { return status; }
}
