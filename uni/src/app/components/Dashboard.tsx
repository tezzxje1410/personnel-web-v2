import React from 'react';
import { Personnel } from './personnel-data';
import { Users, GraduationCap, Building2, TrendingUp } from 'lucide-react';

interface DashboardProps {
  personnel: Personnel[];
}

export function Dashboard({ personnel }: DashboardProps) {
  const personnelCount = personnel.length;
  const activePersonnel = personnel.filter(p => p.status === 'Active');
  const departmentCount = new Set(personnel.map(p => p.department)).size;
  const avgSalary = personnelCount
    ? Math.round(personnel.reduce((sum, p) => sum + (p.salary ?? 0), 0) / personnelCount)
    : 0;
  const facultyCount = personnel.filter(p =>
    ['Professor', 'Associate Professor', 'Assistant Professor', 'Lecturer'].includes(p.position ?? '')
  ).length;

  const departmentStats = personnel.reduce((acc, p) => {
    const key = p.department ?? '(None)';
    if (!acc[key]) acc[key] = 0;
    acc[key]++;
    return acc;
  }, {} as Record<string, number>);

  const topDepartments = Object.entries(departmentStats)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5);

  const employmentTypeStats = personnel.reduce((acc, p) => {
    const key = p.employmentType ?? '(None)';
    if (!acc[key]) acc[key] = 0;
    acc[key]++;
    return acc;
  }, {} as Record<string, number>);

  return (
    <div className="flex-1 overflow-auto">
      <div className="max-w-7xl mx-auto p-8">
        <div className="mb-12">
          <div className="border-l-4 border-primary pl-6 mb-4">
            <h1 className="text-6xl tracking-tight mb-2">Personnel Overview</h1>
            <p className="text-muted-foreground text-lg">University Human Resources Management System</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <StatCard
            icon={<Users className="w-6 h-6" />}
            label="Total Personnel"
            value={personnel.length}
            subtext={`${activePersonnel.length} active`}
            color="primary"
          />
          <StatCard
            icon={<GraduationCap className="w-6 h-6" />}
            label="Faculty Members"
            value={facultyCount}
            subtext={`${personnelCount ? Math.round((facultyCount / personnelCount) * 100) : 0}% of total`}
            color="secondary"
          />
          <StatCard
            icon={<Building2 className="w-6 h-6" />}
            label="Departments"
            value={departmentCount}
            subtext="Academic units"
            color="accent"
          />
          <StatCard
            icon={<TrendingUp className="w-6 h-6" />}
            label="Avg. Salary"
            value={`$${avgSalary.toLocaleString()}`}
            subtext="Annual"
            color="primary"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-card border border-border rounded-lg p-8">
            <h3 className="text-3xl mb-6 pb-3 border-b-2 border-primary">Largest Departments</h3>
            <div className="space-y-4">
              {topDepartments.map(([dept, count], idx) => (
                <div key={dept} className="flex items-center justify-between group hover:bg-muted/50 p-3 rounded transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="text-muted-foreground font-display text-2xl w-8">{idx + 1}</div>
                    <div>
                      <div className="font-medium">{dept}</div>
                      <div className="text-sm text-muted-foreground">{count} personnel</div>
                    </div>
                  </div>
                  <div className="w-32 h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary transition-all duration-500"
                      style={{ width: `${personnelCount ? (count / personnelCount) * 100 : 0}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-card border border-border rounded-lg p-8">
            <h3 className="text-3xl mb-6 pb-3 border-b-2 border-primary">Employment Distribution</h3>
            <div className="space-y-6">
              {Object.entries(employmentTypeStats).map(([type, count]) => (
                <div key={type} className="space-y-2">
                  <div className="flex justify-between items-baseline">
                    <span className="font-medium">{type}</span>
                    <span className="text-2xl font-display text-primary">{count}</span>
                  </div>
                  <div className="h-3 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-primary to-secondary transition-all duration-500"
                      style={{ width: `${personnelCount ? (count / personnelCount) * 100 : 0}%` }}
                    />
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {personnelCount ? Math.round((count / personnelCount) * 100) : 0}% of workforce
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 p-8 bg-gradient-to-br from-primary/5 to-secondary/5 border border-primary/20 rounded-lg">
          <h3 className="text-3xl mb-4">Quick Statistics</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-4xl font-display text-primary mb-1">
                {personnel.filter(p => p.status === 'On Leave').length}
              </div>
              <div className="text-sm text-muted-foreground">On Leave</div>
            </div>
            <div>
              <div className="text-4xl font-display text-primary mb-1">
                {personnel.filter(p => p.employmentType === 'Full-Time').length}
              </div>
              <div className="text-sm text-muted-foreground">Full-Time</div>
            </div>
            <div>
              <div className="text-4xl font-display text-primary mb-1">
                {personnel.filter(p => new Date(p.hireDate) > new Date(new Date().getFullYear() - 1, 0, 1)).length}
              </div>
              <div className="text-sm text-muted-foreground">New Hires (2025+)</div>
            </div>
            <div>
              <div className="text-4xl font-display text-primary mb-1">
                {personnel.filter(p => (p.position ?? '').includes('Chair') || (p.position ?? '').includes('Dean')).length}
              </div>
              <div className="text-sm text-muted-foreground">Leadership</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

interface StatCardProps {
  icon: React.ReactNode;
  label: string;
  value: string | number;
  subtext: string;
  color: 'primary' | 'secondary' | 'accent';
}

function StatCard({ icon, label, value, subtext, color }: StatCardProps) {
  const colorClasses = {
    primary: 'bg-primary text-primary-foreground',
    secondary: 'bg-secondary text-secondary-foreground',
    accent: 'bg-accent text-accent-foreground'
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-shadow group">
      <div className="flex items-start justify-between mb-4">
        <div className={`p-3 rounded-lg ${colorClasses[color]} group-hover:scale-110 transition-transform`}>
          {icon}
        </div>
      </div>
      <div className="text-4xl font-display mb-1">{value}</div>
      <div className="font-medium text-foreground mb-1">{label}</div>
      <div className="text-sm text-muted-foreground">{subtext}</div>
    </div>
  );
}
