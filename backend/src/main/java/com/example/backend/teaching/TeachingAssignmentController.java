package com.example.backend.teaching;

import java.util.List;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/teaching-assignments")
@CrossOrigin(origins = { "http://localhost:5173", "http://127.0.0.1:5173" })
public class TeachingAssignmentController {

	private final TeachingAssignmentRepository repo;

	public TeachingAssignmentController(TeachingAssignmentRepository repo) {
		this.repo = repo;
	}

	/** GET /api/teaching-assignments — all assignments (for Head of Dept view) */
	@GetMapping
	public List<TeachingAssignmentResponse> list() {
		return repo.findAllWithDetails();
	}

	/** GET /api/teaching-assignments?lecturerId=11 — schedule for one lecturer */
	@GetMapping(params = "lecturerId")
	public List<TeachingAssignmentResponse> byLecturer(@RequestParam Long lecturerId) {
		return repo.findByLecturerId(lecturerId);
	}
}
