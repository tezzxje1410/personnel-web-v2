package com.example.backend.payroll;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface PayrollRepository extends JpaRepository<Payroll, Long> {
	List<Payroll> findByPersonId(Long personId);
	List<Payroll> findByMonthAndYear(Integer month, Integer year);
}
