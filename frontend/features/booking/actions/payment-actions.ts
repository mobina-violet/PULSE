
"use server";

import { redirect } from "next/navigation";

import { validateBooking } from "../lib/validate-booking";

export async function submitDemoPayment(
  sessionId: string,
  formData: FormData,
) {
  const rawSeats = formData.get("seats");
  const outcome = formData.get("outcome");

  const booking = validateBooking(
    sessionId,
    rawSeats,
  );

  if (!booking) {
    redirect(
      `/booking/${encodeURIComponent(sessionId)}/review`,
    );
  }

  if (
    outcome !== "success" &&
    outcome !== "cancelled"
  ) {
    redirect(
      `/booking/${sessionId}/payment?${booking.query}`,
    );
  }

  const query = new URLSearchParams({
    seats: booking.selectedIds.join(","),
    status: outcome,
  });

  redirect(
    `/booking/${sessionId}/payment/result?${query.toString()}`,
  );
}
