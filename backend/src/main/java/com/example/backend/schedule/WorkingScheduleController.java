package com.example.backend.schedule;

import java.net.URI;
import java.util.List;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/schedules")
public class WorkingScheduleController {

	private final WorkingScheduleRepository repo;

	public WorkingScheduleController(WorkingScheduleRepository repo) {
		this.repo = repo;
	}

	@GetMapping
	public List<WorkingScheduleResponse> list() {
		return repo.findAll().stream().map(WorkingScheduleResponse::from).toList();
	}

	@GetMapping("/person/{personId}")
	public List<WorkingScheduleResponse> byPerson(@PathVariable Long personId) {
		return repo.findByPersonId(personId).stream()
				.map(WorkingScheduleResponse::from).toList();
	}

	@GetMapping("/day/{day}")
	public List<WorkingScheduleResponse> byDay(@PathVariable String day) {
		return repo.findByDayOfWeek(day.toUpperCase()).stream()
				.map(WorkingScheduleResponse::from).toList();
	}

	@PostMapping
	public ResponseEntity<WorkingScheduleResponse> create(@RequestBody CreateScheduleRequest req) {
		var saved = repo.save(new WorkingSchedule(
				req.personId(), req.dayOfWeek(), req.startTime(),
				req.endTime(), req.shiftType(), req.location()));
		return ResponseEntity
				.created(URI.create("/api/schedules/" + saved.getScheduleId()))
				.body(WorkingScheduleResponse.from(saved));
	}
}
