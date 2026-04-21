package com.example.backend.contract;

import java.time.LocalDate;

public record CreateContractRequest(
		Long personId,
		String contractType,
		LocalDate startDate,
		LocalDate endDate,
		Long baseSalary,
		String status,
		LocalDate signedDate
) {}
