import { Calendar, GraduationCap, BookOpen, Loader2, Send, ClipboardList, CheckCircle, XCircle, Clock, User, Mail, Phone, MapPin, Briefcase, DollarSign, CalendarDays } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  getTeachingAssignmentsByLecturer, getDegreesByPerson,
  getScheduleRequestsByPerson, submitScheduleRequest,
  getDegreeRequestsByPerson, submitDegreeRequest,
  getPersonnelById,
} from '../../api/personnelApi';
import type { TeachingAssignment, DegreeQualification, ScheduleChangeRequest, DegreeUpdateRequest } from '../../api/roleTypes';
import type { Personnel } from '../personnel-data';

// Lecturer personId in the `person` table — matches the seed (lecturerid = personid)
const MY_PERSON_ID = 11; // Richard Hernandez — Computer Science

function roleStyle(role: string): string {
  switch (role) {
    case 'Lead Lecturer':      return 'bg-indigo-500/15 text-indigo-400 border-indigo-400/40';
    case 'Teaching Assistant': return 'bg-violet-500/20 text-violet-300 border-violet-400/60';
    case 'Co-Lecturer':        return 'bg-teal-500/15 text-teal-400 border-teal-400/40';
    default:                   return 'bg-amber-500/15 text-amber-400 border-amber-400/40';
  }
}

function StatusPill({ status }: { status: 'PENDING' | 'APPROVED' | 'REJECTED' }) {
  const map = {
    PENDING:  { cls: 'bg-amber-500/15 text-amber-400 border-amber-400/40',  icon: <Clock className="w-3 h-3" /> },
    APPROVED: { cls: 'bg-green-500/15 text-green-400 border-green-400/40',  icon: <CheckCircle className="w-3 h-3" /> },
    REJECTED: { cls: 'bg-red-500/15 text-red-400 border-red-400/40',        icon: <XCircle className="w-3 h-3" /> },
  };
  const { cls, icon } = map[status];
  return (
    <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold border ${cls}`}>
      {icon}{status}
    </span>
  );
}

export function LecturerSidebarItems({ currentView, onNavigate }: { currentView: string; onNavigate: (v: string) => void }) {
  const items = [
    { id: 'profile',    icon: <User className="w-5 h-5" />,         label: 'My Profile' },
    { id: 'schedule',   icon: <Calendar className="w-5 h-5" />,      label: 'Teaching Schedule' },
    { id: 'degree',     icon: <GraduationCap className="w-5 h-5" />, label: 'Degrees & Research' },
    { id: 'sched-req',  icon: <ClipboardList className="w-5 h-5" />, label: 'Request Schedule Change' },
    { id: 'degree-req', icon: <Send className="w-5 h-5" />,          label: 'Request Degree Update' },
  ];
  return (
    <>
      {items.map(item => (
        <button
          key={item.id}
          onClick={() => onNavigate(item.id)}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
            currentView === item.id
              ? 'bg-primary text-primary-foreground shadow-lg'
              : 'text-foreground hover:bg-muted'
          }`}
        >
          {item.icon}
          <span className="font-medium">{item.label}</span>
        </button>
      ))}
    </>
  );
}

// ── Teaching Schedule ────────────────────────────────────────────────────────
export function LecturerScheduleView() {
  const [assignments, setAssignments] = useState<TeachingAssignment[]>([]);
  const [loading, setLoading]         = useState(true);
  const [error, setError]             = useState<string | null>(null);

  useEffect(() => {
    getTeachingAssignmentsByLecturer(MY_PERSON_ID)
      .then(setAssignments)
      .catch(() => setError('Could not load schedule from backend.'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="flex-1 overflow-auto">
      <div className="max-w-7xl mx-auto p-8">
        <div className="border-l-4 border-primary pl-6 mb-8">
          <h1 className="text-5xl tracking-tight mb-2">Teaching Schedule</h1>
          <p className="text-muted-foreground">Academic Year 2025 — Live from database</p>
        </div>
        {loading && <div className="flex items-center gap-3 text-muted-foreground p-8"><Loader2 className="w-5 h-5 animate-spin" />Loading schedule...</div>}
        {error   && <div className="p-4 rounded-lg bg-destructive/10 text-destructive border border-destructive/30 mb-6">{error}</div>}
        {!loading && !error && (
          <>
            {assignments.length === 0
              ? <div className="text-center py-16 text-muted-foreground">No teaching assignments found.</div>
              : (
                <div className="bg-card border border-border rounded-lg overflow-hidden">
                  <div className="p-5 border-b border-border bg-primary/5">
                    <h3 className="text-xl font-display">Assigned Courses</h3>
                  </div>
                  {assignments.map((a, i) => (
                    <div key={a.assignmentId} className={`flex items-center gap-4 p-4 border-b border-border hover:bg-muted/50 transition-colors ${i % 2 === 0 ? '' : 'bg-muted/20'}`}>
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <BookOpen className="w-5 h-5 text-primary" />
                      </div>
                      <div className="flex-1">
                        <div className="font-medium">{a.courseName}</div>
                        <div className="text-sm text-muted-foreground">{a.courseCode} • {a.credits} credits</div>
                      </div>
                      <div className="text-right">
                        <div className="font-medium text-sm">{a.semester} {a.academicYear}</div>
                      </div>
                      <span className={`px-2.5 py-1 rounded-full text-xs font-bold flex-shrink-0 border ${roleStyle(a.teachingRole)}`}>
                        {a.teachingRole}
                      </span>
                    </div>
                  ))}
                </div>
              )
            }
          </>
        )}
      </div>
    </div>
  );
}

// ── Degrees & Research ───────────────────────────────────────────────────────
export function LecturerDegreeView() {
  const [degrees, setDegrees] = useState<DegreeQualification[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState<string | null>(null);

  useEffect(() => {
    getDegreesByPerson(MY_PERSON_ID)
      .then(setDegrees)
      .catch(() => setError('Could not load degree data from backend.'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="flex-1 overflow-auto">
      <div className="max-w-4xl mx-auto p-8">
        <div className="border-l-4 border-primary pl-6 mb-8">
          <h1 className="text-5xl tracking-tight mb-2">Degrees & Research</h1>
          <p className="text-muted-foreground">Academic qualifications — Live from database</p>
        </div>
        {loading && <div className="flex items-center gap-3 text-muted-foreground p-8"><Loader2 className="w-5 h-5 animate-spin" />Loading qualifications...</div>}
        {error   && <div className="p-4 rounded-lg bg-destructive/10 text-destructive border border-destructive/30 mb-6">{error}</div>}
        {!loading && !error && (
          <>
            {degrees.length === 0
              ? <div className="text-center py-16 text-muted-foreground">No degree records found.</div>
              : (
                <div className="space-y-4">
                  {degrees.map((d, i) => (
                    <div key={d.qualificationId} className="bg-card border border-border rounded-lg p-6 hover:shadow-md transition-shadow">
                      <div className="flex items-start gap-4">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0 ${i === 0 ? 'bg-primary' : 'bg-secondary'}`}>
                          {d.degreeTitle.split(' ')[0].replace('.', '')}
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-lg">{d.degreeTitle}</h3>
                          <p className="text-muted-foreground">{d.institutionName}</p>
                          <p className="text-sm text-muted-foreground mt-1">Awarded {d.yearObtained}</p>
                        </div>
                        <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-semibold">{d.yearObtained}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )
            }
          </>
        )}
      </div>
    </div>
  );
}

// ── Request Schedule Change ──────────────────────────────────────────────────
export function LecturerScheduleRequestView({ assignments }: { assignments?: TeachingAssignment[] }) {
  const [requests, setRequests]           = useState<ScheduleChangeRequest[]>([]);
  const [loadingReqs, setLoadingReqs]     = useState(true);
  const [submitting, setSubmitting]       = useState(false);
  const [submitMsg, setSubmitMsg]         = useState<{ ok: boolean; text: string } | null>(null);
  const [form, setForm] = useState({
    courseName: '', currentSemester: '', requestedSemester: '',
    requestedTimeSlot: '', reason: '',
  });

  useEffect(() => {
    getScheduleRequestsByPerson(MY_PERSON_ID)
      .then(setRequests)
      .catch(() => {})
      .finally(() => setLoadingReqs(false));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.courseName || !form.reason) return;
    setSubmitting(true);
    setSubmitMsg(null);
    try {
      const created = await submitScheduleRequest({
        personId: MY_PERSON_ID,
        assignmentId: null,
        ...form,
      });
      setRequests(prev => [created, ...prev]);
      setForm({ courseName: '', currentSemester: '', requestedSemester: '', requestedTimeSlot: '', reason: '' });
      setSubmitMsg({ ok: true, text: 'Request submitted! Waiting for Head of Department review.' });
    } catch {
      setSubmitMsg({ ok: false, text: 'Failed to submit request. Please try again.' });
    } finally {
      setSubmitting(false);
    }
  };

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value }));

  return (
    <div className="flex-1 overflow-auto">
      <div className="max-w-4xl mx-auto p-8">
        <div className="border-l-4 border-primary pl-6 mb-8">
          <h1 className="text-5xl tracking-tight mb-2">Request Schedule Change</h1>
          <p className="text-muted-foreground">Submit a request to change your teaching schedule. Head of Department will review it.</p>
        </div>

        {/* Form */}
        <div className="bg-card border border-border rounded-xl p-8 mb-10 shadow-sm">
          <h2 className="text-2xl font-display mb-6 pb-3 border-b-2 border-primary">New Request</h2>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold mb-1.5">Course Name <span className="text-destructive">*</span></label>
              <input value={form.courseName} onChange={set('courseName')} required
                placeholder="e.g. Introduction to Programming"
                className="w-full px-4 py-2.5 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring text-sm" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold mb-1.5">Current Semester</label>
                <input value={form.currentSemester} onChange={set('currentSemester')}
                  placeholder="e.g. Fall 2025"
                  className="w-full px-4 py-2.5 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring text-sm" />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1.5">Requested Semester</label>
                <input value={form.requestedSemester} onChange={set('requestedSemester')}
                  placeholder="e.g. Spring 2026"
                  className="w-full px-4 py-2.5 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring text-sm" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1.5">Requested Time Slot</label>
              <input value={form.requestedTimeSlot} onChange={set('requestedTimeSlot')}
                placeholder="e.g. Mon/Wed 9:00–11:00 AM"
                className="w-full px-4 py-2.5 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring text-sm" />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1.5">Reason <span className="text-destructive">*</span></label>
              <textarea value={form.reason} onChange={set('reason')} required rows={3}
                placeholder="Explain why you need this schedule change..."
                className="w-full px-4 py-2.5 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring text-sm resize-none" />
            </div>
            {submitMsg && (
              <div className={`p-3 rounded-lg text-sm border ${submitMsg.ok ? 'bg-green-500/10 text-green-400 border-green-400/30' : 'bg-destructive/10 text-destructive border-destructive/30'}`}>
                {submitMsg.text}
              </div>
            )}
            <button type="submit" disabled={submitting}
              className="flex items-center gap-2 px-6 py-2.5 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors disabled:opacity-50">
              {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
              {submitting ? 'Submitting...' : 'Submit Request'}
            </button>
          </form>
        </div>

        {/* Request History */}
        <div>
          <h2 className="text-2xl font-display mb-4">My Requests</h2>
          {loadingReqs
            ? <div className="flex items-center gap-2 text-muted-foreground"><Loader2 className="w-4 h-4 animate-spin" />Loading...</div>
            : requests.length === 0
              ? <p className="text-muted-foreground text-sm py-8 text-center">No requests submitted yet.</p>
              : (
                <div className="space-y-4">
                  {requests.map(r => (
                    <div key={r.requestId} className="bg-card border border-border rounded-lg p-5 hover:shadow-sm transition-shadow">
                      <div className="flex items-start justify-between gap-4 mb-3">
                        <div>
                          <div className="font-semibold">{r.courseName}</div>
                          <div className="text-xs text-muted-foreground mt-0.5">
                            {r.currentSemester} → {r.requestedSemester}
                            {r.requestedTimeSlot && ` • ${r.requestedTimeSlot}`}
                          </div>
                        </div>
                        <StatusPill status={r.status} />
                      </div>
                      <p className="text-sm text-muted-foreground">{r.reason}</p>
                      {r.reviewerNote && (
                        <div className="mt-3 p-3 bg-muted/50 rounded-lg text-sm">
                          <span className="font-semibold">Reviewer note:</span> {r.reviewerNote}
                        </div>
                      )}
                      <div className="text-xs text-muted-foreground mt-2">
                        Submitted: {new Date(r.createdAt).toLocaleDateString('en-GB')}
                      </div>
                    </div>
                  ))}
                </div>
              )
          }
        </div>
      </div>
    </div>
  );
}

// ── Request Degree / Research Update ────────────────────────────────────────
export function LecturerDegreeRequestView() {
  const [requests, setRequests]       = useState<DegreeUpdateRequest[]>([]);
  const [loadingReqs, setLoadingReqs] = useState(true);
  const [submitting, setSubmitting]   = useState(false);
  const [submitMsg, setSubmitMsg]     = useState<{ ok: boolean; text: string } | null>(null);
  const [reqType, setReqType]         = useState<'ADD_DEGREE' | 'UPDATE_RESEARCH'>('ADD_DEGREE');
  const [form, setForm] = useState({
    degreeTitle: '', institutionName: '', yearObtained: '',
    researchTitle: '', researchDescription: '', publicationUrl: '',
  });

  useEffect(() => {
    getDegreeRequestsByPerson(MY_PERSON_ID)
      .then(setRequests)
      .catch(() => {})
      .finally(() => setLoadingReqs(false));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitMsg(null);
    try {
      const created = await submitDegreeRequest({
        personId: MY_PERSON_ID,
        requestType: reqType,
        degreeTitle:         reqType === 'ADD_DEGREE'      ? form.degreeTitle         : undefined,
        institutionName:     reqType === 'ADD_DEGREE'      ? form.institutionName     : undefined,
        yearObtained:        reqType === 'ADD_DEGREE' && form.yearObtained ? Number(form.yearObtained) : undefined,
        researchTitle:       reqType === 'UPDATE_RESEARCH' ? form.researchTitle       : undefined,
        researchDescription: reqType === 'UPDATE_RESEARCH' ? form.researchDescription : undefined,
        publicationUrl:      reqType === 'UPDATE_RESEARCH' ? form.publicationUrl      : undefined,
      });
      setRequests(prev => [created, ...prev]);
      setForm({ degreeTitle: '', institutionName: '', yearObtained: '', researchTitle: '', researchDescription: '', publicationUrl: '' });
      setSubmitMsg({ ok: true, text: 'Request submitted! Waiting for Head of Department review.' });
    } catch {
      setSubmitMsg({ ok: false, text: 'Failed to submit request. Please try again.' });
    } finally {
      setSubmitting(false);
    }
  };

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value }));

  return (
    <div className="flex-1 overflow-auto">
      <div className="max-w-4xl mx-auto p-8">
        <div className="border-l-4 border-primary pl-6 mb-8">
          <h1 className="text-5xl tracking-tight mb-2">Request Degree & Research Update</h1>
          <p className="text-muted-foreground">Submit a request to update your academic profile. Head of Department will review it.</p>
        </div>

        {/* Form */}
        <div className="bg-card border border-border rounded-xl p-8 mb-10 shadow-sm">
          <h2 className="text-2xl font-display mb-6 pb-3 border-b-2 border-primary">New Request</h2>
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Type picker */}
            <div>
              <label className="block text-sm font-semibold mb-2">Request Type</label>
              <div className="flex gap-3">
                {(['ADD_DEGREE', 'UPDATE_RESEARCH'] as const).map(t => (
                  <button key={t} type="button"
                    onClick={() => setReqType(t)}
                    className={`flex-1 py-2.5 px-4 rounded-lg border text-sm font-semibold transition-colors ${
                      reqType === t
                        ? 'bg-primary text-primary-foreground border-primary'
                        : 'border-border text-muted-foreground hover:bg-muted'
                    }`}>
                    {t === 'ADD_DEGREE' ? '🎓 Add Degree' : '🔬 Add Research'}
                  </button>
                ))}
              </div>
            </div>

            {reqType === 'ADD_DEGREE' && (
              <>
                <div>
                  <label className="block text-sm font-semibold mb-1.5">Degree Title <span className="text-destructive">*</span></label>
                  <input value={form.degreeTitle} onChange={set('degreeTitle')} required
                    placeholder="e.g. Ph.D. Computer Science"
                    className="w-full px-4 py-2.5 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring text-sm" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold mb-1.5">Institution</label>
                    <input value={form.institutionName} onChange={set('institutionName')}
                      placeholder="e.g. MIT"
                      className="w-full px-4 py-2.5 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring text-sm" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-1.5">Year Obtained</label>
                    <input value={form.yearObtained} onChange={set('yearObtained')} type="number" min="1950" max="2030"
                      placeholder="e.g. 2020"
                      className="w-full px-4 py-2.5 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring text-sm" />
                  </div>
                </div>
              </>
            )}

            {reqType === 'UPDATE_RESEARCH' && (
              <>
                <div>
                  <label className="block text-sm font-semibold mb-1.5">Research Title <span className="text-destructive">*</span></label>
                  <input value={form.researchTitle} onChange={set('researchTitle')} required
                    placeholder="e.g. Deep Learning for NLP"
                    className="w-full px-4 py-2.5 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring text-sm" />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1.5">Description</label>
                  <textarea value={form.researchDescription} onChange={set('researchDescription')} rows={3}
                    placeholder="Brief description of your research..."
                    className="w-full px-4 py-2.5 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring text-sm resize-none" />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1.5">Publication URL</label>
                  <input value={form.publicationUrl} onChange={set('publicationUrl')} type="url"
                    placeholder="https://doi.org/..."
                    className="w-full px-4 py-2.5 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring text-sm" />
                </div>
              </>
            )}

            {submitMsg && (
              <div className={`p-3 rounded-lg text-sm border ${submitMsg.ok ? 'bg-green-500/10 text-green-400 border-green-400/30' : 'bg-destructive/10 text-destructive border-destructive/30'}`}>
                {submitMsg.text}
              </div>
            )}
            <button type="submit" disabled={submitting}
              className="flex items-center gap-2 px-6 py-2.5 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors disabled:opacity-50">
              {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
              {submitting ? 'Submitting...' : 'Submit Request'}
            </button>
          </form>
        </div>

        {/* Request History */}
        <div>
          <h2 className="text-2xl font-display mb-4">My Requests</h2>
          {loadingReqs
            ? <div className="flex items-center gap-2 text-muted-foreground"><Loader2 className="w-4 h-4 animate-spin" />Loading...</div>
            : requests.length === 0
              ? <p className="text-muted-foreground text-sm py-8 text-center">No requests submitted yet.</p>
              : (
                <div className="space-y-4">
                  {requests.map(r => (
                    <div key={r.requestId} className="bg-card border border-border rounded-lg p-5 hover:shadow-sm transition-shadow">
                      <div className="flex items-start justify-between gap-4 mb-2">
                        <div>
                          <span className={`inline-block px-2 py-0.5 rounded text-xs font-bold mb-1.5 ${r.requestType === 'ADD_DEGREE' ? 'bg-primary/10 text-primary' : 'bg-secondary/10 text-secondary'}`}>
                            {r.requestType === 'ADD_DEGREE' ? '🎓 Degree' : '🔬 Research'}
                          </span>
                          <div className="font-semibold">{r.degreeTitle ?? r.researchTitle}</div>
                          {r.institutionName && <div className="text-xs text-muted-foreground">{r.institutionName} {r.yearObtained ? `(${r.yearObtained})` : ''}</div>}
                          {r.researchDescription && <div className="text-xs text-muted-foreground mt-1">{r.researchDescription}</div>}
                        </div>
                        <StatusPill status={r.status} />
                      </div>
                      {r.reviewerNote && (
                        <div className="mt-3 p-3 bg-muted/50 rounded-lg text-sm">
                          <span className="font-semibold">Reviewer note:</span> {r.reviewerNote}
                        </div>
                      )}
                      <div className="text-xs text-muted-foreground mt-2">
                        Submitted: {new Date(r.createdAt).toLocaleDateString('en-GB')}
                      </div>
                    </div>
                  ))}
                </div>
              )
          }
        </div>
      </div>
    </div>
  );
}

// ── My Profile ───────────────────────────────────────────────────────────────
function fmtDate(d: string | null | undefined) {
  if (!d) return '—';
  const [y, m, day] = String(d).split('-');
  return `${day}/${m}/${y}`;
}

function fmtSalary(s: number | null | undefined) {
  if (s == null) return '—';
  return `$${s.toLocaleString()}`;
}

const STATUS_STYLE: Record<string, string> = {
  'Active':   'bg-green-500/15 text-green-400 border-green-400/40',
  'On Leave': 'bg-amber-500/15 text-amber-400 border-amber-400/40',
  'Retired':  'bg-muted text-muted-foreground border-border',
  'Inactive': 'bg-muted text-muted-foreground border-border',
};

export function LecturerProfileView() {
  const [profile, setProfile] = useState<Personnel | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState<string | null>(null);

  useEffect(() => {
    getPersonnelById(MY_PERSON_ID)
      .then(setProfile)
      .catch(() => setError('Could not load your profile from the server.'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="flex-1 overflow-auto">
      <div className="max-w-3xl mx-auto p-8">
        <div className="border-l-4 border-primary pl-6 mb-10">
          <h1 className="text-5xl tracking-tight mb-2">My Profile</h1>
          <p className="text-muted-foreground">Your personnel record on file</p>
        </div>

        {loading && (
          <div className="flex items-center gap-3 text-muted-foreground p-8">
            <Loader2 className="w-5 h-5 animate-spin" />
            Loading profile...
          </div>
        )}
        {error && (
          <div className="p-4 rounded-lg bg-destructive/10 text-destructive border border-destructive/30">{error}</div>
        )}

        {profile && (
          <div className="space-y-6">
            {/* Header card */}
            <div className="bg-card border border-border rounded-xl p-8 flex items-center gap-6">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-2xl font-bold text-white flex-shrink-0 shadow-lg">
                {profile.firstName[0]}{profile.lastName[0]}
              </div>
              <div className="flex-1 min-w-0">
                <h2 className="text-3xl font-display mb-1">{profile.firstName} {profile.lastName}</h2>
                <p className="text-muted-foreground text-lg">{profile.position ?? '—'}</p>
                <p className="text-sm text-muted-foreground">{profile.department ?? '—'}</p>
              </div>
              <span className={`inline-flex items-center px-3 py-1.5 rounded-full text-sm font-semibold border flex-shrink-0 ${STATUS_STYLE[profile.status] ?? STATUS_STYLE['Inactive']}`}>
                {profile.status}
              </span>
            </div>

            {/* Detail grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { icon: <Mail className="w-5 h-5 text-primary" />,        label: 'Email',           value: profile.email },
                { icon: <Phone className="w-5 h-5 text-primary" />,       label: 'Phone',           value: profile.phone },
                { icon: <Briefcase className="w-5 h-5 text-primary" />,   label: 'Employment Type', value: profile.employmentType ?? '—' },
                { icon: <DollarSign className="w-5 h-5 text-primary" />,  label: 'Salary',          value: fmtSalary(profile.salary) },
                { icon: <CalendarDays className="w-5 h-5 text-primary" />,label: 'Hire Date',       value: fmtDate(profile.hireDate) },
                { icon: <MapPin className="w-5 h-5 text-primary" />,      label: 'Office Location', value: profile.officeLocation ?? '—' },
              ].map(({ icon, label, value }) => (
                <div key={label} className="bg-card border border-border rounded-lg p-5 flex items-center gap-4 hover:shadow-sm transition-shadow">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    {icon}
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs text-muted-foreground mb-0.5">{label}</div>
                    <div className="font-medium truncate">{value}</div>
                  </div>
                </div>
              ))}
            </div>

            <p className="text-xs text-muted-foreground text-center pt-2">
              ID: {profile.id} · To update your information, submit a request through the appropriate form.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

