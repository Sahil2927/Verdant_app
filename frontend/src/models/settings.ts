export type ThemePreference = 'light' | 'dark' | 'system';

export interface Settings {
  notificationsEnabled: boolean;
  theme: ThemePreference;
}
