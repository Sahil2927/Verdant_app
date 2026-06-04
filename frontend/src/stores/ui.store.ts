import { create } from 'zustand';

interface UiState {
  fabOpen: boolean;
  setFabOpen: (open: boolean) => void;
  toggleFab: () => void;
}

export const useUiStore = create<UiState>((set) => ({
  fabOpen: false,
  setFabOpen: (fabOpen) => set({ fabOpen }),
  toggleFab: () => set((s) => ({ fabOpen: !s.fabOpen })),
}));
