/**
 * Home feature store (Zustand)
 *
 * Convention — one store file per feature under `src/features/<name>/store/`:
 *   1. `initialState`  — plain object, so `reset()` can restore it.
 *   2. `create(...)`   — state + actions colocated. Actions live INSIDE the store.
 *   3. Components select the smallest slice they need: `useHomeStore((s) => s.foo)`.
 *      Never `const store = useHomeStore()` — that re-renders on every change.
 */

import { create } from "zustand";

const initialState = {
  banners: [],
  selectedTab: "all",
  isLoading: false,
};

export const useHomeStore = create((set) => ({
  ...initialState,

  // --- actions: keep them pure state transitions; no API calls here.
  setBanners: (banners) => set({ banners }),
  selectTab: (selectedTab) => set({ selectedTab }),
  setLoading: (isLoading) => set({ isLoading }),

  // functional update when next state depends on previous
  toggleLoading: () => set((state) => ({ isLoading: !state.isLoading })),

  reset: () => set(initialState),
}));
