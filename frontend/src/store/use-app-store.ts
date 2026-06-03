"use client";

import { create } from "zustand";

interface AppState {
  darkMode: boolean;
  setDarkMode: (value: boolean) => void;
}

export const useAppStore = create<AppState>((set) => ({
  darkMode: false,
  setDarkMode: (value) => {
    document.documentElement.classList.toggle("dark", value);
    set({ darkMode: value });
  }
}));
