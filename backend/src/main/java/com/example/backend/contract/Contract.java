package com.example.backend.contract;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import java.time.LocalDate;

@Entity
@Table(name = "contract")
public class Contract {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "contractid")
	private Long contractId;

	@Column(name = "personid", nullable = false)
	private Long personId;

	/** FULL_TIME | PART_TIME | TEMPORARY */
	@Column(name = "contracttype", nullable = false, length = 50)
	private String contractType;

	@Column(name = "startdate", nullable = false)
	private LocalDate startDate;

	@Column(name = "enddate")
	private LocalDate endDate;

	@Column(name = "basesalary", nullable = false)
	private Long baseSalary;

	/** ACTIVE | EXPIRED | TERMINATED */
	@Column(name = "status", nullable = false, length = 50)
	private String status;

	@Column(name = "signeddate")
	private LocalDate signedDate;

	protected Contract() {}

	public Contract(Long personId, String contractType, LocalDate startDate,
			LocalDate endDate, Long baseSalary, String status, LocalDate signedDate) {
		this.personId     = personId;
		this.contractType = contractType;
		this.startDate    = startDate;
		this.endDate      = endDate;
		this.baseSalary   = baseSalary;
		this.status       = status;
		this.signedDate   = signedDate;
	}

	public Long      getContractId()  { return contractId; }
	public Long      getPersonId()    { return personId; }
	public String    getContractType(){ return contractType; }
	public LocalDate getStartDate()   { return startDate; }
	public LocalDate getEndDate()     { return endDate; }
	public Long      getBaseSalary()  { return baseSalary; }
	public String    getStatus()      { return status; }
	public LocalDate getSignedDate()  { return signedDate; }
}
