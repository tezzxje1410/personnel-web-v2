package com.example.backend.payroll;

import java.time.LocalDate;

public record CreatePayrollRequest(
		Long personId,
		Integer month,
		Integer year,
		Long baseSalary,
		Long bonus,
		Long deductions,
		LocalDate paymentDate,
		String status
) {}
