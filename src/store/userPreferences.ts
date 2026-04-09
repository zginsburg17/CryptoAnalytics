"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export type UserMode = "beginner" | "advanced";

interface UserPreferencesState {
  mode: UserMode;
  setMode: (mode: UserMode) => void;
  toggleMode: () => void;
  hasSeenOnboarding: boolean;
  setHasSeenOnboarding: (v: boolean) => void;
}

export const useUserPreferences = create<UserPreferencesState>()(
  persist(
    (set, get) => ({
      mode: "beginner",
      setMode: (mode) => set({ mode }),
      toggleMode: () => set({ mode: get().mode === "beginner" ? "advanced" : "beginner" }),
      hasSeenOnboarding: false,
      setHasSeenOnboarding: (v) => set({ hasSeenOnboarding: v }),
    }),
    { name: "crypto-analytics-prefs" }
  )
);
