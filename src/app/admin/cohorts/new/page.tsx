'use client';

import { useRouter } from 'next/navigation';
import { CohortForm } from '@/components/CohortForm';
import { ArrowLeft } from 'lucide-react';

export default function NewCohortPage() {
  const router = useRouter();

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
            Create New Cohort
          </h1>
          <p className="text-slate-500 text-sm mt-0.5">
            Set up a new cohort for student enrollment
          </p>
        </div>
      </div>

      <div className="max-w-lg">
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-[0px_4px_6px_-1px_rgba(15,23,42,0.05)]">
          <CohortForm />
        </div>
      </div>
    </div>
  );
}
