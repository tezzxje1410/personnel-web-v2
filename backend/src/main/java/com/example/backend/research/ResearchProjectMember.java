package com.example.backend.research;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;
import jakarta.persistence.EmbeddedId;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import java.io.Serializable;

@Entity
@Table(name = "research_project_member")
public class ResearchProjectMember {

	@Embeddable
	public static class MemberId implements Serializable {
		@Column(name = "projectid")
		private Long projectId;

		@Column(name = "lecturerid")
		private Long lecturerId;

		protected MemberId() {}

		public MemberId(Long projectId, Long lecturerId) {
			this.projectId  = projectId;
			this.lecturerId = lecturerId;
		}

		public Long getProjectId()  { return projectId; }
		public Long getLecturerId() { return lecturerId; }
	}

	@EmbeddedId
	private MemberId id;

	/** LEAD | CO_INVESTIGATOR | MEMBER */
	@Column(name = "memberrole", length = 50)
	private String memberRole;

	protected ResearchProjectMember() {}

	public ResearchProjectMember(Long projectId, Long lecturerId, String memberRole) {
		this.id         = new MemberId(projectId, lecturerId);
		this.memberRole = memberRole;
	}

	public MemberId getId()        { return id; }
	public String   getMemberRole(){ return memberRole; }
}
