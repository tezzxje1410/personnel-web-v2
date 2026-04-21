import { Personnel } from '../personnel-data';
import { FileText, Building2 } from 'lucide-react';

export function HRSidebarItems({ currentView, onNavigate }: { currentView: string; onNavigate: (v: string) => void }) {
  const items = [
    { id: 'contracts', icon: <FileText className="w-5 h-5" />, label: 'Employment Contracts' },
    { id: 'departments', icon: <Building2 className="w-5 h-5" />, label: 'Departments & Faculties' },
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

export function HRContractsView({ personnel }: { personnel: Personnel[] }) {
  return (
    <div className="flex-1 overflow-auto">
      <div className="max-w-7xl mx-auto p-8">
        <div className="border-l-4 border-primary pl-6 mb-8">
          <h1 className="text-5xl tracking-tight mb-2">Employment Contracts</h1>
          <p className="text-muted-foreground">Manage contracts for all personnel</p>
        </div>
        <div className="bg-card border border-border rounded-lg overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b-2 border-primary bg-primary/5">
                <th className="text-left p-4 font-semibold">Full Name</th>
                <th className="text-left p-4 font-semibold">Department</th>
                <th className="text-left p-4 font-semibold">Contract Type</th>
                <th className="text-left p-4 font-semibold">Hire Date</th>
                <th className="text-left p-4 font-semibold">Salary</th>
                <th className="text-left p-4 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody>
              {personnel.map((p, i) => (
                <tr key={p.id} className={`border-b border-border hover:bg-muted/50 transition-colors ${i % 2 === 0 ? '' : 'bg-muted/20'}`}>
                  <td className="p-4 font-medium">{p.firstName} {p.lastName}</td>
                  <td className="p-4 text-muted-foreground">{p.department}</td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded text-xs font-semibold border ${
                      p.employmentType === 'Full-Time'
                        ? 'bg-primary/10 text-primary border-primary/30'
                        : 'bg-blue-100 text-blue-700 border-blue-200'
                    }`}>
                      {p.employmentType ?? '—'}
                    </span>
                  </td>
                  <td className="p-4 text-muted-foreground">{new Date(p.hireDate).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}</td>
                  <td className="p-4 font-medium text-primary">{p.salary != null ? `$${p.salary.toLocaleString()}` : '—'}</td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded text-xs font-semibold ${
                      p.status === 'Active' ? 'bg-green-100 text-green-700' :
                      p.status === 'On Leave' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {p.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export function HRDepartmentsView({ personnel }: { personnel: Personnel[] }) {
  const deptStats = personnel.reduce((acc, p) => {
    const key = p.department ?? '(None)';
    if (!acc[key]) acc[key] = { count: 0, active: 0, salary: 0 };
    acc[p.department ?? '(None)'].count++;
    if (p.status === 'Active') acc[p.department ?? '(None)'].active++;
    acc[p.department ?? '(None)'].salary += (p.salary ?? 0);
    return acc;
  }, {} as Record<string, { count: number; active: number; salary: number }>);

  const depts = Object.entries(deptStats).sort(([, a], [, b]) => b.count - a.count);

  return (
    <div className="flex-1 overflow-auto">
      <div className="max-w-7xl mx-auto p-8">
        <div className="border-l-4 border-primary pl-6 mb-8">
          <h1 className="text-5xl tracking-tight mb-2">Departments & Faculties</h1>
          <p className="text-muted-foreground">{depts.length} academic units in the system</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {depts.map(([dept, stats]) => (
            <div key={dept} className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 rounded-lg bg-primary/10">
                  <Building2 className="w-5 h-5 text-primary" />
                </div>
                <span className="text-3xl font-display text-primary">{stats.count}</span>
              </div>
              <h3 className="font-semibold text-foreground mb-3 leading-tight">{dept}</h3>
              <div className="space-y-1 text-sm text-muted-foreground">
                <div className="flex justify-between">
                  <span>Active</span>
                  <span className="text-secondary font-medium">{stats.active}</span>
                </div>
                <div className="flex justify-between">
                  <span>Avg. Salary</span>
                  <span className="font-medium">${Math.round(stats.salary / stats.count).toLocaleString()}</span>
                </div>
              </div>
              <div className="mt-4 h-1.5 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-primary to-secondary"
                  style={{ width: `${(stats.active / stats.count) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
