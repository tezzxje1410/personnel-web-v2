package com.example.backend.schedulerequest;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ScheduleChangeRequestRepository extends JpaRepository<ScheduleChangeRequest, Long> {
	List<ScheduleChangeRequest> findByPersonId(Long personId);
	List<ScheduleChangeRequest> findByStatus(String status);
}
