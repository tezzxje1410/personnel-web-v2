import { Personnel } from '../personnel-data';
import { Users, BarChart3, BookOpen, ClipboardList, Loader2, CheckCircle, XCircle, Clock, Send, GraduationCap } from 'lucide-react';
import { useEffect, useState } from 'react';
import { getTeachingAssignments, getScheduleRequests, approveScheduleRequest, rejectScheduleRequest, getDegreeRequests, approveDegreeRequest, rejectDegreeRequest } from '../../api/personnelApi';
import type { TeachingAssignment, ScheduleChangeRequest, DegreeUpdateRequest } from '../../api/roleTypes';

// Helper: vivid colour per teaching role
function roleStyle(role: string): string {
  switch (role) {
    case 'Lead Lecturer':      return 'bg-indigo-500/15 text-indigo-400 border-indigo-400/40';
    case 'Teaching Assistant': return 'bg-violet-500/20 text-violet-300 border-violet-400/60 shadow-[0_0_6px_rgba(167,139,250,0.35)]';
    case 'Co-Lecturer':        return 'bg-teal-500/15 text-teal-400 border-teal-400/40';
    default:                   return 'bg-amber-500/15 text-amber-400 border-amber-400/40';
  }
}

export function HeadSidebarItems({ currentView, onNavigate }: { currentView: string; onNavigate: (v: string) => void }) {
  const items = [
    { id: 'assign', icon: <ClipboardList className="w-5 h-5" />, label: 'Teaching Assignments' },
    { id: 'report', icon: <BarChart3 className="w-5 h-5" />, label: 'Department Report' },
    { id: 'staff', icon: <Users className="w-5 h-5" />, label: 'Staff Directory' },
    { id: 'sched-req', icon: <Clock className="w-5 h-5" />, label: 'Schedule Requests' },
    { id: 'deg-req', icon: <GraduationCap className="w-5 h-5" />, label: 'Degree Requests' },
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

export function HeadAssignView() {
  const [assignments, setAssignments] = useState<TeachingAssignment[]>([]);
  const [loading, setLoading]         = useState(true);
  const [error, setError]             = useState<string | null>(null);

  useEffect(() => {
    getTeachingAssignments()
      .then(setAssignments)
      .catch(() => setError('Could not load teaching assignments from backend.'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="flex-1 overflow-auto">
      <div className="max-w-7xl mx-auto p-8">
        <div className="border-l-4 border-primary pl-6 mb-8">
          <h1 className="text-5xl tracking-tight mb-2">Teaching Assignments</h1>
          <p className="text-muted-foreground">Academic Year 2025 — Live from database</p>
        </div>

        {loading && (
          <div className="flex items-center gap-3 text-muted-foreground p-8">
            <Loader2 className="w-5 h-5 animate-spin" />
            Loading assignments...
          </div>
        )}
        {error && (
          <div className="p-4 rounded-lg bg-destructive/10 text-destructive border border-destructive/30 mb-6">{error}</div>
        )}

        {!loading && !error && (
          <div className="bg-card border border-border rounded-lg overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b-2 border-primary bg-primary/5">
                  <th className="text-left p-4 font-semibold">Course</th>
                  <th className="text-left p-4 font-semibold">Lecturer</th>
                  <th className="text-left p-4 font-semibold">Role</th>
                  <th className="text-left p-4 font-semibold">Semester</th>
                  <th className="text-left p-4 font-semibold">Year</th>
                  <th className="text-left p-4 font-semibold">Credits</th>
                </tr>
              </thead>
              <tbody>
                {assignments.map((a, i) => (
                  <tr key={a.assignmentId} className={`border-b border-border hover:bg-muted/50 transition-colors ${i % 2 === 0 ? '' : 'bg-muted/20'}`}>
                    <td className="p-4 font-medium">
                      <div className="flex items-center gap-2">
                        <BookOpen className="w-4 h-4 text-primary flex-shrink-0" />
                        <div>
                          <div>{a.courseName}</div>
                          <div className="text-xs text-muted-foreground">{a.courseCode}</div>
                        </div>
                      </div>
                    </td>
                    <td className="p-4 text-muted-foreground">{a.lecturerFirstName} {a.lecturerLastName}</td>
                    <td className="p-4">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-bold border ${roleStyle(a.teachingRole)}`}>
                        {a.teachingRole}
                      </span>
                    </td>
                    <td className="p-4 text-muted-foreground">{a.semester}</td>
                    <td className="p-4 font-medium">{a.academicYear}</td>
                    <td className="p-4 text-center">{a.credits}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export function HeadReportView({ personnel }: { personnel: Personnel[] }) {
  const [assignments, setAssignments] = useState<TeachingAssignment[]>([]);

  useEffect(() => {
    getTeachingAssignments().then(setAssignments).catch(() => {});
  }, []);

  const dept = 'Computer Science';
  const deptPersonnel = personnel.filter(p => p.department === dept);
  const byPosition = deptPersonnel.reduce((acc, p) => {
    acc[p.position] = (acc[p.position] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  return (
    <div className="flex-1 overflow-auto">
      <div className="max-w-7xl mx-auto p-8">
        <div className="border-l-4 border-primary pl-6 mb-8">
          <h1 className="text-5xl tracking-tight mb-2">Department Report</h1>
          <p className="text-muted-foreground">Department of Computer Science — Current Status</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
          {[
            { label: 'Total Staff', value: deptPersonnel.length, cls: 'bg-primary/10 text-primary' },
            { label: 'Active', value: deptPersonnel.filter(p => p.status === 'Active').length, cls: 'bg-green-100 text-green-700' },
            { label: 'On Leave', value: deptPersonnel.filter(p => p.status === 'On Leave').length, cls: 'bg-yellow-100 text-yellow-700' },
            { label: 'Courses Assigned', value: assignments.length, cls: 'bg-sky-500/20 text-sky-400 ring-1 ring-sky-400/30' },
          ].map(s => (
            <div key={s.label} className={`rounded-lg p-5 text-center ${s.cls}`}>
              <div className="text-4xl font-display font-bold mb-1">{s.value}</div>
              <div className="text-sm font-medium">{s.label}</div>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-card border border-border rounded-lg p-6">
            <h3 className="text-2xl mb-4 pb-2 border-b-2 border-primary">Breakdown by Position</h3>
            <div className="space-y-4">
              {Object.entries(byPosition).sort(([,a],[,b]) => b-a).map(([pos, count]) => (
                <div key={pos}>
                  <div className="flex justify-between text-sm mb-1"><span>{pos}</span><span className="font-semibold text-primary">{count}</span></div>
                  <div className="h-2 bg-muted rounded-full">
                    <div className="h-full bg-gradient-to-r from-primary to-secondary rounded-full" style={{ width: `${(count / deptPersonnel.length) * 100}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-card border border-border rounded-lg p-6">
            <h3 className="text-2xl mb-4 pb-2 border-b-2 border-primary">CS Department Staff</h3>
            <div className="space-y-3 max-h-80 overflow-y-auto">
              {deptPersonnel.length === 0
                ? <p className="text-muted-foreground text-sm text-center py-8">No data available</p>
                : deptPersonnel.map(p => (
                  <div key={p.id} className="flex items-center gap-3 p-2 rounded hover:bg-muted/50">
                    <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold text-sm flex-shrink-0">{p.firstName[0]}{p.lastName[0]}</div>
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-sm truncate">{p.firstName} {p.lastName}</div>
                      <div className="text-xs text-muted-foreground">{p.position}</div>
                    </div>
                    <span className={`px-2 py-0.5 rounded text-xs font-semibold flex-shrink-0 ${p.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>{p.status}</span>
                  </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function HeadStaffView({ personnel }: { personnel: Personnel[] }) {
  const deptPersonnel = personnel.filter(p => p.department === 'Computer Science');
  return (
    <div className="flex-1 overflow-auto">
      <div className="max-w-7xl mx-auto p-8">
        <div className="border-l-4 border-primary pl-6 mb-8">
          <h1 className="text-5xl tracking-tight mb-2">Staff Directory</h1>
          <p className="text-muted-foreground">Read-only — {deptPersonnel.length} members</p>
        </div>
        <div className="bg-card border border-border rounded-lg overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b-2 border-primary bg-primary/5">
                <th className="text-left p-4 font-semibold">Full Name</th>
                <th className="text-left p-4 font-semibold">Position</th>
                <th className="text-left p-4 font-semibold">Email</th>
                <th className="text-left p-4 font-semibold">Contract</th>
                <th className="text-left p-4 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody>
              {deptPersonnel.map((p, i) => (
                <tr key={p.id} className={`border-b border-border hover:bg-muted/50 transition-colors ${i % 2 === 0 ? '' : 'bg-muted/20'}`}>
                  <td className="p-4 font-medium">{p.firstName} {p.lastName}</td>
                  <td className="p-4 text-muted-foreground">{p.position}</td>
                  <td className="p-4 text-muted-foreground">{p.email}</td>
                  <td className="p-4"><span className="px-2 py-1 rounded bg-secondary/20 text-xs font-semibold">{p.employmentType}</span></td>
                  <td className="p-4"><span className={`px-2 py-1 rounded text-xs font-semibold ${p.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>{p.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ── Status pill ──────────────────────────────────────────────────────────────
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

// ── Head: Review Schedule Change Requests ────────────────────────────────────
// The HEAD_PERSON_ID matches the AuthContext 'head.dept' account
const HEAD_PERSON_ID = 10; // Ethan Kim — Department Chair, Computer Science

export function HeadScheduleRequestsView() {
  const [requests, setRequests] = useState<ScheduleChangeRequest[]>([]);
  const [loading, setLoading]   = useState(true);
  const [note, setNote]         = useState<Record<number, string>>({});
  const [acting, setActing]     = useState<number | null>(null);

  useEffect(() => {
    getScheduleRequests().then(setRequests).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const act = async (id: number, action: 'approve' | 'reject') => {
    setActing(id);
    try {
      const fn = action === 'approve' ? approveScheduleRequest : rejectScheduleRequest;
      const updated = await fn(id, HEAD_PERSON_ID, note[id] ?? '');
      setRequests(prev => prev.map(r => r.requestId === id ? updated : r));
    } catch { /* ignore */ } finally { setActing(null); }
  };

  const pending   = requests.filter(r => r.status === 'PENDING');
  const reviewed  = requests.filter(r => r.status !== 'PENDING');

  return (
    <div className="flex-1 overflow-auto">
      <div className="max-w-5xl mx-auto p-8">
        <div className="border-l-4 border-primary pl-6 mb-8">
          <h1 className="text-5xl tracking-tight mb-2">Schedule Change Requests</h1>
          <p className="text-muted-foreground">Review and respond to lecturer schedule change requests</p>
        </div>

        {loading && <div className="flex items-center gap-2 text-muted-foreground p-8"><Loader2 className="w-5 h-5 animate-spin" />Loading requests...</div>}

        {!loading && (
          <>
            {/* Pending */}
            <h2 className="text-2xl font-display mb-4">Pending ({pending.length})</h2>
            {pending.length === 0
              ? <p className="text-muted-foreground text-sm mb-8 py-6 text-center bg-card border border-border rounded-lg">No pending requests 🎉</p>
              : (
                <div className="space-y-5 mb-10">
                  {pending.map(r => (
                    <div key={r.requestId} className="bg-card border-2 border-amber-400/30 rounded-xl p-6 hover:shadow-md transition-shadow">
                      <div className="flex items-start justify-between gap-4 mb-4">
                        <div>
                          <div className="text-lg font-semibold">{r.courseName}</div>
                          <div className="text-sm text-muted-foreground mt-0.5">
                            {r.currentSemester && <span>{r.currentSemester} → </span>}
                            {r.requestedSemester}
                            {r.requestedTimeSlot && <span className="ml-2">• {r.requestedTimeSlot}</span>}
                          </div>
                          <div className="text-xs text-muted-foreground mt-1">Person ID: {r.personId} • Submitted: {new Date(r.createdAt).toLocaleDateString('en-GB')}</div>
                        </div>
                        <StatusPill status={r.status} />
                      </div>
                      <p className="text-sm bg-muted/40 rounded-lg px-4 py-3 mb-4">{r.reason}</p>
                      <div className="flex gap-3 items-center">
                        <input
                          placeholder="Optional reviewer note..."
                          value={note[r.requestId] ?? ''}
                          onChange={e => setNote(n => ({ ...n, [r.requestId]: e.target.value }))}
                          className="flex-1 px-3 py-2 text-sm bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring"
                        />
                        <button onClick={() => act(r.requestId, 'approve')} disabled={acting === r.requestId}
                          className="flex items-center gap-1.5 px-4 py-2 bg-green-600 text-white rounded-lg text-sm font-semibold hover:bg-green-500 disabled:opacity-50 transition-colors">
                          {acting === r.requestId ? <Loader2 className="w-4 h-4 animate-spin" /> : <CheckCircle className="w-4 h-4" />}
                          Approve
                        </button>
                        <button onClick={() => act(r.requestId, 'reject')} disabled={acting === r.requestId}
                          className="flex items-center gap-1.5 px-4 py-2 bg-destructive text-white rounded-lg text-sm font-semibold hover:bg-destructive/80 disabled:opacity-50 transition-colors">
                          {acting === r.requestId ? <Loader2 className="w-4 h-4 animate-spin" /> : <XCircle className="w-4 h-4" />}
                          Reject
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )
            }

            {/* Already reviewed */}
            {reviewed.length > 0 && (
              <>
                <h2 className="text-2xl font-display mb-4">Previously Reviewed ({reviewed.length})</h2>
                <div className="space-y-3">
                  {reviewed.map(r => (
                    <div key={r.requestId} className="bg-card border border-border rounded-lg p-4 flex items-center justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="font-medium truncate">{r.courseName}</div>
                        <div className="text-xs text-muted-foreground">{new Date(r.createdAt).toLocaleDateString('en-GB')}</div>
                      </div>
                      <StatusPill status={r.status} />
                    </div>
                  ))}
                </div>
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}

// ── Head: Review Degree / Research Update Requests ───────────────────────────
export function HeadDegreeRequestsView() {
  const [requests, setRequests] = useState<DegreeUpdateRequest[]>([]);
  const [loading, setLoading]   = useState(true);
  const [note, setNote]         = useState<Record<number, string>>({});
  const [acting, setActing]     = useState<number | null>(null);

  useEffect(() => {
    getDegreeRequests().then(setRequests).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const act = async (id: number, action: 'approve' | 'reject') => {
    setActing(id);
    try {
      const fn = action === 'approve' ? approveDegreeRequest : rejectDegreeRequest;
      const updated = await fn(id, HEAD_PERSON_ID, note[id] ?? '');
      setRequests(prev => prev.map(r => r.requestId === id ? updated : r));
    } catch { /* ignore */ } finally { setActing(null); }
  };

  const pending  = requests.filter(r => r.status === 'PENDING');
  const reviewed = requests.filter(r => r.status !== 'PENDING');

  return (
    <div className="flex-1 overflow-auto">
      <div className="max-w-5xl mx-auto p-8">
        <div className="border-l-4 border-primary pl-6 mb-8">
          <h1 className="text-5xl tracking-tight mb-2">Degree & Research Requests</h1>
          <p className="text-muted-foreground">Review and respond to lecturer academic profile update requests</p>
        </div>

        {loading && <div className="flex items-center gap-2 text-muted-foreground p-8"><Loader2 className="w-5 h-5 animate-spin" />Loading requests...</div>}

        {!loading && (
          <>
            <h2 className="text-2xl font-display mb-4">Pending ({pending.length})</h2>
            {pending.length === 0
              ? <p className="text-muted-foreground text-sm mb-8 py-6 text-center bg-card border border-border rounded-lg">No pending requests 🎉</p>
              : (
                <div className="space-y-5 mb-10">
                  {pending.map(r => (
                    <div key={r.requestId} className="bg-card border-2 border-amber-400/30 rounded-xl p-6 hover:shadow-md transition-shadow">
                      <div className="flex items-start justify-between gap-4 mb-4">
                        <div>
                          <span className={`inline-block px-2 py-0.5 rounded text-xs font-bold mb-2 ${r.requestType === 'ADD_DEGREE' ? 'bg-primary/10 text-primary' : 'bg-secondary/10 text-secondary'}`}>
                            {r.requestType === 'ADD_DEGREE' ? '🎓 Add Degree' : '🔬 Add Research'}
                          </span>
                          <div className="text-lg font-semibold">{r.degreeTitle ?? r.researchTitle}</div>
                          {r.institutionName && <div className="text-sm text-muted-foreground">{r.institutionName} {r.yearObtained ? `(${r.yearObtained})` : ''}</div>}
                          {r.researchDescription && <div className="text-sm text-muted-foreground mt-1">{r.researchDescription}</div>}
                          {r.publicationUrl && <a href={r.publicationUrl} target="_blank" rel="noreferrer" className="text-xs text-primary hover:underline mt-1 block">{r.publicationUrl}</a>}
                          <div className="text-xs text-muted-foreground mt-2">Person ID: {r.personId} • Submitted: {new Date(r.createdAt).toLocaleDateString('en-GB')}</div>
                        </div>
                        <StatusPill status={r.status} />
                      </div>
                      <div className="flex gap-3 items-center">
                        <input
                          placeholder="Optional reviewer note..."
                          value={note[r.requestId] ?? ''}
                          onChange={e => setNote(n => ({ ...n, [r.requestId]: e.target.value }))}
                          className="flex-1 px-3 py-2 text-sm bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring"
                        />
                        <button onClick={() => act(r.requestId, 'approve')} disabled={acting === r.requestId}
                          className="flex items-center gap-1.5 px-4 py-2 bg-green-600 text-white rounded-lg text-sm font-semibold hover:bg-green-500 disabled:opacity-50 transition-colors">
                          {acting === r.requestId ? <Loader2 className="w-4 h-4 animate-spin" /> : <CheckCircle className="w-4 h-4" />}
                          Approve
                        </button>
                        <button onClick={() => act(r.requestId, 'reject')} disabled={acting === r.requestId}
                          className="flex items-center gap-1.5 px-4 py-2 bg-destructive text-white rounded-lg text-sm font-semibold hover:bg-destructive/80 disabled:opacity-50 transition-colors">
                          {acting === r.requestId ? <Loader2 className="w-4 h-4 animate-spin" /> : <XCircle className="w-4 h-4" />}
                          Reject
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )
            }

            {reviewed.length > 0 && (
              <>
                <h2 className="text-2xl font-display mb-4">Previously Reviewed ({reviewed.length})</h2>
                <div className="space-y-3">
                  {reviewed.map(r => (
                    <div key={r.requestId} className="bg-card border border-border rounded-lg p-4 flex items-center justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="font-medium truncate">{r.degreeTitle ?? r.researchTitle}</div>
                        <div className="text-xs text-muted-foreground">{r.requestType} • {new Date(r.createdAt).toLocaleDateString('en-GB')}</div>
                      </div>
                      <StatusPill status={r.status} />
                    </div>
                  ))}
                </div>
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}
