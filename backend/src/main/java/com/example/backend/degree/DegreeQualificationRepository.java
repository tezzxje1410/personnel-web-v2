package com.example.backend.degree;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface DegreeQualificationRepository extends JpaRepository<DegreeQualification, Long> {
	List<DegreeQualification> findByPersonIdOrderByYearObtainedDesc(Long personId);
}
