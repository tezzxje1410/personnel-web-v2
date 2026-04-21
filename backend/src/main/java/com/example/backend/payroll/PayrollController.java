package com.example.backend.payroll;

import java.net.URI;
import java.util.List;
import org.springframework.http.ResponseEntity;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/payroll")
@CrossOrigin(origins = { "http://localhost:5173", "http://127.0.0.1:5173" })
public class PayrollController {

	private final PayrollRepository repo;
	private final JdbcTemplate jdbc;

	public PayrollController(PayrollRepository repo, JdbcTemplate jdbc) {
		this.repo = repo;
		this.jdbc = jdbc;
	}

	@GetMapping
	public List<PayrollResponse> list() {
		return repo.findAll().stream().map(PayrollResponse::from).toList();
	}

	@GetMapping("/person/{personId}")
	public List<PayrollResponse> byPerson(@PathVariable Long personId) {
		return repo.findByPersonId(personId).stream()
				.map(PayrollResponse::from).toList();
	}

	@GetMapping("/period")
	public List<PayrollResponse> byPeriod(@RequestParam Integer month, @RequestParam Integer year) {
		return repo.findByMonthAndYear(month, year).stream()
				.map(PayrollResponse::from).toList();
	}

	@PostMapping
	public ResponseEntity<PayrollResponse> create(@RequestBody CreatePayrollRequest req) {
		long net = req.baseSalary() + req.bonus() - req.deductions();
		var saved = repo.save(new Payroll(
				req.personId(), req.month(), req.year(),
				req.baseSalary(), req.bonus(), req.deductions(),
				net, req.paymentDate(), req.status()));
		return ResponseEntity
				.created(URI.create("/api/payroll/" + saved.getPayrollId()))
				.body(PayrollResponse.from(saved));
	}



	@GetMapping("/lecturer-calculation")
	public List<SalaryReportResponse> getLecturerCalculations() {
		String sql = """
			SELECT 
				p.personid AS lecturerId,
				p.firstname,
				p.lastname,
				COALESCE(p.salary, 0) AS baseSalary,
				COALESCE(SUM(c.credits), 0) AS totalCredits,
				COALESCE((
					SELECT SUM(rp.fundingamount) 
					FROM research_project rp
					JOIN research_project_member rpm ON rpm.projectid = rp.projectid
					WHERE rpm.lecturerid = p.personid
				), 0) AS researchFunding
			FROM person p
			JOIN lecturer l ON l.lecturerid = p.personid
			LEFT JOIN teaching_assignment ta ON ta.lecturerid = p.personid
			LEFT JOIN course c ON c.courseid = ta.courseid
			GROUP BY p.personid, p.firstname, p.lastname, p.salary
			ORDER BY p.personid
		""";

		return jdbc.query(sql, (rs, rowNum) -> {
			long lecturerId = rs.getLong("lecturerId");
			String firstName = rs.getString("firstname");
			String lastName = rs.getString("lastname");
			long baseSalary = rs.getLong("baseSalary");
			int totalCredits = rs.getInt("totalCredits");
			long researchFunding = rs.getLong("researchFunding");

			long teachingPay = totalCredits * 1000L; // $1000 per credit
			long researchBonus = (long) (researchFunding * 0.05); // 5% bonus
			long totalCalculatedSalary = baseSalary + teachingPay + researchBonus;

			return new SalaryReportResponse(
				lecturerId, firstName, lastName, baseSalary,
				totalCredits, teachingPay, researchFunding, researchBonus, totalCalculatedSalary
			);
		});
	}
}
