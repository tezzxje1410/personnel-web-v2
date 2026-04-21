package com.example.backend.schedule;

public record WorkingScheduleResponse(
		Long scheduleId,
		Long personId,
		String dayOfWeek,
		String startTime,
		String endTime,
		String shiftType,
		String location
) {
	public static WorkingScheduleResponse from(WorkingSchedule s) {
		return new WorkingScheduleResponse(
				s.getScheduleId(), s.getPersonId(), s.getDayOfWeek(),
				s.getStartTime(), s.getEndTime(), s.getShiftType(), s.getLocation());
	}
}
