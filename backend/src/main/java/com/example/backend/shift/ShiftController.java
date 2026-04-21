package com.example.backend.shift;

import java.util.List;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/shifts")
@CrossOrigin(origins = { "http://localhost:5173", "http://127.0.0.1:5173" })
public class ShiftController {

	private final ServiceStaffRepository repo;

	public ShiftController(ServiceStaffRepository repo) {
		this.repo = repo;
	}

	/** GET /api/shifts — all service staff with their assigned shift */
	@GetMapping
	public List<StaffShiftResponse> list() {
		return repo.findAllWithPersonDetails();
	}

	/** GET /api/shifts/{staffId} — single staff member's shift */
	@GetMapping("/{staffId}")
	public StaffShiftResponse byId(@PathVariable Long staffId) {
		return repo.findByStaffId(staffId);
	}
}
