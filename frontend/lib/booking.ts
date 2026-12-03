
import "server-only";

import {
  apiRequest,
  type BookingQuoteRequest,
} from "@/lib/api";


export type BookingResponse = {
  bookingId: number;
  sessionId: string;
  seats: string[];
  totalPrice: number;

  status: "confirmed";
  paymentStatus: "succeeded";
  paymentMode: "simulation";
};


export type BookingDetails = BookingResponse & {
  eventTitle: string;
  venue: string;
  date: string;
  time: string;
};


// Create Booking
export function createBooking(
  payload: BookingQuoteRequest,
  token: string,
) {

  return apiRequest<BookingResponse>(
    "/api/v1/bookings",
    {
      method: "POST",
      body: payload,
      token,
    },
  );
}


// Get User Bookings
export function getMyBookings(token: string) {

  return apiRequest<BookingDetails[]>(
    "/api/v1/bookings",
    { token },
  );
}


// Get Booking Details
export function getBooking(
  bookingId: number,
  token: string,
) {

  return apiRequest<BookingDetails>(
    `/api/v1/bookings/${bookingId}`,
    { token },
  );
}
