import { createContext, useContext, useState, ReactNode } from 'react';

export type Role = 'HR' | 'HEAD' | 'LECTURER' | 'STAFF';

export interface AuthUser {
  username: string;
  displayName: string;
  role: Role;
  roleLabel: string;
  department?: string;
}

interface AuthContextValue {
  user: AuthUser | null;
  login: (username: string, password: string) => boolean;
  logout: () => void;
}

// ─── Mock credentials ────────────────────────────────────────────────────────
const MOCK_ACCOUNTS: Record<string, { password: string; user: AuthUser }> = {
  'hr.admin': {
    password: 'hr123',
    user: {
      username: 'hr.admin',
      displayName: 'Sarah Johnson',
      role: 'HR',
      roleLabel: 'HR Manager',
    },
  },
  'head.dept': {
    password: 'head123',
    user: {
      username: 'head.dept',
      displayName: 'Prof. Michael Chen',
      role: 'HEAD',
      roleLabel: 'Head of Department',
      department: 'Computer Science',
    },
  },
  'lecturer': {
    password: 'lec123',
    user: {
      username: 'lecturer',
      displayName: 'Dr. Emily Parker',
      role: 'LECTURER',
      roleLabel: 'Lecturer',
      department: 'Computer Science',
    },
  },
  'staff': {
    password: 'staff123',
    user: {
      username: 'staff',
      displayName: 'David Nguyen',
      role: 'STAFF',
      roleLabel: 'Normal Staff',
    },
  },
  'accountant': {
    password: 'acc123',
    user: {
      username: 'accountant',
      displayName: 'Alice Finance',
      role: 'ACCOUNTANT',
      roleLabel: 'Accountant',
    },
  },
};

const SESSION_KEY = 'upims_auth_user';

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(() => {
    try {
      const stored = sessionStorage.getItem(SESSION_KEY);
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });

  const login = (username: string, password: string): boolean => {
    const account = MOCK_ACCOUNTS[username.trim()];
    if (!account || account.password !== password) return false;
    setUser(account.user);
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(account.user));
    return true;
  };

  const logout = () => {
    setUser(null);
    sessionStorage.removeItem(SESSION_KEY);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
