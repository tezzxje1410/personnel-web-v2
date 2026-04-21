package com.example.backend.payroll;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import java.time.LocalDate;

@Entity
@Table(name = "payroll")
public class Payroll {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "payrollid")
	private Long payrollId;

	@Column(name = "personid", nullable = false)
	private Long personId;

	@Column(name = "month", nullable = false)
	private Integer month;

	@Column(name = "year", nullable = false)
	private Integer year;

	@Column(name = "basesalary", nullable = false)
	private Long baseSalary;

	@Column(name = "bonus")
	private Long bonus;

	@Column(name = "deductions")
	private Long deductions;

	@Column(name = "netsalary", nullable = false)
	private Long netSalary;

	@Column(name = "paymentdate")
	private LocalDate paymentDate;

	/** PAID | PENDING */
	@Column(name = "status", nullable = false, length = 50)
	private String status;

	protected Payroll() {}

	public Payroll(Long personId, Integer month, Integer year,
			Long baseSalary, Long bonus, Long deductions,
			Long netSalary, LocalDate paymentDate, String status) {
		this.personId    = personId;
		this.month       = month;
		this.year        = year;
		this.baseSalary  = baseSalary;
		this.bonus       = bonus;
		this.deductions  = deductions;
		this.netSalary   = netSalary;
		this.paymentDate = paymentDate;
		this.status      = status;
	}

	public Long      getPayrollId()  { return payrollId; }
	public Long      getPersonId()   { return personId; }
	public Integer   getMonth()      { return month; }
	public Integer   getYear()       { return year; }
	public Long      getBaseSalary() { return baseSalary; }
	public Long      getBonus()      { return bonus; }
	public Long      getDeductions() { return deductions; }
	public Long      getNetSalary()  { return netSalary; }
	public LocalDate getPaymentDate(){ return paymentDate; }
	public String    getStatus()     { return status; }
}
