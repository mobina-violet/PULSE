
import { createStore } from "zustand/vanilla";

import {
  MAX_SEATS,
  type Seat,
} from "../data/seats-data";

type BookingState = {
  selectedIds: string[];

  toggleSeat: (seatId: string) => void;

  removeSeat: (seatId: string) => void;

  clearSeats: () => void;
};

export function createBookingStore(
  seats: readonly Seat[],
) {
  return createStore<BookingState>()((set) => ({
    selectedIds: [],

    toggleSeat: (seatId) =>
      set((state) => {
        const seat = seats.find(
          (item) => item.id === seatId,
        );

        if (!seat || seat.status === "reserved") {
          return state;
        }

        const isSelected =
          state.selectedIds.includes(seatId);

        if (isSelected) {
          return {
            selectedIds: state.selectedIds.filter(
              (id) => id !== seatId,
            ),
          };
        }

        if (state.selectedIds.length >= MAX_SEATS) {
          return state;
        }

        return {
          selectedIds: [
            ...state.selectedIds,
            seatId,
          ],
        };
      }),

    removeSeat: (seatId) =>
      set((state) => ({
        selectedIds: state.selectedIds.filter(
          (id) => id !== seatId,
        ),
      })),

    clearSeats: () =>
      set({
        selectedIds: [],
      }),
  }));
}
