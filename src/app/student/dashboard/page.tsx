'use client';

import { useQuery } from '@tanstack/react-query';
import Link from 'next/link';
import { client } from '@/lib/api/client';
import { useUser } from '@/lib/auth';
import { StatusBadge } from '@/components/StatusBadge';
import { DashboardHeader } from '@/components/DashboardHeader';
import { MonthlySummaryChart } from '@/components/MonthlySummaryChart';
import { buildMonthlySummaries } from '@/lib/utils/attendanceStats';
import type { AttendanceRecord, Cohort } from '@/types';
import {
  BarChart3,
  CheckCircle,
  Clock,
  XCircle,
  QrCode,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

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

  const present = attendance.filter((r) => r.status === 'present').length;
  const late = attendance.filter((r) => r.status === 'late').length;
  const absent = attendance.filter((r) => r.status === 'absent').length;
  const rate = attendance.length > 0 ? Math.round(((present + late) / attendance.length) * 100) : 0;
  const summaries = buildMonthlySummaries(attendance);
  const recent = [...attendance].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5);

  const stats = [
    {
      label: 'OVERALL ATTENDANCE',
      value: `${rate}%`,
      trend: '+2.4%',
      icon: BarChart3,
      iconBg: 'bg-slate-100',
      iconColor: 'text-slate-600',
    },
    {
      label: 'DAYS PRESENT',
      value: present + late,
      icon: CheckCircle,
      iconBg: 'bg-green-100',
      iconColor: 'text-green-600',
    },
    {
      label: 'LATE ARRIVALS',
      value: late,
      icon: Clock,
      iconBg: 'bg-amber-100',
      iconColor: 'text-amber-600',
    },
    {
      label: 'ABSENT DAYS',
      value: absent,
      icon: XCircle,
      iconBg: 'bg-red-100',
      iconColor: 'text-red-600',
    },
  ];

  return (
    <div>
      <DashboardHeader userName={user?.name ?? 'Student'} />

      <div className="p-8">
        {/* Header with greeting and check-in button */}
        <div className="flex items-start justify-between mb-6">
          <div>
            <h1
              className="text-3xl font-bold text-slate-900 tracking-tight"
              style={{ fontFamily: 'var(--font-plus-jakarta, sans-serif)' }}
            >
              Good {new Date().getHours() < 12 ? 'morning' : 'afternoon'},{' '}
              {user?.name?.split(' ')[0]} 👋
            </h1>
            <p className="text-slate-500 mt-1">{cohort?.name ?? 'Loading cohort…'}</p>
          </div>
          <Link
            href="/student/check-in"
            className="flex items-center gap-2 px-5 py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-600/20"
          >
            <QrCode className="w-5 h-5" />
            Scan Check In
          </Link>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          {stats.map(({ label, value, trend, icon: Icon, iconBg, iconColor }) => (
            <div
              key={label}
              className="bg-white rounded-xl border border-slate-200 p-5 shadow-[0px_4px_6px_-1px_rgba(15,23,42,0.05)]"
            >
              <div className="flex items-start justify-between mb-3">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${iconBg}`}>
                  <Icon className={`w-5 h-5 ${iconColor}`} />
                </div>
                {trend && (
                  <span className="text-xs font-semibold text-green-600 bg-green-50 px-2 py-0.5 rounded-full">
                    {trend}
                  </span>
                )}
              </div>
              <p className="text-xs font-semibold text-slate-400 tracking-wide mb-1">{label}</p>
              <p
                className="text-3xl font-bold text-slate-900"
                style={{ fontFamily: 'var(--font-plus-jakarta, sans-serif)' }}
              >
                {value}
              </p>
            </div>
          ))}
        </div>

        {/* Two column layout: Chart + Recent Activity */}
        <div className="grid grid-cols-5 gap-6 mb-6">
          {/* Monthly Attendance Chart */}
          <div className="col-span-3 bg-white rounded-xl border border-slate-200 p-6 shadow-[0px_4px_6px_-1px_rgba(15,23,42,0.05)]">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h2
                  className="font-bold text-slate-900 text-lg"
                  style={{ fontFamily: 'var(--font-plus-jakarta, sans-serif)' }}
                >
                  Monthly Attendance
                </h2>
                <p className="text-slate-500 text-sm">Performance tracking for the last 3 months</p>
              </div>
              <div className="flex gap-2">
                <button className="w-9 h-9 rounded-lg border border-slate-200 flex items-center justify-center text-slate-400 hover:bg-slate-50 transition-colors">
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button className="w-9 h-9 rounded-lg border border-slate-200 flex items-center justify-center text-slate-400 hover:bg-slate-50 transition-colors">
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="h-64">
              <MonthlySummaryChart data={summaries} />
            </div>
          </div>

          {/* Recent Activity */}
          <div className="col-span-2 bg-white rounded-xl border border-slate-200 p-6 shadow-[0px_4px_6px_-1px_rgba(15,23,42,0.05)]">
            <div className="mb-4">
              <h2
                className="font-bold text-slate-900 text-lg"
                style={{ fontFamily: 'var(--font-plus-jakarta, sans-serif)' }}
              >
                Recent Activity
              </h2>
              <p className="text-slate-500 text-sm">Your last 5 check-ins</p>
            </div>
            <div className="space-y-4">
              {recent.length === 0 ? (
                <p className="text-slate-400 text-sm text-center py-8">No records yet</p>
              ) : (
                recent.map((r) => (
                  <div key={r.id} className="flex items-center gap-3">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                        r.status === 'present'
                          ? 'bg-green-100'
                          : r.status === 'late'
                            ? 'bg-amber-100'
                            : r.status === 'excused'
                              ? 'bg-blue-100'
                              : 'bg-red-100'
                      }`}
                    >
                      {r.status === 'present' ? (
                        <CheckCircle className="w-5 h-5 text-green-600" />
                      ) : r.status === 'late' ? (
                        <Clock className="w-5 h-5 text-amber-600" />
                      ) : (
                        <XCircle className="w-5 h-5 text-red-600" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-slate-800 text-sm">
                        {new Date(r.date + 'T00:00:00').toLocaleDateString('en-GB', {
                          weekday: 'long',
                        })}
                        ,
                      </p>
                      <p className="text-slate-800 text-sm">
                        {new Date(r.date + 'T00:00:00').toLocaleDateString('en-GB', {
                          month: 'short',
                          day: '2-digit',
                        })}
                      </p>
                      <p className="text-slate-400 text-xs">
                        {r.checkInTime
                          ? `In: ${new Date(r.checkInTime).toLocaleTimeString('en-GB', {
                              hour: '2-digit',
                              minute: '2-digit',
                            })} AM`
                          : 'No Record'}
                      </p>
                    </div>
                    <StatusBadge status={r.status} size="sm" />
                  </div>
                ))
              )}
            </div>
            <Link
              href="/student/history"
              className="block mt-4 w-full py-2.5 text-center text-sm font-semibold text-slate-600 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors"
            >
              View All Records
            </Link>
          </div>
        </div>

        {/* Bottom Cards Row */}
        <div className="grid grid-cols-3 gap-6">
          {/* Cohort Milestones */}
          <div className="bg-indigo-600 rounded-xl p-6 text-white relative overflow-hidden">
            {/* Decorative star */}
            <svg
              className="absolute -bottom-6 -right-6 w-32 h-32 text-indigo-500/40"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
            </svg>
            <h3
              className="font-bold text-lg mb-2 relative z-10"
              style={{ fontFamily: 'var(--font-plus-jakarta, sans-serif)' }}
            >
              Cohort Milestones
            </h3>
            <p className="text-indigo-200 text-sm mb-4 relative z-10">
              You&apos;ve completed {rate}% of your current module&apos;s attendance requirements.
            </p>
            <div className="w-full bg-indigo-500 rounded-full h-2 relative z-10">
              <div
                className="bg-white rounded-full h-2"
                style={{ width: `${Math.min(rate, 100)}%` }}
              />
            </div>
          </div>

          {/* Reminder Card */}
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-[0px_4px_6px_-1px_rgba(15,23,42,0.05)] flex items-center gap-4">
            <div className="w-14 h-14 rounded-xl bg-amber-100 flex items-center justify-center flex-shrink-0">
              <span className="text-2xl">📋</span>
            </div>
            <div>
              <p className="text-xs font-semibold text-amber-600 uppercase tracking-wide mb-0.5">
                Reminder
              </p>
              <p
                className="font-bold text-slate-900"
                style={{ fontFamily: 'var(--font-plus-jakarta, sans-serif)' }}
              >
                Module 4 Review
              </p>
              <p className="text-slate-500 text-sm">Tomorrow · 10:00 AM</p>
            </div>
          </div>

          {/* Feedback Card */}
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-[0px_4px_6px_-1px_rgba(15,23,42,0.05)] flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-slate-200 flex items-center justify-center flex-shrink-0 overflow-hidden">
              <span className="text-2xl">👩‍🏫</span>
            </div>
            <div>
              <p className="text-xs font-semibold text-indigo-600 uppercase tracking-wide mb-0.5">
                Feedback
              </p>
              <p className="text-slate-600 text-sm italic">
                &quot;Great consistency this week, {user?.name?.split(' ')[0]}! Keep it up.&quot;
              </p>
              <p className="text-slate-400 text-xs mt-1">
                — {cohort?.instructor ?? 'Your Instructor'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
