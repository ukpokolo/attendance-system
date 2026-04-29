'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { clearUser, getUser } from '@/lib/auth';
import type { NavItem, SidebarProps } from '@/types';
import {
  LayoutDashboard,
  QrCode,
  Calendar,
  BarChart3,
  Users,
  Layers,
  GraduationCap,
  LogOut,
} from 'lucide-react';

const studentNav: NavItem[] = [
  { label: 'Dashboard', href: '/student/dashboard', icon: LayoutDashboard },
  { label: 'Check In', href: '/student/check-in', icon: QrCode },
  { label: 'History', href: '/student/history', icon: Calendar },
  { label: 'Summary', href: '/student/summary', icon: BarChart3 },
];

const adminNav: NavItem[] = [
  { label: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
  { label: 'Attendance', href: '/admin/attendance', icon: Calendar },
  { label: 'Students', href: '/admin/students', icon: Users },
  { label: 'Cohorts', href: '/admin/cohorts', icon: Layers },
];

export function Sidebar({ role }: SidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const user = getUser();
  const navItems = role === 'admin' ? adminNav : studentNav;

  const handleLogout = () => {
    clearUser();
    router.push('/login');
  };

  return (
    <aside className="fixed left-0 top-0 h-full w-[280px] bg-slate-900 border-r border-slate-800 flex flex-col py-6 z-50">
      {/* Logo */}
      <div className="px-6 mb-8 flex items-center gap-3">
        <div className="w-9 h-9 rounded-lg bg-indigo-500 flex items-center justify-center">
          <GraduationCap className="text-white w-[18px] h-[18px]" />
        </div>
        <div>
          <h1
            className="text-base font-bold text-white leading-none"
            style={{ fontFamily: 'var(--font-plus-jakarta, sans-serif)' }}
          >
            Academy Portal
          </h1>
          <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold mt-0.5">
            Attendance System
          </p>
        </div>
      </div>

      {/* User card */}
      {user && (
        <div className="px-4 mb-6">
          <div className="flex items-center gap-3 px-3 py-2.5 bg-slate-800/50 rounded-xl border border-slate-700/40">
            <div className="w-9 h-9 rounded-full bg-indigo-500 flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
              {user.avatarInitials}
            </div>
            <div className="min-w-0">
              <p className="text-white text-sm font-semibold truncate">{user.name}</p>
              <p className="text-slate-400 text-[10px] uppercase tracking-widest font-bold">
                {user.role === 'admin' ? 'Administrator' : `Student · Cohort ${user.cohortId}`}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Nav */}
      <nav className="flex-1 px-3 space-y-0.5">
        {navItems.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all text-sm font-medium ${
                isActive
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/25'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <item.icon className="w-5 h-5" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="px-3 pt-4 border-t border-slate-800">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-slate-400 hover:text-red-400 hover:bg-slate-800/60 transition-all text-sm font-medium w-full"
        >
          <LogOut className="w-5 h-5" />
          Sign Out
        </button>
      </div>
    </aside>
  );
}
