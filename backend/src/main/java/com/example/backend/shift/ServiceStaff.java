package com.example.backend.shift;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "service_staff")
public class ServiceStaff {

	@Id
	@Column(name = "staffid")
	private Long staffId;

	@Column(name = "stafftype", length = 100)
	private String staffType;

	@Column(name = "assignedshift", length = 50)
	private String assignedShift;

	@Column(name = "certification", length = 200)
	private String certification;

	protected ServiceStaff() {}

	public Long getStaffId()        { return staffId; }
	public String getStaffType()    { return staffType; }
	public String getAssignedShift(){ return assignedShift; }
	public String getCertification(){ return certification; }
}
