'use client';

import { useQuery } from '@tanstack/react-query';
import { client } from '@/lib/api/client';
import { useUser } from '@/lib/auth';
import { AttendanceTable } from '@/components/AttendanceTable';
import { DashboardHeader } from '@/components/DashboardHeader';
import type { AttendanceRecord, AttendanceRow, Cohort } from '@/types';
import { User } from '@/types';
import { Users, UserCheck, UserX, Percent, Layers, type LucideIcon } from 'lucide-react';

export default function AdminDashboard() {
  const currentUser = useUser();

  const today = new Date().toISOString().split('T')[0];

  const { data: students = [] } = useQuery({
    queryKey: ['students'],
    queryFn: async () => (await client.get<User[]>('/users?role=student')).data,
  });

  const { data: cohorts = [] } = useQuery({
    queryKey: ['cohorts'],
    queryFn: async () => (await client.get<Cohort[]>('/cohorts')).data,
  });

  const { data: todayAttendance = [], isLoading } = useQuery({
    queryKey: ['attendance-today-admin', today],
    queryFn: async () => (await client.get<AttendanceRecord[]>(`/attendance?date=${today}`)).data,
  });

  const todayRows: AttendanceRow[] = students.map((s) => ({
    student: s,
    record: todayAttendance.find((r) => r.studentId === s.id) ?? null,
  }));

  const present = todayAttendance.filter(
    (r) => r.status === 'present' || r.status === 'late',
  ).length;
  const absent = students.length - todayAttendance.length;
  const rate = students.length > 0 ? Math.round((present / students.length) * 100) : 0;

  const metricCards: { label: string; value: string | number; icon: LucideIcon; color: string }[] =
    [
      {
        label: 'Total Students',
        value: students.length,
        icon: Users,
        color: 'text-indigo-600 bg-indigo-50',
      },
      {
        label: 'Present Today',
        value: present,
        icon: UserCheck,
        color: 'text-green-600 bg-green-50',
      },
      { label: 'Absent Today', value: absent, icon: UserX, color: 'text-red-600 bg-red-50' },
      {
        label: "Today's Rate",
        value: `${rate}%`,
        icon: Percent,
        color: 'text-amber-600 bg-amber-50',
      },
      {
        label: 'Active Cohorts',
        value: cohorts.length,
        icon: Layers,
        color: 'text-slate-600 bg-slate-100',
      },
    ];

  return (
    <div>
      <DashboardHeader userName={currentUser?.name ?? 'Admin'} />

      <div className="p-8">
        <div className="mb-8">
          <h1
            className="text-2xl font-bold text-slate-900 tracking-tight"
            style={{ fontFamily: 'var(--font-plus-jakarta, sans-serif)' }}
          >
            Admin Dashboard
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            {new Date().toLocaleDateString('en-GB', {
              weekday: 'long',
              day: 'numeric',
              month: 'long',
              year: 'numeric',
            })}
          </p>
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
          {metricCards.map(({ label, value, icon: Icon, color }) => (
            <div
              key={label}
              className="bg-white rounded-xl border border-slate-200 p-4 shadow-[0px_4px_6px_-1px_rgba(15,23,42,0.05)]"
            >
              <div className={`w-9 h-9 rounded-lg flex items-center justify-center mb-3 ${color}`}>
                <Icon className="w-[18px] h-[18px]" />
              </div>
              <p
                className="text-2xl font-bold text-slate-800 tracking-tight"
                style={{ fontFamily: 'var(--font-plus-jakarta, sans-serif)' }}
              >
                {value}
              </p>
              <p className="text-xs text-slate-500 mt-0.5">{label}</p>
            </div>
          ))}
        </div>

        {/* Today's attendance */}
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-[0px_4px_6px_-1px_rgba(15,23,42,0.05)]">
          <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
            <h2
              className="font-bold text-slate-800 text-sm"
              style={{ fontFamily: 'var(--font-plus-jakarta, sans-serif)' }}
            >
              Today&apos;s Attendance
            </h2>
            <a
              href="/admin/attendance"
              className="text-xs text-indigo-600 font-semibold hover:underline"
            >
              View by date →
            </a>
          </div>
          <div className="p-4">
            <AttendanceTable rows={todayRows} loading={isLoading} />
          </div>
        </div>
      </div>
    </div>
  );
}
