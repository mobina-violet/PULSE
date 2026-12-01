
"use client";

import { useSyncExternalStore } from "react";
import { create } from "zustand";
import { persist } from "zustand/middleware";

export type DemoTicket = {
  id: string;
  sessionId: string;
  eventTitle: string;
  venue: string;
  date: string;
  time: string;
  seats: string[];
  totalPrice: number;
};

type AccountState = {
  isLoggedIn: boolean;
  name: string;
  favorites: string[];
  tickets: DemoTicket[];

  login: () => void;
  logout: () => void;
  updateName: (name: string) => void;
  toggleFavorite: (slug: string) => void;
  addTicket: (ticket: DemoTicket) => void;
};

export const useAccountStore = create<AccountState>()(
  persist(
    (set) => ({
      isLoggedIn: false,
      name: "کاربر پالس",
      favorites: [],
      tickets: [],

      login: () =>
        set({ isLoggedIn: true }),

      logout: () =>
        set({ isLoggedIn: false }),

      updateName: (name) =>
        set({ name: name.trim() }),

      toggleFavorite: (slug) =>
        set((state) => ({
          favorites: state.favorites.includes(slug)
            ? state.favorites.filter(
                (item) => item !== slug,
              )
            : [...state.favorites, slug],
        })),

      addTicket: (ticket) =>
        set((state) => {
          const exists = state.tickets.some(
            (item) => item.id === ticket.id,
          );

          if (exists) return state;

          return {
            tickets: [ticket, ...state.tickets],
          };
        }),
    }),

    {
      name: "pulse-demo-account-v1",

      partialize: (state) => ({
        isLoggedIn: state.isLoggedIn,
        name: state.name,
        favorites: state.favorites,
        tickets: state.tickets,
      }),
    },
  ),
);

const subscribe = () => () => {};

export function useAccountReady() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}
