package com.example.backend.shift;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import java.util.List;

public interface ServiceStaffRepository extends JpaRepository<ServiceStaff, Long> {

	/** Join service_staff with person to get full name + shift info. */
	@Query("""
		SELECT new com.example.backend.shift.StaffShiftResponse(
			s.staffId,
			p.firstName,
			p.lastName,
			s.staffType,
			s.assignedShift,
			s.certification,
			p.employmentStatus
		)
		FROM ServiceStaff s
		JOIN com.example.backend.teaching.Person p ON p.personId = s.staffId
		ORDER BY s.assignedShift, p.lastName
	""")
	List<StaffShiftResponse> findAllWithPersonDetails();

	@Query("""
		SELECT new com.example.backend.shift.StaffShiftResponse(
			s.staffId,
			p.firstName,
			p.lastName,
			s.staffType,
			s.assignedShift,
			s.certification,
			p.employmentStatus
		)
		FROM ServiceStaff s
		JOIN com.example.backend.teaching.Person p ON p.personId = s.staffId
		WHERE s.staffId = :staffId
	""")
	StaffShiftResponse findByStaffId(Long staffId);
}
