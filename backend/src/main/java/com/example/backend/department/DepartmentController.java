package com.example.backend.department;

import java.net.URI;
import java.util.List;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/departments")
public class DepartmentController {

	private final DepartmentRepository repo;

	public DepartmentController(DepartmentRepository repo) {
		this.repo = repo;
	}

	@GetMapping
	public List<DepartmentResponse> list() {
		return repo.findAll().stream().map(DepartmentResponse::from).toList();
	}

	@GetMapping("/{id}")
	public ResponseEntity<DepartmentResponse> get(@PathVariable Long id) {
		return repo.findById(id)
				.map(DepartmentResponse::from)
				.map(ResponseEntity::ok)
				.orElse(ResponseEntity.notFound().build());
	}

	@PostMapping
	public ResponseEntity<DepartmentResponse> create(@RequestBody DepartmentRequest req) {
		var saved = repo.save(new Department(req.name(), req.faculty()));
		return ResponseEntity
				.created(URI.create("/api/departments/" + saved.getId()))
				.body(DepartmentResponse.from(saved));
	}
}
