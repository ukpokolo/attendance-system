'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Sidebar } from '@/components/Sidebar';
import { getUser } from '@/lib/auth';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();

  useEffect(() => {
    const user = getUser();
    if (!user || user.role !== 'admin') router.replace('/login');
  }, [router]);

  return (
    <div className="flex min-h-screen">
      <Sidebar role="admin" />
      <main className="ml-[280px] flex-1 min-h-screen bg-[#F7F9FB]">{children}</main>
    </div>
  );
}
