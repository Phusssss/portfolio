"use client";

import { create } from "zustand";
import type { User, Portfolio } from "@/types";

interface AppState {
  user: User | null;
  portfolios: Portfolio[];
  currentPortfolio: Portfolio | null;
  setUser: (user: User | null) => void;
  setPortfolios: (portfolios: Portfolio[]) => void;
  setCurrentPortfolio: (portfolio: Portfolio | null) => void;
  addPortfolio: (portfolio: Portfolio) => void;
  updatePortfolio: (portfolio: Portfolio) => void;
  removePortfolio: (id: string) => void;
}

export const useAppStore = create<AppState>((set) => ({
  user: null,
  portfolios: [],
  currentPortfolio: null,
  setUser: (user) => set({ user }),
  setPortfolios: (portfolios) => set({ portfolios }),
  setCurrentPortfolio: (portfolio) => set({ currentPortfolio: portfolio }),
  addPortfolio: (portfolio) =>
    set((state) => ({ portfolios: [...state.portfolios, portfolio] })),
  updatePortfolio: (portfolio) =>
    set((state) => ({
      portfolios: state.portfolios.map((p) =>
        p.id === portfolio.id ? portfolio : p
      ),
    })),
  removePortfolio: (id) =>
    set((state) => ({
      portfolios: state.portfolios.filter((p) => p.id !== id),
    })),
}));
