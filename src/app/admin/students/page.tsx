'use client';

import { useQuery } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { client } from '@/lib/api/client';
import type { Cohort, User } from '@/types';
import { UserPlus, Users } from 'lucide-react';

export default function AdminStudentsPage() {
  const router = useRouter();

  const { data: students = [], isLoading } = useQuery({
    queryKey: ['students'],
    queryFn: async () => (await client.get<User[]>('/users?role=student')).data,
  });

  const { data: cohorts = [] } = useQuery({
    queryKey: ['cohorts'],
    queryFn: async () => (await client.get<Cohort[]>('/cohorts')).data,
  });

  const getCohortName = (id: number | null) => cohorts.find((c) => c.id === id)?.name ?? '—';

  return (
    <div className="p-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1
            className="text-2xl font-bold text-slate-900 tracking-tight"
            style={{ fontFamily: 'var(--font-plus-jakarta, sans-serif)' }}
          >
            Students
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            {students.length} enrolled student{students.length !== 1 ? 's' : ''}
          </p>
        </div>
        <button
          onClick={() => router.push('/admin/students/new')}
          className="flex items-center gap-2 px-4 py-2.5 bg-indigo-600 text-white text-sm font-semibold rounded-lg hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-600/20"
        >
          <UserPlus className="w-[18px] h-[18px]" />
          Add Student
        </button>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-[0px_4px_6px_-1px_rgba(15,23,42,0.05)]">
        {isLoading ? (
          <div className="divide-y divide-slate-100">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="flex items-center gap-4 px-6 py-4 animate-pulse">
                <div className="w-10 h-10 rounded-full bg-slate-100" />
                <div className="flex-1">
                  <div className="h-4 bg-slate-100 rounded w-40 mb-1.5" />
                  <div className="h-3 bg-slate-50 rounded w-28" />
                </div>
              </div>
            ))}
          </div>
        ) : students.length === 0 ? (
          <div className="py-20 text-center text-slate-400">
            <Users className="w-10 h-10 mx-auto mb-2" />
            No students yet
          </div>
        ) : (
          <>
            <div className="bg-slate-50 border-b border-slate-100 grid grid-cols-4 px-6 py-3 gap-4">
              {['Student', 'Email', 'Cohort', 'Enrolled'].map((h) => (
                <span key={h} className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  {h}
                </span>
              ))}
            </div>
            <div className="divide-y divide-slate-100">
              {students.map((s) => (
                <div
                  key={s.id}
                  className="grid grid-cols-4 gap-4 px-6 py-4 hover:bg-slate-50/50 transition-colors items-center"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center text-sm font-bold flex-shrink-0">
                      {s.avatarInitials}
                    </div>
                    <span className="font-medium text-slate-800 text-sm">{s.name}</span>
                  </div>
                  <span className="text-sm text-slate-500 truncate">{s.email}</span>
                  <span className="text-sm text-slate-600 truncate">
                    {getCohortName(s.cohortId)}
                  </span>
                  <span className="text-sm text-slate-400">{s.enrolledDate ?? '—'}</span>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
