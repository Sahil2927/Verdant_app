import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { ThemePreference } from '@/models';

interface SettingsState {
  notificationsEnabled: boolean;
  theme: ThemePreference;
  setNotificationsEnabled: (enabled: boolean) => void;
  setTheme: (theme: ThemePreference) => void;
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      notificationsEnabled: true,
      theme: 'system',
      setNotificationsEnabled: (notificationsEnabled) => set({ notificationsEnabled }),
      setTheme: (theme) => set({ theme }),
    }),
    { name: 'verdant-settings' },
  ),
);
