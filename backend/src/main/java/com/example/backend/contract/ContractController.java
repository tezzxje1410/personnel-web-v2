package com.example.backend.contract;

import java.net.URI;
import java.util.List;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/contracts")
public class ContractController {

	private final ContractRepository repo;

	public ContractController(ContractRepository repo) {
		this.repo = repo;
	}

	@GetMapping
	public List<ContractResponse> list() {
		return repo.findAll().stream().map(ContractResponse::from).toList();
	}

	@GetMapping("/person/{personId}")
	public List<ContractResponse> byPerson(@PathVariable Long personId) {
		return repo.findByPersonId(personId).stream()
				.map(ContractResponse::from).toList();
	}

	@PostMapping
	public ResponseEntity<ContractResponse> create(@RequestBody CreateContractRequest req) {
		var saved = repo.save(new Contract(
				req.personId(), req.contractType(), req.startDate(),
				req.endDate(), req.baseSalary(), req.status(), req.signedDate()));
		return ResponseEntity
				.created(URI.create("/api/contracts/" + saved.getContractId()))
				.body(ContractResponse.from(saved));
	}
}
