'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { client } from '@/lib/api/client';
import { setUser } from '@/lib/auth';
import type { User } from '@/types';
import {
  GraduationCap,
  CheckCircle,
  BarChart3,
  Shield,
  Eye,
  EyeOff,
  type LucideIcon,
} from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const { data } = await client.get<User[]>(`/users?email=${email}`);
      const user = data[0];
      if (!user || user.password !== password) {
        setError('Invalid email or password.');
        return;
      }
      setUser(user);
      if (user.role === 'admin') router.push('/admin/dashboard');
      else router.push('/student/dashboard');
    } catch {
      setError('Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const features: { icon: LucideIcon; text: string }[] = [
    { icon: CheckCircle, text: 'Check in with one tap' },
    { icon: BarChart3, text: 'See your monthly progress' },
    { icon: Shield, text: 'Role-based access control' },
  ];

  return (
    <main className="flex h-screen w-full">
      {/* Left Panel */}
      <section
        className="hidden lg:flex flex-col justify-between w-1/2 p-12 text-white relative overflow-hidden"
        style={{ background: '#0F172A' }}
      >
        <div
          className="absolute inset-0 opacity-30 pointer-events-none"
          style={{
            backgroundImage:
              'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.06) 1px, transparent 0)',
            backgroundSize: '28px 28px',
          }}
        />
        <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex items-center gap-3">
          <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center">
            <GraduationCap className="text-white w-4 h-4" />
          </div>
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-white/80">
            ACADEMY
          </span>
        </div>

        <div className="relative z-10 max-w-md">
          <h1
            className="text-5xl font-extrabold leading-[1.1] mb-10 tracking-tight"
            style={{ fontFamily: 'var(--font-plus-jakarta, sans-serif)' }}
          >
            Track attendance.
            <br />
            Stay accountable.
          </h1>
          <div className="space-y-5">
            {features.map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center flex-shrink-0">
                  <Icon className="text-indigo-400 w-[18px] h-[18px]" />
                </div>
                <p className="text-white/75 font-medium">{text}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10">
          <p className="text-indigo-400/70 text-sm font-medium tracking-wide">
            Frontend Engineering · Cohort 3 · 2026
          </p>
        </div>
      </section>

      {/* Right Panel */}
      <section className="w-full lg:w-1/2 flex items-center justify-center bg-[#F7F9FB] px-6">
        <div className="w-full max-w-[420px]">
          <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-[0px_4px_6px_-1px_rgba(15,23,42,0.05)]">
            <div className="flex flex-col items-center mb-8">
              <div className="w-12 h-12 bg-indigo-600 rounded-xl flex items-center justify-center mb-4 shadow-lg shadow-indigo-600/20">
                <GraduationCap className="text-white w-6 h-6" />
              </div>
              <h2
                className="text-2xl font-bold text-slate-800 text-center tracking-tight"
                style={{ fontFamily: 'var(--font-plus-jakarta, sans-serif)' }}
              >
                Welcome back
              </h2>
              <p className="text-slate-500 text-sm text-center mt-1">
                Sign in to your academy account
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                  Email address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@academy.com"
                  required
                  data-testid="email-input"
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPw ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    required
                    data-testid="password-input"
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPw(!showPw)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    {showPw ? (
                      <EyeOff className="w-[18px] h-[18px]" />
                    ) : (
                      <Eye className="w-[18px] h-[18px]" />
                    )}
                  </button>
                </div>
              </div>

              {error && (
                <p
                  data-testid="login-error"
                  className="text-red-500 text-sm bg-red-50 border border-red-100 rounded-lg px-3 py-2"
                >
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                data-testid="login-btn"
                className="w-full py-3 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 disabled:opacity-60 transition-colors shadow-lg shadow-indigo-600/20 text-sm"
              >
                {loading ? 'Signing in…' : 'Sign In'}
              </button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-xs text-slate-400">
                Forgot password?{' '}
                <span className="text-indigo-600 font-semibold">Contact your instructor</span>
              </p>
            </div>
          </div>

          {/* Credentials hint */}
          <div className="mt-5 flex items-center justify-center gap-3">
            <div className="px-3 py-1.5 bg-indigo-100 text-indigo-700 rounded-full text-xs font-semibold">
              Student
            </div>
            <div className="px-3 py-1.5 bg-slate-200 text-slate-600 rounded-full text-xs font-semibold">
              Admin
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
