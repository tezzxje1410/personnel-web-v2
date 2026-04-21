package com.example.backend.shift;

public record StaffShiftResponse(
	Long   staffId,
	String firstName,
	String lastName,
	String staffType,
	String assignedShift,
	String certification,
	String employmentStatus
) {}
