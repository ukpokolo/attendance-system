'use client';

import { useState } from 'react';
import type { DashboardHeaderProps } from '@/types';
import { Search, Bell, HelpCircle } from 'lucide-react';

export function DashboardHeader({ userName }: DashboardHeaderProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const initials = userName
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  return (
    <div className="flex items-center justify-between px-8 py-4 bg-white border-b border-slate-200">
      {/* Search bar - left */}
      <div className="relative flex-1 max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
        <input
          type="text"
          placeholder="Search attendance records"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-10 pr-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
        />
      </div>

      {/* Right side - notifications, help, user */}
      <div className="flex items-center gap-4 ml-6">
        {/* Notification bell */}
        <button
          className="relative p-2 text-slate-500 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
          aria-label="Notifications"
        >
          <Bell className="w-[22px] h-[22px]" />
          {/* Notification badge */}
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
        </button>

        {/* Help icon */}
        <button
          className="p-2 text-slate-500 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
          aria-label="Help"
        >
          <HelpCircle className="w-[22px] h-[22px]" />
        </button>

        {/* Divider */}
        <div className="w-px h-8 bg-slate-200" />

        {/* User name with avatar */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-indigo-600 flex items-center justify-center text-white text-sm font-semibold">
            {initials}
          </div>
          <span className="text-sm font-medium text-slate-700">{userName}</span>
        </div>
      </div>
    </div>
  );
}
