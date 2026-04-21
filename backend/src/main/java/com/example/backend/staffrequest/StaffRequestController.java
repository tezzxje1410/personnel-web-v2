package com.example.backend.staffrequest;

import java.net.URI;
import java.util.List;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/requests")
public class StaffRequestController {

	private final StaffRequestRepository repo;

	public StaffRequestController(StaffRequestRepository repo) {
		this.repo = repo;
	}

	@GetMapping
	public List<StaffRequestResponse> list() {
		return repo.findAll().stream().map(StaffRequestResponse::from).toList();
	}

	@GetMapping("/pending")
	public List<StaffRequestResponse> pending() {
		return repo.findByStatus("PENDING").stream()
				.map(StaffRequestResponse::from).toList();
	}

	@GetMapping("/person/{personId}")
	public List<StaffRequestResponse> byPerson(@PathVariable Long personId) {
		return repo.findByPersonId(personId).stream()
				.map(StaffRequestResponse::from).toList();
	}

	@PostMapping
	public ResponseEntity<StaffRequestResponse> create(@RequestBody CreateStaffRequest req) {
		var saved = repo.save(new StaffRequest(
				req.personId(), req.requestType(),
				req.startDate(), req.endDate(), req.reason()));
		return ResponseEntity
				.created(URI.create("/api/requests/" + saved.getRequestId()))
				.body(StaffRequestResponse.from(saved));
	}

	@PatchMapping("/{id}/approve")
	public ResponseEntity<StaffRequestResponse> approve(
			@PathVariable Long id, @RequestParam Long approverId) {
		return repo.findById(id).map(r -> {
			r.approve(approverId);
			return ResponseEntity.ok(StaffRequestResponse.from(repo.save(r)));
		}).orElse(ResponseEntity.notFound().build());
	}

	@PatchMapping("/{id}/reject")
	public ResponseEntity<StaffRequestResponse> reject(
			@PathVariable Long id, @RequestParam Long approverId) {
		return repo.findById(id).map(r -> {
			r.reject(approverId);
			return ResponseEntity.ok(StaffRequestResponse.from(repo.save(r)));
		}).orElse(ResponseEntity.notFound().build());
	}
}
