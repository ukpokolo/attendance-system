'use client';

import { useState } from 'react';
import { useAttendanceByDate } from '@/lib/hooks/useAttendanceByDate';
import { AttendanceTable } from '@/components/AttendanceTable';

export default function AdminAttendancePage() {
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const { data: rows = [], isLoading } = useAttendanceByDate(date);

  const present = rows.filter(
    (r) => r.record?.status === 'present' || r.record?.status === 'late',
  ).length;
  const absent = rows.filter((r) => !r.record || r.record.status === 'absent').length;

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1
          className="text-2xl font-bold text-slate-900 tracking-tight"
          style={{ fontFamily: 'var(--font-plus-jakarta, sans-serif)' }}
        >
          Attendance by Date
        </h1>
        <p className="text-slate-500 text-sm mt-1">
          Review and track attendance for any session day
        </p>
      </div>

      {/* Date picker + summary */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 mb-6 shadow-[0px_4px_6px_-1px_rgba(15,23,42,0.05)] flex flex-wrap items-center gap-6">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
            Select Date
          </label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
        <div className="flex items-center gap-4 ml-auto">
          <div className="text-center">
            <p
              className="text-xl font-bold text-green-600"
              style={{ fontFamily: 'var(--font-plus-jakarta, sans-serif)' }}
            >
              {present}
            </p>
            <p className="text-xs text-slate-500">Present / Late</p>
          </div>
          <div className="w-px h-8 bg-slate-200" />
          <div className="text-center">
            <p
              className="text-xl font-bold text-red-500"
              style={{ fontFamily: 'var(--font-plus-jakarta, sans-serif)' }}
            >
              {absent}
            </p>
            <p className="text-xs text-slate-500">Absent</p>
          </div>
          <div className="w-px h-8 bg-slate-200" />
          <div className="text-center">
            <p
              className="text-xl font-bold text-slate-700"
              style={{ fontFamily: 'var(--font-plus-jakarta, sans-serif)' }}
            >
              {rows.length}
            </p>
            <p className="text-xs text-slate-500">Total</p>
          </div>
        </div>
      </div>

      <AttendanceTable rows={rows} loading={isLoading} />
    </div>
  );
}
