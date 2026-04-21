package com.example.backend.payroll;

public record SalaryReportResponse(
    Long lecturerId,
    String firstName,
    String lastName,
    Long baseSalary,
    Integer totalCredits,
    Long teachingPay,
    Long researchFunding,
    Long researchBonus,
    Long totalCalculatedSalary
) {}
