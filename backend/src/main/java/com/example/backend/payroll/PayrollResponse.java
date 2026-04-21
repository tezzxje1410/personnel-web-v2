package com.example.backend.payroll;

import java.time.LocalDate;

public record PayrollResponse(
		Long payrollId,
		Long personId,
		Integer month,
		Integer year,
		Long baseSalary,
		Long bonus,
		Long deductions,
		Long netSalary,
		LocalDate paymentDate,
		String status
) {
	public static PayrollResponse from(Payroll p) {
		return new PayrollResponse(
				p.getPayrollId(), p.getPersonId(), p.getMonth(), p.getYear(),
				p.getBaseSalary(), p.getBonus(), p.getDeductions(),
				p.getNetSalary(), p.getPaymentDate(), p.getStatus());
	}
}
