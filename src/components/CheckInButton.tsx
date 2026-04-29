'use client';

import { useState } from 'react';
import { checkIn } from '@/lib/api/attendance';
import { StatusBadge } from './StatusBadge';
import type { AttendanceRecord, CheckInButtonProps } from '@/types';
import { CheckCircle, QrCode } from 'lucide-react';

export function CheckInButton({ studentId, cohortId, todayRecord, onSuccess }: CheckInButtonProps) {
  const [loading, setLoading] = useState(false);
  const [record, setRecord] = useState<AttendanceRecord | null>(todayRecord);
  const [error, setError] = useState<string | null>(null);

  const handleCheckIn = async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await checkIn(studentId, cohortId);
      setRecord(result);
      onSuccess?.(result);
    } catch {
      setError('Check-in failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (record) {
    return (
      <div className="flex flex-col items-center gap-4">
        <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center">
          <CheckCircle className="text-green-600 w-10 h-10" />
        </div>
        <div className="text-center">
          <p className="font-bold text-slate-800 text-lg mb-1">You&apos;re checked in!</p>
          <p className="text-slate-500 text-sm mb-3">
            {record.checkInTime
              ? new Date(record.checkInTime).toLocaleTimeString('en-GB', {
                  hour: '2-digit',
                  minute: '2-digit',
                })
              : 'Today'}
          </p>
          <StatusBadge status={record.status} />
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-4">
      <button
        onClick={handleCheckIn}
        disabled={loading}
        className="w-24 h-24 rounded-full bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white flex flex-col items-center justify-center shadow-lg shadow-indigo-600/30 transition-all hover:scale-105 active:scale-95"
      >
        <QrCode className="w-8 h-8 mb-0.5" />
        <span className="text-xs font-bold">{loading ? '...' : 'TAP'}</span>
      </button>
      <p className="text-slate-500 text-sm text-center">Tap to record your attendance</p>
      {error && <p className="text-red-500 text-sm">{error}</p>}
    </div>
  );
}
