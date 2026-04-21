package com.example.backend.schedule;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface WorkingScheduleRepository extends JpaRepository<WorkingSchedule, Long> {
	List<WorkingSchedule> findByPersonId(Long personId);
	List<WorkingSchedule> findByDayOfWeek(String dayOfWeek);
}
