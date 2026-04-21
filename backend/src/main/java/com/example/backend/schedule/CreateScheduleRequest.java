package com.example.backend.schedule;

public record CreateScheduleRequest(
		Long personId,
		String dayOfWeek,
		String startTime,
		String endTime,
		String shiftType,
		String location
) {}
