package com.example.backend.research;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ResearchProjectRepository extends JpaRepository<ResearchProject, Long> {
	List<ResearchProject> findByStatus(String status);
}
