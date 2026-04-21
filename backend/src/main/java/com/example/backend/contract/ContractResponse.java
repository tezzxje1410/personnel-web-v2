package com.example.backend.contract;

import java.time.LocalDate;

public record ContractResponse(
		Long contractId,
		Long personId,
		String contractType,
		LocalDate startDate,
		LocalDate endDate,
		Long baseSalary,
		String status,
		LocalDate signedDate
) {
	public static ContractResponse from(Contract c) {
		return new ContractResponse(
				c.getContractId(), c.getPersonId(), c.getContractType(),
				c.getStartDate(), c.getEndDate(), c.getBaseSalary(),
				c.getStatus(), c.getSignedDate());
	}
}
