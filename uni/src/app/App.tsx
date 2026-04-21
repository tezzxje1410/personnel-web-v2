import { useEffect, useState } from 'react';
import { Personnel, getInitialPersonnel } from './components/personnel-data';
import { Dashboard } from './components/Dashboard';
import { PersonnelList } from './components/PersonnelList';
import { PersonnelForm } from './components/PersonnelForm';
import { LayoutDashboard, Users, Building2, Menu, X, LogOut, ChevronDown } from 'lucide-react';
import { createPersonnel, deletePersonnel, getPersonnel, updatePersonnel } from './api/personnelApi';
import { AuthProvider, useAuth } from './auth/AuthContext';
import { LoginPage } from './auth/LoginPage';
import { HRSidebarItems, HRContractsView, HRDepartmentsView } from './components/roles/HRViews';
import { HeadSidebarItems, HeadAssignView, HeadReportView, HeadStaffView, HeadScheduleRequestsView, HeadDegreeRequestsView } from './components/roles/HeadViews';
import { LecturerSidebarItems, LecturerScheduleView, LecturerDegreeView, LecturerScheduleRequestView, LecturerDegreeRequestView, LecturerProfileView } from './components/roles/LecturerViews';
import { StaffSidebarItems, StaffShiftView, StaffCalendarView, StaffProfileView } from './components/roles/StaffViews';
import { AccountantSidebarItems, AccountantCalculatorView, AccountantProfileView } from './components/roles/AccountantViews';

// ─── Default view per role ────────────────────────────────────────────────────
const DEFAULT_VIEW: Record<string, string> = {
  HR: 'dashboard',
  HEAD: 'assign',
  LECTURER: 'profile',
  STAFF: 'profile',
  ACCOUNTANT: 'profile',
};

// ─── Inner app (requires auth) ────────────────────────────────────────────────
function AppInner() {
  const { user, logout } = useAuth();
  const [personnel, setPersonnel] = useState<Personnel[]>([]);
  const [currentView, setCurrentView] = useState(DEFAULT_VIEW[user!.role]);
  const [editingPerson, setEditingPerson] = useState<Personnel | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showUserMenu, setShowUserMenu] = useState(false);

  useEffect(() => {
    const run = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await getPersonnel();
        setPersonnel(data);
      } catch {
        setError('Could not load personnel from backend. Showing local demo data.');
        setPersonnel(getInitialPersonnel());
      } finally {
        setLoading(false);
      }
    };
    run();
  }, []);

  const handleSavePerson = async (person: Personnel) => {
    setError(null);
    try {
      if (editingPerson) {
        const updated = await updatePersonnel(person.id, person);
        setPersonnel(prev => prev.map(p => p.id === updated.id ? updated : p).sort((a, b) => a.lastName.localeCompare(b.lastName)));
      } else {
        const created = await createPersonnel(person);
        setPersonnel(prev => [...prev, created].sort((a, b) => a.lastName.localeCompare(b.lastName)));
      }
      setShowForm(false);
      setEditingPerson(null);
    } catch (e: any) {
      setError(e?.message ?? 'Failed to save personnel.');
    }
  };

  const handleDeletePerson = async (id: number) => {
    setError(null);
    try {
      await deletePersonnel(id);
      setPersonnel(prev => prev.filter(p => p.id !== id));
    } catch (e: any) {
      setError(e?.message ?? 'Failed to delete personnel.');
    }
  };

  const handleEditPerson = (person: Personnel) => { setEditingPerson(person); setShowForm(true); };
  const handleAddPerson = () => { setEditingPerson(null); setShowForm(true); };

  const navigate = (view: string) => setCurrentView(view);


  // ─── Role badge colour ──────────────────────────────────────────────────────
  const roleBadgeStyle: Record<string, { bg: string; text: string }> = {
    HR: { bg: '#6B2737', text: '#FAF8F5' },
    HEAD: { bg: '#8B9B87', text: '#FAF8F5' },
    LECTURER: { bg: '#C99F80', text: '#2B2520' },
    STAFF: { bg: '#5A7A6E', text: '#FAF8F5' },
    ACCOUNTANT: { bg: '#405A7A', text: '#FAF8F5' },
  };
  const badge = roleBadgeStyle[user!.role];

  return (
    <div className="size-full flex bg-background overflow-hidden">
      {/* ── Sidebar ── */}
      <div className={`bg-card border-r-2 border-primary flex flex-col transition-all duration-300 ${sidebarOpen ? 'w-80' : 'w-0 md:w-20'}`}>
        {/* Header */}
        <div className="p-6 border-b-2 border-primary flex items-center justify-between">
          {sidebarOpen && (
            <div>
              <h1 className="font-display text-3xl text-primary mb-1">UPIMS</h1>
              <p className="text-sm text-muted-foreground">University Personnel</p>

            </div>
          )}
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2 hover:bg-muted rounded-lg transition-colors">
            {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {sidebarOpen && (
          <nav className="flex-1 p-4">
            <div className="space-y-2">
              {/* HR-specific nav */}
              {user!.role === 'HR' && (
                <>
                  <button
                    onClick={() => navigate('dashboard')}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${currentView === 'dashboard' ? 'bg-primary text-primary-foreground shadow-lg' : 'text-foreground hover:bg-muted'}`}
                  >
                    <LayoutDashboard className="w-5 h-5" />
                    <span className="font-medium">Dashboard</span>
                  </button>
                  <button
                    onClick={() => navigate('personnel')}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${currentView === 'personnel' ? 'bg-primary text-primary-foreground shadow-lg' : 'text-foreground hover:bg-muted'}`}
                  >
                    <Users className="w-5 h-5" />
                    <span className="font-medium">Personnel Records</span>
                  </button>
                  <HRSidebarItems currentView={currentView} onNavigate={navigate} />
                </>
              )}
              {user!.role === 'HEAD' && <HeadSidebarItems currentView={currentView} onNavigate={navigate} />}
              {user!.role === 'LECTURER' && <LecturerSidebarItems currentView={currentView} onNavigate={navigate} />}
              {user!.role === 'STAFF' && <StaffSidebarItems currentView={currentView} onNavigate={navigate} />}
              {user!.role === 'ACCOUNTANT' && <AccountantSidebarItems currentView={currentView} onNavigate={navigate} />}
            </div>

            {/* Quick stats (HR only) */}
            {user!.role === 'HR' && (
              <div className="mt-8 p-4 bg-gradient-to-br from-primary/10 to-secondary/10 border border-primary/20 rounded-lg">
                <div className="flex items-center gap-3 mb-3">
                  <Building2 className="w-5 h-5 text-primary" />
                  <h3 className="font-display text-lg">Quick Stats</h3>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between"><span className="text-muted-foreground">Total Personnel</span><span className="font-medium text-primary">{personnel.length}</span></div>

                  <div className="flex justify-between"><span className="text-muted-foreground">Active</span><span className="font-medium text-secondary">{personnel.filter(p => p.status === 'Active').length}</span></div>
                  <div className="flex justify-between"><span className="text-muted-foreground">Departments</span><span className="font-medium">{new Set(personnel.map(p => p.department)).size}</span></div>
                </div>
              </div>
            )}
          </nav>
        )}

        {/* User info + logout */}
        {sidebarOpen && (
          <div className="p-4 border-t border-border">
            <div className="relative">
              <button
                id="user-menu-btn"
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-muted transition-colors text-left"
              >
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0"
                  style={{ background: badge.bg, color: badge.text }}
                >
                  {user!.displayName.split(' ').slice(-2).map(n => n[0]).join('').toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-sm truncate">{user!.displayName}</div>
                  <div className="text-xs text-muted-foreground truncate">{user!.roleLabel}</div>
                </div>
                <ChevronDown className={`w-4 h-4 text-muted-foreground transition-transform ${showUserMenu ? 'rotate-180' : ''}`} />
              </button>

              {showUserMenu && (
                <div className="absolute bottom-full left-0 right-0 mb-2 bg-card border border-border rounded-lg shadow-lg overflow-hidden">
                  <div className="p-3 border-b border-border">
                    <div className="text-xs text-muted-foreground mb-1">Signed in as</div>
                    <span
                      className="inline-block px-2 py-0.5 rounded text-xs font-semibold"
                      style={{ background: badge.bg, color: badge.text }}
                    >
                      {user!.roleLabel}
                    </span>
                  </div>
                  <button
                    id="logout-btn"
                    onClick={logout}
                    className="w-full flex items-center gap-2 px-3 py-2.5 text-destructive hover:bg-destructive/10 transition-colors text-sm font-medium"
                  >
                    <LogOut className="w-4 h-4" />
                    Sign Out
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* ── Main content ── */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {error && (
          <div className="m-4 p-4 rounded-lg bg-destructive/10 text-destructive border border-destructive/30">{error}</div>
        )}

        {loading ? (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-muted-foreground">Loading personnel data...</div>
          </div>
        ) : (
          <>
            {/* HR views */}
            {user!.role === 'HR' && currentView === 'dashboard' && <Dashboard personnel={personnel} />}
            {user!.role === 'HR' && currentView === 'personnel' && (
              <PersonnelList personnel={personnel} onEdit={handleEditPerson} onDelete={handleDeletePerson} onAdd={handleAddPerson} />
            )}
            {user!.role === 'HR' && currentView === 'contracts' && <HRContractsView personnel={personnel} />}
            {user!.role === 'HR' && currentView === 'departments' && (
              <HRDepartmentsView personnel={personnel} currentView={currentView} onNavigate={navigate} />
            )}

            {/* Head views */}
            {user!.role === 'HEAD' && currentView === 'assign'     && <HeadAssignView />}
            {user!.role === 'HEAD' && currentView === 'report'     && <HeadReportView personnel={personnel} />}
            {user!.role === 'HEAD' && currentView === 'staff'      && <HeadStaffView personnel={personnel} />}
            {user!.role === 'HEAD' && currentView === 'sched-req'  && <HeadScheduleRequestsView />}
            {user!.role === 'HEAD' && currentView === 'deg-req'    && <HeadDegreeRequestsView />}

            {/* Lecturer views */}
            {user!.role === 'LECTURER' && currentView === 'profile'    && <LecturerProfileView />}
            {user!.role === 'LECTURER' && currentView === 'schedule'   && <LecturerScheduleView />}
            {user!.role === 'LECTURER' && currentView === 'degree'     && <LecturerDegreeView />}
            {user!.role === 'LECTURER' && currentView === 'sched-req'  && <LecturerScheduleRequestView />}
            {user!.role === 'LECTURER' && currentView === 'degree-req' && <LecturerDegreeRequestView />}

            {/* Staff views */}
            {user!.role === 'STAFF' && currentView === 'profile'  && <StaffProfileView />}
            {user!.role === 'STAFF' && currentView === 'shift'    && <StaffShiftView />}
            {user!.role === 'STAFF' && currentView === 'calendar' && <StaffCalendarView />}

            {/* Accountant views */}
            {user!.role === 'ACCOUNTANT' && currentView === 'profile' && <AccountantProfileView />}
            {user!.role === 'ACCOUNTANT' && currentView === 'calculator' && <AccountantCalculatorView />}
          </>
        )}
      </div>

      {/* Form modal (HR only) */}
      {showForm && user!.role === 'HR' && (
        <PersonnelForm
          person={editingPerson}
          onSave={handleSavePerson}
          onCancel={() => { setShowForm(false); setEditingPerson(null); }}
        />
      )}
    </div>
  );
}

// ─── Root: auth gate ──────────────────────────────────────────────────────────
function AuthGate() {
  const { user } = useAuth();
  return user ? <AppInner /> : <LoginPage />;
}

export default function App() {
  return (
    <AuthProvider>
      <AuthGate />
    </AuthProvider>
  );
}