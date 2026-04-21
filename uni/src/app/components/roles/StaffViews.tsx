import { Calendar, Clock, CheckSquare, Loader2, User, Mail, Phone, Briefcase, DollarSign, CalendarDays, MapPin } from 'lucide-react';
import { useEffect, useState } from 'react';
import { getStaffShifts, getPersonnelById } from '../../api/personnelApi';
import type { StaffShift } from '../../api/roleTypes';
import type { Personnel } from '../personnel-data';

const MY_PERSON_ID = 26; // Margaret Sanchez — Administration

export function StaffSidebarItems({ currentView, onNavigate }: { currentView: string; onNavigate: (v: string) => void }) {
  const items = [
    { id: 'profile', icon: <User className="w-5 h-5" />, label: 'My Profile' },
    { id: 'shift', icon: <Clock className="w-5 h-5" />, label: 'Shifts & Work Schedule' },
    { id: 'calendar', icon: <Calendar className="w-5 h-5" />, label: 'Monthly Calendar' },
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

const SHIFT_TIMES: Record<string, string> = {
  Morning:   '7:00 AM – 12:00 PM',
  Afternoon: '1:00 PM – 6:00 PM',
  Night:     '8:00 PM – 4:00 AM',
};

const SHIFT_COLORS: Record<string, string> = {
  Morning:   'bg-amber-100 text-amber-700',
  Afternoon: 'bg-blue-100 text-blue-700',
  Night:     'bg-purple-100 text-purple-700',
};

export function StaffShiftView() {
  const [staff, setStaff]     = useState<StaffShift[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState<string | null>(null);

  useEffect(() => {
    getStaffShifts()
      .then(setStaff)
      .catch(() => setError('Could not load shift data from backend.'))
      .finally(() => setLoading(false));
  }, []);

  const byShift = staff.reduce((acc, s) => {
    acc[s.assignedShift] = (acc[s.assignedShift] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  return (
    <div className="flex-1 overflow-auto">
      <div className="max-w-5xl mx-auto p-8">
        <div className="border-l-4 border-primary pl-6 mb-8">
          <h1 className="text-5xl tracking-tight mb-2">Shifts & Work Schedule</h1>
          <p className="text-muted-foreground">All service staff — Live from database</p>
        </div>

        {loading && (
          <div className="flex items-center gap-3 text-muted-foreground p-8">
            <Loader2 className="w-5 h-5 animate-spin" />
            Loading shift data...
          </div>
        )}
        {error && (
          <div className="p-4 rounded-lg bg-destructive/10 text-destructive border border-destructive/30 mb-6">{error}</div>
        )}

        {!loading && !error && (
          <>
            {/* Summary cards */}
            <div className="grid grid-cols-3 gap-6 mb-8">
              {Object.entries(SHIFT_TIMES).map(([shift, time]) => (
                <div key={shift} className={`rounded-lg border p-5 text-center ${SHIFT_COLORS[shift].replace('text-', 'border-').replace('bg-', 'bg-')}`}>
                  <div className="text-4xl font-display font-bold mb-1">{byShift[shift] ?? 0}</div>
                  <div className="text-sm font-semibold">{shift} Shift</div>
                  <div className="text-xs opacity-75 mt-1">{time}</div>
                </div>
              ))}
            </div>

            {/* Staff table */}
            <div className="bg-card border border-border rounded-lg overflow-hidden">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b-2 border-primary bg-primary/5">
                    <th className="text-left p-4 font-semibold">Name</th>
                    <th className="text-left p-4 font-semibold">Staff Type</th>
                    <th className="text-left p-4 font-semibold">Assigned Shift</th>
                    <th className="text-left p-4 font-semibold">Hours</th>
                    <th className="text-left p-4 font-semibold">Certification</th>
                    <th className="text-left p-4 font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {staff.map((s, i) => (
                    <tr key={s.staffId} className={`border-b border-border hover:bg-muted/50 transition-colors ${i % 2 === 0 ? '' : 'bg-muted/20'}`}>
                      <td className="p-4 font-medium">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary text-xs font-bold flex-shrink-0">
                            {s.firstName[0]}{s.lastName[0]}
                          </div>
                          {s.firstName} {s.lastName}
                        </div>
                      </td>
                      <td className="p-4 text-muted-foreground">{s.staffType}</td>
                      <td className="p-4">
                        <span className={`px-2 py-1 rounded text-xs font-semibold ${SHIFT_COLORS[s.assignedShift] ?? 'bg-muted text-muted-foreground'}`}>
                          {s.assignedShift}
                        </span>
                      </td>
                      <td className="p-4 text-muted-foreground text-xs">{SHIFT_TIMES[s.assignedShift]}</td>
                      <td className="p-4 text-muted-foreground text-xs">{s.certification}</td>
                      <td className="p-4">
                        <span className={`px-2 py-1 rounded text-xs font-semibold ${s.employmentStatus === 'Active' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                          {s.employmentStatus}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export function StaffCalendarView() {
  const days = Array.from({ length: 30 }, (_, i) => i + 1);
  const firstDayOffset = 2; // April 1, 2026 = Wednesday

  return (
    <div className="flex-1 overflow-auto">
      <div className="max-w-4xl mx-auto p-8">
        <div className="border-l-4 border-primary pl-6 mb-8">
          <h1 className="text-5xl tracking-tight mb-2">Monthly Calendar</h1>
          <p className="text-muted-foreground">April 2026</p>
        </div>
        <div className="bg-card border border-border rounded-lg p-6">
          <div className="grid grid-cols-7 gap-1 mb-2">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
              <div key={d} className="text-center text-xs font-semibold text-muted-foreground py-2">{d}</div>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-1">
            {Array(firstDayOffset).fill(null).map((_, i) => <div key={`empty-${i}`} />)}
            {days.map(day => {
              const isToday = day === 17;
              const isWeekday = (() => {
                const dow = (firstDayOffset + day - 1) % 7;
                return dow >= 1 && dow <= 5;
              })();
              return (
                <div
                  key={day}
                  className={`aspect-square flex flex-col items-center justify-center rounded-lg text-sm transition-colors ${
                    isToday    ? 'bg-primary text-primary-foreground font-bold' :
                    isWeekday  ? 'bg-primary/5 text-primary hover:bg-primary/10' :
                    'text-muted-foreground'
                  }`}
                >
                  {day}
                  {isWeekday && !isToday && <div className="w-1.5 h-1.5 rounded-full bg-primary/40 mt-0.5" />}
                </div>
              );
            })}
          </div>
          <div className="flex items-center gap-6 mt-4 pt-4 border-t border-border text-xs text-muted-foreground">
            <div className="flex items-center gap-2"><div className="w-4 h-4 rounded bg-primary" /><span>Today</span></div>
            <div className="flex items-center gap-2"><div className="w-4 h-4 rounded bg-primary/10 border border-primary/20" /><span>Working day</span></div>
          </div>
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

export function StaffProfileView() {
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
