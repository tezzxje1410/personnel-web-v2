package com.example.backend.staffrequest;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface StaffRequestRepository extends JpaRepository<StaffRequest, Long> {
	List<StaffRequest> findByPersonId(Long personId);
	List<StaffRequest> findByStatus(String status);
}
