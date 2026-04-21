package com.example.backend.degree;

import java.util.List;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/degrees")
@CrossOrigin(origins = { "http://localhost:5173", "http://127.0.0.1:5173" })
public class DegreeQualificationController {

	private final DegreeQualificationRepository repo;

	public DegreeQualificationController(DegreeQualificationRepository repo) {
		this.repo = repo;
	}

	/** GET /api/degrees — all degrees */
	@GetMapping
	public List<DegreeQualificationResponse> list() {
		return repo.findAll().stream().map(DegreeQualificationResponse::from).toList();
	}

	/** GET /api/degrees?personId=1 — degrees for a specific person */
	@GetMapping(params = "personId")
	public List<DegreeQualificationResponse> byPerson(@RequestParam Long personId) {
		return repo.findByPersonIdOrderByYearObtainedDesc(personId)
		           .stream().map(DegreeQualificationResponse::from).toList();
	}
}
