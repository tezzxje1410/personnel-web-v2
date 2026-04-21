package com.example.backend.personnel;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import java.time.LocalDate;

/**
 * Unified person entity — merges the legacy {@code person} table (HR seed)
 * and the former {@code personnel} Spring Boot table into a single source of truth.
 *
 * PK: personid SERIAL (Long) — kept as integer so that the subtype tables
 * (lecturer, administrative_staff, service_staff) which share this PK remain intact.
 */
@Entity
@Table(name = "person")
public class Personnel {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "personid")
	private Long id;

	// ── Core identity (from legacy person) ──────────────────────────────────────

	@Column(name = "firstname", nullable = false, length = 120)
	private String firstName;

	@Column(name = "lastname", nullable = false, length = 120)
	private String lastName;

	@Column(name = "dateofbirth")
	private LocalDate dateOfBirth;

	@Column(name = "gender", length = 20)
	private String gender;

	@Column(name = "phonenumber", length = 80)
	private String phone;

	@Column(name = "email", nullable = false, length = 320, unique = true)
	private String email;

	@Column(name = "address", length = 300)
	private String address;

	@Column(name = "hiredate", nullable = false)
	private LocalDate hireDate;

	/** Active | On Leave | Terminated */
	@Column(name = "employmentstatus", nullable = false, length = 50)
	private String status;

	/** FK → department.departmentid (nullable for records added via API) */
	@Column(name = "departmentid")
	private Long departmentId;

	// ── Extended HR fields (from former personnel table) ─────────────────────────

	/** Plain-text department name kept for API/frontend compatibility */
	@Column(name = "department", length = 120)
	private String department;

	@Column(name = "position", length = 120)
	private String position;

	/** Full-Time | Part-Time | Contract | Freelance */
	@Column(name = "employmenttype", length = 50)
	private String employmentType;

	@Column(name = "salary")
	private Long salary;

	@Column(name = "officelocation", length = 200)
	private String officeLocation;

	protected Personnel() {}

	/** Constructor used by the REST API (new records via POST). */
	public Personnel(
			String firstName, String lastName, String email, String phone,
			String department, String position, String employmentType,
			Long salary, LocalDate hireDate, String status, String officeLocation
	) {
		this.firstName      = firstName;
		this.lastName       = lastName;
		this.email          = email;
		this.phone          = phone;
		this.department     = department;
		this.position       = position;
		this.employmentType = employmentType;
		this.salary         = salary;
		this.hireDate       = hireDate;
		this.status         = status;
		this.officeLocation = officeLocation;
	}

	public void updateFrom(
			String firstName, String lastName, String email, String phone,
			String department, String position, String employmentType,
			Long salary, LocalDate hireDate, String status, String officeLocation
	) {
		this.firstName      = firstName;
		this.lastName       = lastName;
		this.email          = email;
		this.phone          = phone;
		this.department     = department;
		this.position       = position;
		this.employmentType = employmentType;
		this.salary         = salary;
		this.hireDate       = hireDate;
		this.status         = status;
		this.officeLocation = officeLocation;
	}

	// ── Getters ─────────────────────────────────────────────────────────────────

	public Long      getId()            { return id; }
	public String    getFirstName()     { return firstName; }
	public String    getLastName()      { return lastName; }
	public LocalDate getDateOfBirth()   { return dateOfBirth; }
	public String    getGender()        { return gender; }
	public String    getPhone()         { return phone; }
	public String    getEmail()         { return email; }
	public String    getAddress()       { return address; }
	public LocalDate getHireDate()      { return hireDate; }
	public String    getStatus()        { return status; }
	public Long      getDepartmentId()  { return departmentId; }
	public String    getDepartment()    { return department; }
	public String    getPosition()      { return position; }
	public String    getEmploymentType(){ return employmentType; }
	public Long      getSalary()        { return salary; }
	public String    getOfficeLocation(){ return officeLocation; }
}
