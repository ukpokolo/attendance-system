import type { AttendanceStatus, StatusBadgeProps } from '@/types';

const config: Record<AttendanceStatus, { label: string; bg: string; text: string }> = {
  present: { label: 'Present', bg: 'bg-green-100', text: 'text-green-700' },
  late: { label: 'Late', bg: 'bg-amber-100', text: 'text-amber-700' },
  excused: { label: 'Excused', bg: 'bg-blue-100', text: 'text-blue-700' },
  absent: { label: 'Absent', bg: 'bg-red-100', text: 'text-red-700' },
};

export function StatusBadge({ status, size = 'md' }: StatusBadgeProps) {
  if (!status) return <span className="text-gray-400 text-sm">—</span>;

  const { label, bg, text } = config[status];
  const sizeClass = size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-3 py-1 text-xs';

  return (
    <span className={`inline-flex items-center font-bold rounded-full ${sizeClass} ${bg} ${text}`}>
      {label}
    </span>
  );
}
