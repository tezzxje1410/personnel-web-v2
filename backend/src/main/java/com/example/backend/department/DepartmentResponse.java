package com.example.backend.department;

public record DepartmentResponse(Long id, String name, String faculty) {
	public static DepartmentResponse from(Department d) {
		return new DepartmentResponse(d.getId(), d.getName(), d.getFaculty());
	}
}
