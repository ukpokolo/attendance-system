'use client';

import { useRouter } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import { client } from '@/lib/api/client';
import { StudentForm } from '@/components/StudentForm';
import type { Cohort } from '@/types';
import { ArrowLeft } from 'lucide-react';

export default function NewStudentPage() {
  const router = useRouter();

  const { data: cohorts = [] } = useQuery({
    queryKey: ['cohorts'],
    queryFn: async () => (await client.get<Cohort[]>('/cohorts')).data,
  });

  return (
    <div className="p-8">
      <div className="mb-6 flex items-center gap-3">
        <button
          onClick={() => router.back()}
          className="w-8 h-8 rounded-lg border border-slate-200 flex items-center justify-center text-slate-500 hover:bg-slate-100 transition-colors"
        >
          <ArrowLeft className="w-[18px] h-[18px]" />
        </button>
        <div>
          <h1
            className="text-2xl font-bold text-slate-900 tracking-tight"
            style={{ fontFamily: 'var(--font-plus-jakarta, sans-serif)' }}
          >
            Add New Student
          </h1>
          <p className="text-slate-500 text-sm mt-0.5">
            Create a new student account and assign to a cohort
          </p>
        </div>
      </div>

      <div className="max-w-lg">
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-[0px_4px_6px_-1px_rgba(15,23,42,0.05)]">
          <StudentForm cohorts={cohorts} />
        </div>
      </div>
    </div>
  );
}
