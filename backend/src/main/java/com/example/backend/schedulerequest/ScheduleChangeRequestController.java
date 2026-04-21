package com.example.backend.schedulerequest;

import java.net.URI;
import java.util.List;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/schedule-requests")
@CrossOrigin(origins = { "http://localhost:5173", "http://127.0.0.1:5173" })
public class ScheduleChangeRequestController {

	private final ScheduleChangeRequestRepository repo;

	public ScheduleChangeRequestController(ScheduleChangeRequestRepository repo) {
		this.repo = repo;
	}

	/** All requests — Head of Department view */
	@GetMapping
	public List<ScheduleChangeRequestResponse> list() {
		return repo.findAll().stream().map(ScheduleChangeRequestResponse::from).toList();
	}

	/** Pending requests only — quick filter for Head */
	@GetMapping("/pending")
	public List<ScheduleChangeRequestResponse> pending() {
		return repo.findByStatus("PENDING").stream()
				.map(ScheduleChangeRequestResponse::from).toList();
	}

	/** Requests by a specific lecturer — Lecturer self-service */
	@GetMapping("/person/{personId}")
	public List<ScheduleChangeRequestResponse> byPerson(@PathVariable Long personId) {
		return repo.findByPersonId(personId).stream()
				.map(ScheduleChangeRequestResponse::from).toList();
	}

	/** Lecturer submits a new schedule change request */
	@PostMapping
	public ResponseEntity<ScheduleChangeRequestResponse> create(
			@RequestBody CreateScheduleChangeRequest req) {
		var saved = repo.save(new ScheduleChangeRequest(
				req.personId(), req.assignmentId(), req.courseName(),
				req.currentSemester(), req.requestedSemester(),
				req.requestedTimeSlot(), req.reason()));
		return ResponseEntity
				.created(URI.create("/api/schedule-requests/" + saved.getRequestId()))
				.body(ScheduleChangeRequestResponse.from(saved));
	}

	/** Head of Department approves */
	@PatchMapping("/{id}/approve")
	public ResponseEntity<ScheduleChangeRequestResponse> approve(
			@PathVariable Long id,
			@RequestParam Long approverId,
			@RequestParam(required = false, defaultValue = "") String note) {
		return repo.findById(id).map(r -> {
			r.approve(approverId, note);
			return ResponseEntity.ok(ScheduleChangeRequestResponse.from(repo.save(r)));
		}).orElse(ResponseEntity.notFound().build());
	}

	/** Head of Department rejects */
	@PatchMapping("/{id}/reject")
	public ResponseEntity<ScheduleChangeRequestResponse> reject(
			@PathVariable Long id,
			@RequestParam Long approverId,
			@RequestParam(required = false, defaultValue = "") String note) {
		return repo.findById(id).map(r -> {
			r.reject(approverId, note);
			return ResponseEntity.ok(ScheduleChangeRequestResponse.from(repo.save(r)));
		}).orElse(ResponseEntity.notFound().build());
	}
}
