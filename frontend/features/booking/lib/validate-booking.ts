
import {
  ApiError,
  getBookingQuote,
  getSession,
} from "@/lib/api";

import { MAX_SEATS } from "../data/seats-data";


export async function validateBooking(
  sessionId: string,
  rawSeats: unknown,
) {

  // Validate input type
  if (typeof rawSeats !== "string") {
    return null;
  }


  // Convert selected seats to array
  const selectedIds = rawSeats
    .split(",")
    .map((seat) => seat.trim())
    .filter(Boolean);


  // Validate seat count
  if (
    selectedIds.length === 0 ||
    selectedIds.length > MAX_SEATS
  ) {
    return null;
  }


  // Prevent duplicate seats
  const uniqueIds = new Set(selectedIds);

  if (uniqueIds.size !== selectedIds.length) {
    return null;
  }


  try {

    // Get validated seats and price from Python
    const quote = await getBookingQuote({
      sessionId,
      seats: selectedIds,
    });


    // Get event and session details
    const booking = await getSession(sessionId);


    if (!booking.session.available) {
      return null;
    }


    const query = new URLSearchParams({
      seats: selectedIds.join(","),
    }).toString();


    return {
      event: booking.event,

      session: booking.session,

      selectedIds,

      selectedSeats: quote.seats,

      totalPrice: quote.totalPrice,

      query,
    };

  } catch (error) {

    if (
      error instanceof ApiError &&
      [404, 409, 422].includes(error.status)
    ) {
      return null;
    }

    throw error;

  }
}
