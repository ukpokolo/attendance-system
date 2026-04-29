'use client';

import { useForm } from 'react-hook-form';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { createStudent } from '@/lib/api/users';
import type { StudentFormValues, StudentFormProps } from '@/types';
import { CheckCircle } from 'lucide-react';

export function StudentForm({ cohorts }: StudentFormProps) {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<StudentFormValues>();

  const onSubmit = async (values: StudentFormValues) => {
    setSubmitting(true);
    try {
      await createStudent({
        name: values.name,
        email: values.email,
        password: values.password,
        cohortId: Number(values.cohortId),
        enrolledDate: new Date().toISOString().split('T')[0],
      });
      setSuccess(true);
      setTimeout(() => router.push('/admin/students'), 1000);
    } catch {
      alert('Failed to create student');
    } finally {
      setSubmitting(false);
    }
  };

  if (success) {
    return (
      <div className="flex flex-col items-center gap-3 py-10">
        <CheckCircle className="text-green-600 w-12 h-12" />
        <p className="font-bold text-slate-700">Student created! Redirecting…</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      {/* Full Name */}
      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-1.5">Full Name</label>
        <input
          {...register('name', { required: 'Name is required' })}
          className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-colors"
          placeholder="Ada Okafor"
        />
        {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
      </div>

      {/* Email */}
      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-1.5">Email Address</label>
        <input
          type="email"
          {...register('email', { required: 'Email is required' })}
          className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-colors"
          placeholder="ada@academy.com"
        />
        {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
      </div>

      {/* Password */}
      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-1.5">
          Temporary Password
        </label>
        <input
          type="password"
          {...register('password', {
            required: 'Password is required',
            minLength: { value: 6, message: 'Min 6 characters' },
          })}
          className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-colors"
          placeholder="••••••••"
        />
        {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>}
      </div>

      {/* Cohort */}
      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-1.5">
          Assign to Cohort
        </label>
        <select
          {...register('cohortId', { required: 'Select a cohort' })}
          className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-colors"
        >
          <option value="">Select cohort…</option>
          {cohorts.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
        {errors.cohortId && <p className="text-red-500 text-xs mt-1">{errors.cohortId.message}</p>}
      </div>

      <div className="flex gap-3 pt-2">
        <button
          type="button"
          onClick={() => router.back()}
          className="flex-1 py-2.5 border border-slate-200 text-slate-600 rounded-lg text-sm font-semibold hover:bg-slate-50 transition-colors"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={submitting}
          className="flex-1 py-2.5 bg-indigo-600 text-white rounded-lg text-sm font-semibold hover:bg-indigo-700 disabled:opacity-60 transition-colors"
        >
          {submitting ? 'Creating…' : 'Create Student'}
        </button>
      </div>
    </form>
  );
}
