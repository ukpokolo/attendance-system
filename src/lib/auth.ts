import { useSyncExternalStore } from 'react';
import type { User } from '@/types';

const AUTH_KEY = 'academy_user';

let cachedUser: User | null = null;
let cachedRaw: string | null = null;

function getSnapshot(): User | null {
  if (typeof window === 'undefined') return null;
  const raw = localStorage.getItem(AUTH_KEY);
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    cachedUser = raw ? (JSON.parse(raw) as User) : null;
  }
  return cachedUser;
}

function subscribe(callback: () => void) {
  window.addEventListener('storage', callback);
  return () => window.removeEventListener('storage', callback);
}

export function useUser(): User | null {
  return useSyncExternalStore(subscribe, getSnapshot, () => null);
}
export const getUser = (): User | null => {
  if (typeof window === 'undefined') return null;
  const raw = localStorage.getItem(AUTH_KEY);
  return raw ? (JSON.parse(raw) as User) : null;
};

export const setUser = (user: User): void => {
  localStorage.setItem(AUTH_KEY, JSON.stringify(user));
};

export const clearUser = (): void => {
  localStorage.removeItem(AUTH_KEY);
};

export const requireRole = (role: 'student' | 'admin'): User | null => {
  const user = getUser();
  if (!user || user.role !== role) return null;
  return user;
};
