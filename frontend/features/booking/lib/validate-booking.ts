
import {
  getBookingContext,
  MAX_SEATS,
} from "../data/seats-data";

export function validateBooking(
  sessionId: string,
  rawSeats: unknown,
) {
  const booking = getBookingContext(sessionId);

  if (!booking || !booking.session.available) {
    return null;
  }

  if (typeof rawSeats !== "string") {
    return null;
  }

  const selectedIds = rawSeats
    .split(",")
    .filter(Boolean);

  if (
    selectedIds.length === 0 ||
    selectedIds.length > MAX_SEATS
  ) {
    return null;
  }

  const uniqueIds = new Set(selectedIds);

  if (uniqueIds.size !== selectedIds.length) {
    return null;
  }

  const selectedSeats = booking.seats.filter(
    (seat) =>
      uniqueIds.has(seat.id) &&
      seat.status === "available",
  );

  if (selectedSeats.length !== selectedIds.length) {
    return null;
  }

  const totalPrice = selectedSeats.reduce(
    (total, seat) => total + seat.price,
    0,
  );

  const query = new URLSearchParams({
    seats: selectedIds.join(","),
  }).toString();

  return {
    ...booking,
    selectedIds,
    selectedSeats,
    totalPrice,
    query,
  };
}
