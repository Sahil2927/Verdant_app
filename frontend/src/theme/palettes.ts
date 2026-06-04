/**
 * Single source of truth for the pastel palette, mirrored from tokens.css.
 * Imported where raw hex values are needed (e.g. canvas avatar rendering).
 */
export const palette = {
  light: {
    primary: '#6CC08B',
    secondary: '#A7D7C5',
    warning: '#F6D7A7',
    ai: '#C9B6F2',
    surface: '#F7FAF7',
    canvas: '#FBFDFB',
    text: '#1A211C',
    muted: '#6B7D70',
  },
  dark: {
    primary: '#4FA378',
    secondary: '#5E8F7E',
    warning: '#C9A867',
    ai: '#9C86D9',
    surface: '#1A211C',
    canvas: '#121712',
    text: '#E7EFE9',
    muted: '#9BB0A2',
  },
} as const;

export type ColorScheme = keyof typeof palette;
