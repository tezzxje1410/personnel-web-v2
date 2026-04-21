package com.example.backend.research;

import java.net.URI;
import java.util.List;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/research")
public class ResearchProjectController {

	private final ResearchProjectRepository repo;

	public ResearchProjectController(ResearchProjectRepository repo) {
		this.repo = repo;
	}

	@GetMapping
	public List<ResearchProjectResponse> list() {
		return repo.findAll().stream().map(ResearchProjectResponse::from).toList();
	}

	@GetMapping("/status/{status}")
	public List<ResearchProjectResponse> byStatus(@PathVariable String status) {
		return repo.findByStatus(status.toUpperCase()).stream()
				.map(ResearchProjectResponse::from).toList();
	}

	@PostMapping
	public ResponseEntity<ResearchProjectResponse> create(@RequestBody CreateResearchProjectRequest req) {
		var saved = repo.save(new ResearchProject(
				req.title(), req.description(), req.startDate(),
				req.endDate(), req.fundingAmount(), req.fundingSource(), req.status()));
		return ResponseEntity
				.created(URI.create("/api/research/" + saved.getProjectId()))
				.body(ResearchProjectResponse.from(saved));
	}
}
