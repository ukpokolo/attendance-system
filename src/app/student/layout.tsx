'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Sidebar } from '@/components/Sidebar';
import { getUser } from '@/lib/auth';

export default function StudentLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();

  useEffect(() => {
    const user = getUser();
    if (!user || user.role !== 'student') router.replace('/login');
  }, [router]);

  return (
    <div className="flex min-h-screen">
      <Sidebar role="student" />
      <main className="ml-[280px] flex-1 min-h-screen bg-[#F7F9FB]">{children}</main>
    </div>
  );
}
