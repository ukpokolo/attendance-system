import { StatusBadge } from './StatusBadge';
import type { AttendanceRow, AttendanceTableProps } from '@/types';
import { CalendarX } from 'lucide-react';

export function AttendanceTable({ rows, loading }: AttendanceTableProps) {
  if (loading) {
    return (
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="flex items-center gap-4 px-6 py-4 border-b border-slate-100 last:border-0 animate-pulse"
          >
            <div className="w-9 h-9 rounded-full bg-slate-200" />
            <div className="flex-1 h-4 bg-slate-100 rounded" />
            <div className="w-20 h-6 bg-slate-100 rounded-full" />
          </div>
        ))}
      </div>
    );
  }

  if (!rows.length) {
    return (
      <div className="bg-white rounded-xl border border-slate-200 py-16 text-center text-slate-400">
        <CalendarX className="w-10 h-10 mx-auto mb-2" />
        No attendance records found
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-[0px_4px_6px_-1px_rgba(15,23,42,0.05)]">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-slate-100 bg-slate-50">
            <th className="text-left px-6 py-3 text-xs font-bold uppercase tracking-wider text-slate-500">
              Student
            </th>
            <th className="text-left px-6 py-3 text-xs font-bold uppercase tracking-wider text-slate-500">
              Status
            </th>
            <th className="text-left px-6 py-3 text-xs font-bold uppercase tracking-wider text-slate-500">
              Check-in Time
            </th>
            <th className="text-left px-6 py-3 text-xs font-bold uppercase tracking-wider text-slate-500">
              Note
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map(({ student, record }: AttendanceRow) => (
            <tr
              key={student.id}
              className="border-b border-slate-100 last:border-0 hover:bg-slate-50/50 transition-colors"
            >
              <td className="px-6 py-3.5">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 text-xs font-bold flex-shrink-0">
                    {student.avatarInitials}
                  </div>
                  <span className="font-medium text-slate-800">{student.name}</span>
                </div>
              </td>
              <td className="px-6 py-3.5">
                <StatusBadge status={record?.status ?? null} />
              </td>
              <td className="px-6 py-3.5 text-slate-500">
                {record?.checkInTime
                  ? new Date(record.checkInTime).toLocaleTimeString('en-GB', {
                      hour: '2-digit',
                      minute: '2-digit',
                    })
                  : '—'}
              </td>
              <td className="px-6 py-3.5 text-slate-400 italic text-xs">{record?.note || '—'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
