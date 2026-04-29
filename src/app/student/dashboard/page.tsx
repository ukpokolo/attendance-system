'use client';

import { useQuery } from '@tanstack/react-query';
import { client } from '@/lib/api/client';
import { useUser } from '@/lib/auth';
import { StatusBadge } from '@/components/StatusBadge';
import { DashboardHeader } from '@/components/DashboardHeader';
import { buildMonthlySummaries } from '@/lib/utils/attendanceStats';
import type { AttendanceRecord, Cohort } from '@/types';
import { CheckCircle, XCircle, BarChart3, CalendarDays, type LucideIcon } from 'lucide-react';

export default function StudentDashboard() {
  const user = useUser();

  const { data: attendance = [] } = useQuery({
    queryKey: ['attendance', user?.id],
    queryFn: async () => {
      const { data } = await client.get<AttendanceRecord[]>(`/attendance?studentId=${user!.id}`);
      return data;
    },
    enabled: !!user,
  });

  const { data: cohort } = useQuery({
    queryKey: ['cohort', user?.cohortId],
    queryFn: async () => {
      const { data } = await client.get<Cohort>(`/cohorts/${user!.cohortId}`);
      return data;
    },
    enabled: !!user?.cohortId,
  });

  const today = new Date().toISOString().split('T')[0];
  const todayRecord = attendance.find((r) => r.date === today) ?? null;
  const present = attendance.filter((r) => r.status === 'present' || r.status === 'late').length;
  const absent = attendance.filter((r) => r.status === 'absent').length;
  const rate = attendance.length > 0 ? Math.round((present / attendance.length) * 100) : 0;
  const summaries = buildMonthlySummaries(attendance);
  const recent = [...attendance].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5);

  const stats: { label: string; value: string | number; icon: LucideIcon; color: string }[] = [
    {
      label: 'Classes Attended',
      value: present,
      icon: CheckCircle,
      color: 'text-green-600 bg-green-50',
    },
    { label: 'Absences', value: absent, icon: XCircle, color: 'text-red-600 bg-red-50' },
    {
      label: 'Attendance Rate',
      value: `${rate}%`,
      icon: BarChart3,
      color: 'text-indigo-600 bg-indigo-50',
    },
    {
      label: 'Total Sessions',
      value: attendance.length,
      icon: CalendarDays,
      color: 'text-slate-600 bg-slate-100',
    },
  ];

  return (
    <div>
      <DashboardHeader userName={user?.name ?? 'Student'} />

      <div className="p-8">
        {/* Greeting */}
        <div className="mb-8">
          <h1
            className="text-2xl font-bold text-slate-900 tracking-tight"
            style={{ fontFamily: 'var(--font-plus-jakarta, sans-serif)' }}
          >
            Good {new Date().getHours() < 12 ? 'morning' : 'afternoon'}, {user?.name?.split(' ')[0]}{' '}
            👋
          </h1>
          <p className="text-slate-500 text-sm mt-1">{cohort?.name ?? 'Loading cohort…'}</p>
        </div>

        {/* Today status */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 mb-6 flex items-center justify-between shadow-[0px_4px_6px_-1px_rgba(15,23,42,0.05)]">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
              Today —{' '}
              {new Date().toLocaleDateString('en-GB', {
                weekday: 'long',
                day: 'numeric',
                month: 'long',
              })}
            </p>
            <p className="font-semibold text-slate-700">
              {todayRecord ? "You've checked in today" : "You haven't checked in yet"}
            </p>
          </div>
          <div className="flex items-center gap-3">
            {todayRecord ? (
              <StatusBadge status={todayRecord.status} />
            ) : (
              <a
                href="/student/check-in"
                className="px-4 py-2 bg-indigo-600 text-white text-sm font-semibold rounded-lg hover:bg-indigo-700 transition-colors"
              >
                Check In Now
              </a>
            )}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {stats.map(({ label, value, icon: Icon, color }) => (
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

        {/* Monthly summary table */}
        {summaries.length > 0 && (
          <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-[0px_4px_6px_-1px_rgba(15,23,42,0.05)] mb-6">
            <div className="px-6 py-4 border-b border-slate-100">
              <h3
                className="font-bold text-slate-800 text-sm"
                style={{ fontFamily: 'var(--font-plus-jakarta, sans-serif)' }}
              >
                Monthly Breakdown
              </h3>
            </div>
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100">
                  {['Month', 'Present', 'Late', 'Excused', 'Absent', 'Rate'].map((h) => (
                    <th
                      key={h}
                      className="text-left px-5 py-3 text-xs font-bold uppercase tracking-wider text-slate-500"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {summaries.map((s) => (
                  <tr
                    key={s.month}
                    className="border-b border-slate-100 last:border-0 hover:bg-slate-50/50"
                  >
                    <td className="px-5 py-3 font-medium text-slate-700">{s.month}</td>
                    <td className="px-5 py-3 text-green-600 font-semibold">{s.present}</td>
                    <td className="px-5 py-3 text-amber-600 font-semibold">{s.late}</td>
                    <td className="px-5 py-3 text-blue-600 font-semibold">{s.excused}</td>
                    <td className="px-5 py-3 text-red-600 font-semibold">{s.absent}</td>
                    <td className="px-5 py-3">
                      <span
                        className={`font-bold ${s.percentage >= 80 ? 'text-green-600' : s.percentage >= 60 ? 'text-amber-600' : 'text-red-600'}`}
                      >
                        {s.percentage}%
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Recent records */}
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-[0px_4px_6px_-1px_rgba(15,23,42,0.05)]">
          <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
            <h3
              className="font-bold text-slate-800 text-sm"
              style={{ fontFamily: 'var(--font-plus-jakarta, sans-serif)' }}
            >
              Recent Activity
            </h3>
            <a
              href="/student/history"
              className="text-xs text-indigo-600 font-semibold hover:underline"
            >
              View all
            </a>
          </div>
          {recent.length === 0 ? (
            <div className="py-10 text-center text-slate-400 text-sm">No records yet</div>
          ) : (
            <div className="divide-y divide-slate-100">
              {recent.map((r) => (
                <div key={r.id} className="flex items-center justify-between px-6 py-3">
                  <div>
                    <p className="text-sm font-medium text-slate-700">
                      {new Date(r.date + 'T00:00:00').toLocaleDateString('en-GB', {
                        weekday: 'short',
                        day: 'numeric',
                        month: 'short',
                      })}
                    </p>
                    {r.checkInTime && (
                      <p className="text-xs text-slate-400 mt-0.5">
                        {new Date(r.checkInTime).toLocaleTimeString('en-GB', {
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </p>
                    )}
                  </div>
                  <StatusBadge status={r.status} size="sm" />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
