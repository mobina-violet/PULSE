
"use server";

import { redirect } from "next/navigation";

import {
  validateBooking,
} from "../lib/validate-booking";


export async function submitDemoPayment(
  sessionId: string,
  formData: FormData,
) {

  // Get form data
  const rawSeats = formData.get("seats");

  const outcome = formData.get("outcome");

  const encodedSessionId =
    encodeURIComponent(sessionId);


  // Validate booking with Python API
  const booking = await validateBooking(
    sessionId,
    rawSeats,
  );


  // Invalid booking
  if (!booking) {

    redirect(
      `/booking/${encodedSessionId}/review`,
    );

  }


  // Validate payment outcome
  if (
    outcome !== "success" &&
    outcome !== "cancelled"
  ) {

    redirect(
      `/booking/${encodedSessionId}/payment?${booking.query}`,
    );

  }


  // Create result query parameters
  const query = new URLSearchParams({
    seats: booking.selectedIds.join(","),
    status: outcome,
  });


  // Redirect to demo payment result
  redirect(
    `/booking/${encodedSessionId}/payment/result?${query.toString()}`,
  );
}
