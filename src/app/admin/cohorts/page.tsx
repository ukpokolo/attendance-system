'use client';

import { useQuery } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { client } from '@/lib/api/client';
import type { Cohort, User } from '@/types';
import { Plus, Layers, User as UserIcon, Users, CalendarRange } from 'lucide-react';

export default function AdminCohortsPage() {
  const router = useRouter();

  const { data: cohorts = [], isLoading } = useQuery({
    queryKey: ['cohorts'],
    queryFn: async () => (await client.get<Cohort[]>('/cohorts')).data,
  });

  const { data: students = [] } = useQuery({
    queryKey: ['students'],
    queryFn: async () => (await client.get<User[]>('/users?role=student')).data,
  });

  const getStudentCount = (cohortId: number) =>
    students.filter((s) => s.cohortId === cohortId).length;

  return (
    <div className="p-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1
            className="text-2xl font-bold text-slate-900 tracking-tight"
            style={{ fontFamily: 'var(--font-plus-jakarta, sans-serif)' }}
          >
            Cohorts
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            {cohorts.length} active cohort{cohorts.length !== 1 ? 's' : ''}
          </p>
        </div>
        <button
          onClick={() => router.push('/admin/cohorts/new')}
          className="flex items-center gap-2 px-4 py-2.5 bg-indigo-600 text-white text-sm font-semibold rounded-lg hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-600/20"
        >
          <Plus className="w-[18px] h-[18px]" />
          New Cohort
        </button>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[...Array(2)].map((_, i) => (
            <div
              key={i}
              className="bg-white rounded-xl border border-slate-200 p-6 animate-pulse h-44"
            />
          ))}
        </div>
      ) : cohorts.length === 0 ? (
        <div className="bg-white rounded-xl border border-slate-200 py-20 text-center text-slate-400">
          <Layers className="w-10 h-10 mx-auto mb-2" />
          No cohorts yet
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {cohorts.map((c) => (
            <div
              key={c.id}
              className="bg-white rounded-xl border border-slate-200 p-5 shadow-[0px_4px_6px_-1px_rgba(15,23,42,0.05)] hover:border-indigo-200 transition-colors"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="w-10 h-10 rounded-lg bg-indigo-100 text-indigo-600 flex items-center justify-center">
                  <Layers className="w-5 h-5" />
                </div>
                <span className="px-2 py-0.5 bg-green-100 text-green-700 text-xs font-bold rounded-full">
                  Active
                </span>
              </div>
              <h3
                className="font-bold text-slate-800 text-sm mb-1"
                style={{ fontFamily: 'var(--font-plus-jakarta, sans-serif)' }}
              >
                {c.name}
              </h3>
              <p className="text-xs text-slate-500 mb-3">{c.description}</p>
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <UserIcon className="w-3.5 h-3.5" />
                  {c.instructor}
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <Users className="w-3.5 h-3.5" />
                  {getStudentCount(c.id)} student{getStudentCount(c.id) !== 1 ? 's' : ''}
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <CalendarRange className="w-3.5 h-3.5" />
                  {c.startDate} → {c.endDate}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
