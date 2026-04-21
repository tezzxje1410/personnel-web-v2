import { useState } from 'react';
import { useAuth } from './AuthContext';
import { GraduationCap, Eye, EyeOff, Lock, User, AlertCircle } from 'lucide-react';

const DEMO_ACCOUNTS = [
  { role: 'HR Manager', username: 'hr.admin', password: 'hr123', emoji: '👤' },
  { role: 'Head of Department', username: 'head.dept', password: 'head123', emoji: '🏛️' },
  { role: 'Lecturer', username: 'lecturer', password: 'lec123', emoji: '🎓' },
  { role: 'Normal Staff', username: 'staff', password: 'staff123', emoji: '🗂️' },
  { role: 'Accountant', username: 'accountant', password: 'acc123', emoji: '💰' },
];

export function LoginPage() {
  const { login } = useAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [shake, setShake] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    await new Promise(r => setTimeout(r, 700));
    const success = login(username, password);
    setIsLoading(false);
    if (!success) {
      setError('Incorrect username or password. Please try again.');
      setShake(true);
      setTimeout(() => setShake(false), 500);
    }
  };

  const fillDemo = (u: string, p: string) => {
    setUsername(u);
    setPassword(p);
    setError('');
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        background: 'linear-gradient(135deg, #2B2520 0%, #4A1520 40%, #6B2737 100%)',
        fontFamily: 'var(--font-body)',
      }}
    >
      {/* Left panel — branding */}
      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '4rem',
          color: '#FAF8F5',
        }}
        className="hidden md:flex"
      >
        <div style={{ marginBottom: '2rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
            <div
              style={{
                width: 64,
                height: 64,
                background: 'rgba(250,248,245,0.15)',
                borderRadius: 16,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backdropFilter: 'blur(8px)',
              }}
            >
              <GraduationCap size={36} color="#FAF8F5" />
            </div>
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 600 }}>UPIMS</div>
              <div style={{ opacity: 0.7, fontSize: '0.875rem' }}>v1.0</div>
            </div>
          </div>

          <h1
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '3.5rem',
              fontWeight: 600,
              lineHeight: 1.15,
              marginBottom: '1.5rem',
            }}
          >
            University Personnel<br />Management System
          </h1>
          <p style={{ fontSize: '1.125rem', opacity: 0.75, lineHeight: 1.75, maxWidth: 420 }}>
            Manage employee records, contracts, teaching assignments, and work schedules — all in one unified platform.
          </p>
        </div>

        {/* Demo accounts */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '2rem' }}>
          <p style={{ fontSize: '0.8125rem', opacity: 0.6, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.25rem' }}>
            Demo Accounts
          </p>
          {DEMO_ACCOUNTS.map(acc => (
            <div
              key={acc.username}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                padding: '0.75rem 1rem',
                background: 'rgba(250,248,245,0.08)',
                borderRadius: 10,
                backdropFilter: 'blur(4px)',
                border: '1px solid rgba(250,248,245,0.12)',
              }}
            >
              <span style={{ fontSize: '1.25rem' }}>{acc.emoji}</span>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, fontSize: '0.875rem' }}>{acc.role}</div>
                <div style={{ opacity: 0.6, fontSize: '0.75rem' }}>
                  {acc.username} / {acc.password}
                </div>
              </div>
              <button
                type="button"
                onClick={() => fillDemo(acc.username, acc.password)}
                style={{
                  fontSize: '0.7rem',
                  padding: '0.25rem 0.625rem',
                  background: 'rgba(250,248,245,0.2)',
                  border: 'none',
                  borderRadius: 6,
                  color: '#FAF8F5',
                  cursor: 'pointer',
                  fontWeight: 600,
                }}
              >
                Use →
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Right panel — login form */}
      <div
        style={{
          width: '100%',
          maxWidth: 480,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '2rem',
          background: 'rgba(250,248,245,0.03)',
          backdropFilter: 'blur(20px)',
          borderLeft: '1px solid rgba(250,248,245,0.1)',
        }}
      >
        <div style={{ width: '100%', maxWidth: 400 }}>
          {/* Mobile logo */}
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }} className="md:hidden">
            <GraduationCap size={48} color="#FAF8F5" style={{ margin: '0 auto 0.5rem' }} />
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', color: '#FAF8F5', fontWeight: 600 }}>
              UPIMS
            </div>
          </div>

          <div
            style={{
              background: '#FFFFFF',
              borderRadius: 20,
              padding: '2.5rem',
              boxShadow: '0 32px 80px rgba(0,0,0,0.4)',
            }}
          >
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.75rem',
                color: '#2B2520',
                marginBottom: '0.5rem',
                fontWeight: 600,
              }}
            >
              Sign In
            </h2>
            <p style={{ color: '#6B625C', fontSize: '0.875rem', marginBottom: '2rem' }}>
              Enter your credentials to access your account
            </p>

            <form
              onSubmit={handleSubmit}
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '1.25rem',
                animation: shake ? 'shake 0.4s ease' : undefined,
              }}
            >
              {/* Username */}
              <div>
                <label
                  htmlFor="login-username"
                  style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, color: '#2B2520', marginBottom: '0.5rem' }}
                >
                  Username
                </label>
                <div style={{ position: 'relative' }}>
                  <User
                    size={18}
                    color="#6B625C"
                    style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)' }}
                  />
                  <input
                    id="login-username"
                    type="text"
                    value={username}
                    onChange={e => setUsername(e.target.value)}
                    placeholder="Enter your username"
                    required
                    autoComplete="username"
                    style={{
                      width: '100%',
                      padding: '0.75rem 0.75rem 0.75rem 2.75rem',
                      border: `2px solid ${error ? '#B4344E' : '#E8E4DF'}`,
                      borderRadius: 10,
                      fontSize: '0.9375rem',
                      color: '#2B2520',
                      background: '#FAF8F5',
                      outline: 'none',
                      boxSizing: 'border-box',
                      transition: 'border-color 0.2s',
                    }}
                    onFocus={e => (e.target.style.borderColor = '#6B2737')}
                    onBlur={e => (e.target.style.borderColor = error ? '#B4344E' : '#E8E4DF')}
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label
                  htmlFor="login-password"
                  style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, color: '#2B2520', marginBottom: '0.5rem' }}
                >
                  Password
                </label>
                <div style={{ position: 'relative' }}>
                  <Lock
                    size={18}
                    color="#6B625C"
                    style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)' }}
                  />
                  <input
                    id="login-password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    required
                    autoComplete="current-password"
                    style={{
                      width: '100%',
                      padding: '0.75rem 3rem 0.75rem 2.75rem',
                      border: `2px solid ${error ? '#B4344E' : '#E8E4DF'}`,
                      borderRadius: 10,
                      fontSize: '0.9375rem',
                      color: '#2B2520',
                      background: '#FAF8F5',
                      outline: 'none',
                      boxSizing: 'border-box',
                      transition: 'border-color 0.2s',
                    }}
                    onFocus={e => (e.target.style.borderColor = '#6B2737')}
                    onBlur={e => (e.target.style.borderColor = error ? '#B4344E' : '#E8E4DF')}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    style={{
                      position: 'absolute',
                      right: 12,
                      top: '50%',
                      transform: 'translateY(-50%)',
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      padding: 4,
                      color: '#6B625C',
                    }}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              {/* Error */}
              {error && (
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    padding: '0.75rem 1rem',
                    background: '#FFF0F3',
                    border: '1px solid #B4344E',
                    borderRadius: 8,
                    color: '#B4344E',
                    fontSize: '0.875rem',
                  }}
                >
                  <AlertCircle size={16} />
                  {error}
                </div>
              )}

              {/* Submit */}
              <button
                id="login-submit"
                type="submit"
                disabled={isLoading}
                style={{
                  width: '100%',
                  padding: '0.875rem',
                  background: isLoading ? '#9B5B68' : 'linear-gradient(135deg, #6B2737, #B4344E)',
                  color: '#FAF8F5',
                  border: 'none',
                  borderRadius: 10,
                  fontSize: '1rem',
                  fontWeight: 600,
                  cursor: isLoading ? 'not-allowed' : 'pointer',
                  transition: 'all 0.2s',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.5rem',
                  marginTop: '0.5rem',
                }}
              >
                {isLoading ? (
                  <>
                    <span
                      style={{
                        display: 'inline-block',
                        width: 18,
                        height: 18,
                        border: '2.5px solid rgba(250,248,245,0.4)',
                        borderTopColor: '#FAF8F5',
                        borderRadius: '50%',
                        animation: 'spin 0.7s linear infinite',
                      }}
                    />
                    Authenticating...
                  </>
                ) : (
                  'Sign In'
                )}
              </button>
            </form>

            {/* Mobile demo hint */}
            <div style={{ marginTop: '1.5rem', paddingTop: '1.5rem', borderTop: '1px solid #E8E4DF' }} className="md:hidden">
              <p style={{ fontSize: '0.75rem', color: '#6B625C', marginBottom: '0.75rem', textAlign: 'center' }}>
                Demo Accounts
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {DEMO_ACCOUNTS.map(acc => (
                  <button
                    key={acc.username}
                    type="button"
                    onClick={() => fillDemo(acc.username, acc.password)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      padding: '0.5rem 0.75rem',
                      background: '#FAF8F5',
                      border: '1px solid #E8E4DF',
                      borderRadius: 8,
                      cursor: 'pointer',
                      textAlign: 'left',
                      fontSize: '0.8125rem',
                      color: '#2B2520',
                    }}
                  >
                    <span>{acc.emoji}</span>
                    <span style={{ flex: 1 }}>{acc.role}</span>
                    <span style={{ color: '#6B2737', fontWeight: 600 }}>Use →</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <p style={{ textAlign: 'center', color: 'rgba(250,248,245,0.4)', fontSize: '0.75rem', marginTop: '1.5rem' }}>
            University Personnel Information Management System © 2026
          </p>
        </div>
      </div>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          20% { transform: translateX(-8px); }
          40% { transform: translateX(8px); }
          60% { transform: translateX(-5px); }
          80% { transform: translateX(5px); }
        }
      `}</style>
    </div>
  );
}
