import { Calculator, DollarSign, Loader2, Search, Briefcase, GraduationCap, User, Mail, Phone, MapPin } from 'lucide-react';
import { useEffect, useState } from 'react';
import { getSalaryReports } from '../../api/personnelApi';
import type { SalaryReport } from '../../api/roleTypes';

export function AccountantSidebarItems({ currentView, onNavigate }: { currentView: string; onNavigate: (v: string) => void }) {
  const items = [
    { id: 'profile', icon: <User className="w-5 h-5" />, label: 'My Profile' },
    { id: 'calculator', icon: <Calculator className="w-5 h-5" />, label: 'Lecturer Salary Calculator' },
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

export function AccountantCalculatorView() {
  const [reports, setReports] = useState<SalaryReport[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState<string | null>(null);
  const [search, setSearch]   = useState('');

  useEffect(() => {
    getSalaryReports()
      .then(setReports)
      .catch(() => setError('Failed to load salary calculations from the server.'))
      .finally(() => setLoading(false));
  }, []);

  const filtered = reports.filter(r => {
    const term = search.toLowerCase();
    return r.firstName.toLowerCase().includes(term) ||
           r.lastName.toLowerCase().includes(term) ||
           String(r.lecturerId).includes(term);
  });

  const totalCalculated = filtered.reduce((acc, r) => acc + r.totalCalculatedSalary, 0);
  const totalBase = filtered.reduce((acc, r) => acc + r.baseSalary, 0);
  const totalTeachingPay = filtered.reduce((acc, r) => acc + r.teachingPay, 0);
  const totalResearchBonus = filtered.reduce((acc, r) => acc + r.researchBonus, 0);

  return (
    <div className="flex-1 overflow-auto bg-muted/10">
      <div className="max-w-7xl mx-auto p-8">
        <div className="flex justify-between items-end mb-8">
          <div className="border-l-4 border-primary pl-6">
            <h1 className="text-5xl tracking-tight mb-2">Salary Calculator</h1>
            <p className="text-muted-foreground">Dynamic payroll calculations based on working hours (credits) and research.</p>
          </div>
          <div className="relative w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input 
              placeholder="Search lecturers..." 
              value={search} onChange={e => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-full border border-border bg-card shadow-sm focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
        </div>

        {/* Overview Cards */}
        <div className="grid grid-cols-4 gap-4 mb-8">
          <div className="bg-card border border-border p-5 rounded-xl shadow-sm">
            <div className="text-sm font-semibold text-muted-foreground mb-1">Total Calculated Payroll</div>
            <div className="text-3xl font-display text-primary flex items-center gap-2">
              <DollarSign className="w-6 h-6" />
              {totalCalculated.toLocaleString()}
            </div>
          </div>
          <div className="bg-card border border-border p-5 rounded-xl shadow-sm">
            <div className="text-sm font-semibold text-muted-foreground mb-1">Base Salary Total</div>
            <div className="text-xl font-medium mt-2">${totalBase.toLocaleString()}</div>
          </div>
          <div className="bg-card border border-border p-5 rounded-xl shadow-sm">
            <div className="text-sm font-semibold text-muted-foreground mb-1">Teaching Pay Total</div>
            <div className="text-xl font-medium mt-2 text-green-600">${totalTeachingPay.toLocaleString()}</div>
            <div className="text-xs text-muted-foreground mt-1">($1,000 / credit)</div>
          </div>
          <div className="bg-card border border-border p-5 rounded-xl shadow-sm">
            <div className="text-sm font-semibold text-muted-foreground mb-1">Research Bonus Total</div>
            <div className="text-xl font-medium mt-2 text-blue-600">${totalResearchBonus.toLocaleString()}</div>
            <div className="text-xs text-muted-foreground mt-1">(5% of project funding)</div>
          </div>
        </div>

        {loading && (
          <div className="flex items-center gap-3 text-muted-foreground p-8 bg-card rounded-xl border border-border">
            <Loader2 className="w-5 h-5 animate-spin" />
            Calculating live data...
          </div>
        )}
        {error && (
          <div className="p-4 rounded-lg bg-destructive/10 text-destructive border border-destructive/30 mb-6">{error}</div>
        )}

        {!loading && !error && (
          <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden">
            <table className="w-full text-sm text-left">
              <thead className="bg-muted/50 border-b border-border text-muted-foreground">
                <tr>
                  <th className="p-4 font-semibold rounded-tl-xl">Lecturer</th>
                  <th className="p-4 font-semibold text-right">Base Salary</th>
                  <th className="p-4 font-semibold text-center border-l border-border bg-green-500/5">Teaching Pay</th>
                  <th className="p-4 font-semibold text-center border-l border-border bg-blue-500/5">Research Bonus</th>
                  <th className="p-4 font-semibold text-right border-l border-border bg-primary/5 rounded-tr-xl">Total Salary</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filtered.map(r => (
                  <tr key={r.lecturerId} className="hover:bg-muted/30 transition-colors">
                    <td className="p-4">
                      <div className="font-medium text-base">{r.firstName} {r.lastName}</div>
                      <div className="text-xs text-muted-foreground">ID: {r.lecturerId}</div>
                    </td>
                    <td className="p-4 text-right font-medium text-muted-foreground">
                      ${r.baseSalary.toLocaleString()}
                    </td>
                    
                    {/* Teaching */}
                    <td className="p-4 text-center border-l border-border/50 bg-green-500/5">
                      <div className="font-bold text-green-700">${r.teachingPay.toLocaleString()}</div>
                      <div className="text-xs text-muted-foreground mt-1 flex items-center justify-center gap-1">
                        <Briefcase className="w-3 h-3" /> {r.totalCredits} credits
                      </div>
                    </td>

                    {/* Research */}
                    <td className="p-4 text-center border-l border-border/50 bg-blue-500/5">
                      <div className="font-bold text-blue-700">${r.researchBonus.toLocaleString()}</div>
                      <div className="text-xs text-muted-foreground mt-1 flex items-center justify-center gap-1">
                        <GraduationCap className="w-3 h-3" /> ${r.researchFunding.toLocaleString()} funding
                      </div>
                    </td>

                    {/* Total */}
                    <td className="p-4 text-right border-l border-border bg-primary/5 font-display text-lg font-bold text-primary">
                      ${r.totalCalculatedSalary.toLocaleString()}
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={5} className="p-8 text-center text-muted-foreground">No lecturers found matching your search.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export function AccountantProfileView() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading for the mock profile
    const timer = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  const profile = {
    id: 999,
    firstName: 'Alice',
    lastName: 'Finance',
    email: 'alice.finance@university.edu',
    phone: '555-1234',
    department: 'Administration',
    position: 'Accountant',
    employmentType: 'Full-Time',
    salary: 75000,
    officeLocation: 'Block X, Room 100'
  };

  return (
    <div className="flex-1 overflow-auto bg-muted/10">
      <div className="max-w-3xl mx-auto p-8">
        <div className="border-l-4 border-primary pl-6 mb-10">
          <h1 className="text-5xl tracking-tight mb-2">My Profile</h1>
          <p className="text-muted-foreground">Your personnel record on file</p>
        </div>

        {loading ? (
          <div className="flex items-center gap-3 text-muted-foreground p-8 bg-card rounded-xl border border-border shadow-sm">
            <Loader2 className="w-5 h-5 animate-spin" />
            Loading profile...
          </div>
        ) : (
          <div className="space-y-6">
            <div className="bg-card border border-border rounded-xl p-8 flex items-center gap-6 shadow-sm">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-2xl font-bold text-white flex-shrink-0 shadow-md">
                {profile.firstName[0]}{profile.lastName[0]}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-2">
                  <h2 className="text-3xl font-display font-semibold truncate">
                    {profile.firstName} {profile.lastName}
                  </h2>
                  <span className="bg-green-500/15 text-green-600 border border-green-500/30 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                    Active
                  </span>
                </div>
                <div className="flex gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1.5"><Briefcase className="w-4 h-4" /> {profile.position}</span>
                  <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4" /> {profile.department}</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
                <h3 className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-4 border-b border-border pb-2">Contact Info</h3>
                <div className="space-y-4 text-sm">
                  <div className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-primary" />
                    <span>{profile.email}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-primary" />
                    <span>{profile.phone}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className="w-4 h-4 text-primary" />
                    <span>{profile.officeLocation}</span>
                  </div>
                </div>
              </div>

              <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
                <h3 className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-4 border-b border-border pb-2">Employment</h3>
                <div className="space-y-4 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Type</span>
                    <span className="font-medium">{profile.employmentType}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Base Salary</span>
                    <span className="font-medium text-primary">${profile.salary.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Employee ID</span>
                    <span className="font-medium text-muted-foreground font-mono">#{String(profile.id).padStart(4, '0')}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
