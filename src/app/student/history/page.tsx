'use client';

import { useQuery } from '@tanstack/react-query';
import { client } from '@/lib/api/client';
import { useUser } from '@/lib/auth';
import { StatusBadge } from '@/components/StatusBadge';
import type { AttendanceRecord } from '@/types';
import { CalendarX } from 'lucide-react';

export default function HistoryPage() {
  const user = useUser();

  const { data: records = [], isLoading } = useQuery({
    queryKey: ['attendance-history', user?.id],
    queryFn: async () => {
      const { data } = await client.get<AttendanceRecord[]>(`/attendance?studentId=${user!.id}`);
      return data.sort((a, b) => b.date.localeCompare(a.date));
    },
    enabled: !!user,
  });

  return (
    <div className="p-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1
            className="text-2xl font-bold text-slate-900 tracking-tight"
            style={{ fontFamily: 'var(--font-plus-jakarta, sans-serif)' }}
          >
            Attendance History
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            {records.length} session{records.length !== 1 ? 's' : ''} recorded
          </p>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-[0px_4px_6px_-1px_rgba(15,23,42,0.05)]">
        {isLoading ? (
          <div className="space-y-px">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="flex items-center gap-4 px-6 py-4 animate-pulse border-b border-slate-100"
              >
                <div className="flex-1 h-4 bg-slate-100 rounded" />
                <div className="w-20 h-6 bg-slate-100 rounded-full" />
              </div>
            ))}
          </div>
        ) : records.length === 0 ? (
          <div className="py-20 text-center text-slate-400">
            <CalendarX className="w-10 h-10 mx-auto mb-2" />
            No attendance records yet
          </div>
        ) : (
          <>
            <div className="bg-slate-50 border-b border-slate-100 px-6 py-3 grid grid-cols-3 gap-4">
              {['Date', 'Status', 'Check-in Time'].map((h) => (
                <span key={h} className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  {h}
                </span>
              ))}
            </div>
            <div className="divide-y divide-slate-100">
              {records.map((r) => (
                <div
                  key={r.id}
                  className="grid grid-cols-3 gap-4 px-6 py-3.5 hover:bg-slate-50/50 transition-colors items-center"
                >
                  <div>
                    <p className="text-sm font-medium text-slate-700">
                      {new Date(r.date + 'T00:00:00').toLocaleDateString('en-GB', {
                        weekday: 'short',
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </p>
                    {r.note && <p className="text-xs text-slate-400 mt-0.5 italic">{r.note}</p>}
                  </div>
                  <StatusBadge status={r.status} size="sm" />
                  <span className="text-sm text-slate-500">
                    {r.checkInTime
                      ? new Date(r.checkInTime).toLocaleTimeString('en-GB', {
                          hour: '2-digit',
                          minute: '2-digit',
                        })
                      : '—'}
                  </span>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
