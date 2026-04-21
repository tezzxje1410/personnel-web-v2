package com.example.backend.teaching;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "person")
public class Person {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "personid")
	private Long personId;

	@Column(name = "firstname", length = 100)
	private String firstName;

	@Column(name = "lastname", length = 100)
	private String lastName;

	@Column(name = "email", length = 320)
	private String email;

	@Column(name = "departmentid")
	private Long departmentId;

	@Column(name = "employmentstatus", length = 50)
	private String employmentStatus;

	protected Person() {}

	public Long getPersonId()    { return personId; }
	public String getFirstName() { return firstName; }
	public String getLastName()  { return lastName; }
	public String getEmail()     { return email; }
	public Long getDepartmentId(){ return departmentId; }
	public String getEmploymentStatus() { return employmentStatus; }
}
