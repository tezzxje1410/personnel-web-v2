package com.example.backend.schedule;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "working_schedule")
public class WorkingSchedule {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "scheduleid")
	private Long scheduleId;

	@Column(name = "personid", nullable = false)
	private Long personId;

	/** MONDAY | TUESDAY | ... | SUNDAY */
	@Column(name = "dayofweek", nullable = false, length = 20)
	private String dayOfWeek;

	@Column(name = "starttime", nullable = false, length = 10)
	private String startTime;

	@Column(name = "endtime", nullable = false, length = 10)
	private String endTime;

	/** MORNING | AFTERNOON | EVENING */
	@Column(name = "shifttype", length = 50)
	private String shiftType;

	@Column(name = "location", length = 200)
	private String location;

	protected WorkingSchedule() {}

	public WorkingSchedule(Long personId, String dayOfWeek,
			String startTime, String endTime, String shiftType, String location) {
		this.personId  = personId;
		this.dayOfWeek   = dayOfWeek;
		this.startTime   = startTime;
		this.endTime     = endTime;
		this.shiftType   = shiftType;
		this.location    = location;
	}

	public Long   getScheduleId() { return scheduleId; }
	public Long   getPersonId()   { return personId; }
	public String getDayOfWeek()  { return dayOfWeek; }
	public String getStartTime()  { return startTime; }
	public String getEndTime()    { return endTime; }
	public String getShiftType()  { return shiftType; }
	public String getLocation()   { return location; }
}
