'use client';

import { useQuery } from '@tanstack/react-query';
import { getTodayRecord } from '@/lib/api/attendance';
import { useUser } from '@/lib/auth';
import { CheckInButton } from '@/components/CheckInButton';
import { Info } from 'lucide-react';

export default function CheckInPage() {
  const user = useUser();

  const { data: todayRecord = null, isLoading } = useQuery({
    queryKey: ['attendance-today', user?.id],
    queryFn: () => getTodayRecord(user!.id),
    enabled: !!user,
  });

  const now = new Date();
  const dateStr = now.toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
  const timeStr = now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1
          className="text-2xl font-bold text-slate-900 tracking-tight"
          style={{ fontFamily: 'var(--font-plus-jakarta, sans-serif)' }}
        >
          Daily Check-In
        </h1>
        <p className="text-slate-500 text-sm mt-1">{dateStr}</p>
      </div>

      <div className="max-w-md mx-auto">
        {/* Clock card */}
        <div className="bg-white rounded-2xl border border-slate-200 p-8 mb-5 text-center shadow-[0px_4px_6px_-1px_rgba(15,23,42,0.05)]">
          <p
            className="text-5xl font-bold text-slate-800 tracking-tight mb-1"
            style={{ fontFamily: 'var(--font-plus-jakarta, sans-serif)' }}
          >
            {timeStr}
          </p>
          <p className="text-slate-400 text-sm">{dateStr}</p>

          <div className="mt-8 flex justify-center">
            {isLoading ? (
              <div className="w-24 h-24 rounded-full bg-slate-100 animate-pulse" />
            ) : (
              <CheckInButton
                studentId={user?.id ?? 0}
                cohortId={user?.cohortId ?? 0}
                todayRecord={todayRecord}
              />
            )}
          </div>
        </div>

        {/* Info card */}
        <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-4">
          <div className="flex gap-3">
            <Info className="text-indigo-500 w-5 h-5 flex-shrink-0" />
            <div>
              <p className="text-sm font-semibold text-indigo-800 mb-0.5">Check-In Window</p>
              <p className="text-xs text-indigo-600">
                Check-in is marked <strong>Present</strong> before 9:15 AM and <strong>Late</strong>{' '}
                after. You can only check in once per day.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
