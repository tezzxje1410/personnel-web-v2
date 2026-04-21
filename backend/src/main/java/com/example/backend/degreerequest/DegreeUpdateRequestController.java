package com.example.backend.degreerequest;

import java.net.URI;
import java.util.List;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/degree-requests")
@CrossOrigin(origins = { "http://localhost:5173", "http://127.0.0.1:5173" })
public class DegreeUpdateRequestController {

	private final DegreeUpdateRequestRepository repo;

	public DegreeUpdateRequestController(DegreeUpdateRequestRepository repo) {
		this.repo = repo;
	}

	/** All requests — Head of Department view */
	@GetMapping
	public List<DegreeUpdateRequestResponse> list() {
		return repo.findAll().stream().map(DegreeUpdateRequestResponse::from).toList();
	}

	/** Pending requests only */
	@GetMapping("/pending")
	public List<DegreeUpdateRequestResponse> pending() {
		return repo.findByStatus("PENDING").stream()
				.map(DegreeUpdateRequestResponse::from).toList();
	}

	/** Requests by a specific lecturer */
	@GetMapping("/person/{personId}")
	public List<DegreeUpdateRequestResponse> byPerson(@PathVariable Long personId) {
		return repo.findByPersonId(personId).stream()
				.map(DegreeUpdateRequestResponse::from).toList();
	}

	/** Lecturer submits a new degree/research update request */
	@PostMapping
	public ResponseEntity<DegreeUpdateRequestResponse> create(
			@RequestBody CreateDegreeUpdateRequest req) {
		var saved = repo.save(new DegreeUpdateRequest(
				req.personId(), req.requestType(),
				req.degreeTitle(), req.institutionName(), req.yearObtained(),
				req.researchTitle(), req.researchDescription(), req.publicationUrl()));
		return ResponseEntity
				.created(URI.create("/api/degree-requests/" + saved.getRequestId()))
				.body(DegreeUpdateRequestResponse.from(saved));
	}

	/** Head of Department approves */
	@PatchMapping("/{id}/approve")
	public ResponseEntity<DegreeUpdateRequestResponse> approve(
			@PathVariable Long id,
			@RequestParam Long approverId,
			@RequestParam(required = false, defaultValue = "") String note) {
		return repo.findById(id).map(r -> {
			r.approve(approverId, note);
			return ResponseEntity.ok(DegreeUpdateRequestResponse.from(repo.save(r)));
		}).orElse(ResponseEntity.notFound().build());
	}

	/** Head of Department rejects */
	@PatchMapping("/{id}/reject")
	public ResponseEntity<DegreeUpdateRequestResponse> reject(
			@PathVariable Long id,
			@RequestParam Long approverId,
			@RequestParam(required = false, defaultValue = "") String note) {
		return repo.findById(id).map(r -> {
			r.reject(approverId, note);
			return ResponseEntity.ok(DegreeUpdateRequestResponse.from(repo.save(r)));
		}).orElse(ResponseEntity.notFound().build());
	}
}
