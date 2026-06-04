import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Session, User } from '@/models';

interface AuthState {
  session: Session | null;
  setSession: (session: Session) => void;
  clearSession: () => void;
  user: () => User | null;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      session: null,
      setSession: (session) => set({ session }),
      clearSession: () => set({ session: null }),
      user: () => get().session?.user ?? null,
    }),
    { name: 'verdant-auth' },
  ),
);
