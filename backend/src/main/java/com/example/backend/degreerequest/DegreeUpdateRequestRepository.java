package com.example.backend.degreerequest;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface DegreeUpdateRequestRepository extends JpaRepository<DegreeUpdateRequest, Long> {
	List<DegreeUpdateRequest> findByPersonId(Long personId);
	List<DegreeUpdateRequest> findByStatus(String status);
}
