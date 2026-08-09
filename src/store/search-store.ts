"use client";

import { create } from "zustand";

interface SearchState {
  query: string;
  isOpen: boolean;
  recentSearches: string[];
  setQuery: (query: string) => void;
  openSearch: () => void;
  closeSearch: () => void;
  addRecent: (query: string) => void;
  clearRecent: () => void;
}

const MAX_RECENT = 6;

export const useSearchStore = create<SearchState>((set, get) => ({
  query: "",
  isOpen: false,
  recentSearches: [],
  setQuery: (query) => set({ query }),
  openSearch: () => set({ isOpen: true }),
  closeSearch: () => set({ isOpen: false }),
  addRecent: (query) => {
    const q = query.trim();
    if (!q) return;
    const recent = [q, ...get().recentSearches.filter((r) => r.toLowerCase() !== q.toLowerCase())].slice(0, MAX_RECENT);
    set({ recentSearches: recent });
  },
  clearRecent: () => set({ recentSearches: [] }),
}));
