import { useEffect } from 'react';
import { useSettingsStore } from '@/stores/settings.store';
import type { ColorScheme } from './palettes';

type ThemePreference = 'light' | 'dark' | 'system';

function resolveScheme(pref: ThemePreference): ColorScheme {
  if (pref === 'system') {
    const prefersDark =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-color-scheme: dark)').matches;
    return prefersDark ? 'dark' : 'light';
  }
  return pref;
}

function applyScheme(scheme: ColorScheme) {
  const root = document.documentElement;
  root.classList.toggle('dark', scheme === 'dark');
}

/**
 * Resolves the active color scheme from the persisted setting (+ system
 * preference) and applies the `.dark` class on <html>. Mount once near the root.
 */
export function useColorScheme() {
  const theme = useSettingsStore((s) => s.theme);

  useEffect(() => {
    applyScheme(resolveScheme(theme));

    if (theme !== 'system') return;
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const handler = () => applyScheme(resolveScheme('system'));
    media.addEventListener('change', handler);
    return () => media.removeEventListener('change', handler);
  }, [theme]);

  return resolveScheme(theme);
}
