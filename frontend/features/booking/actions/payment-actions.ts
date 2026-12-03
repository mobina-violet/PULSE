
"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";

import { getAccessToken } from "@/lib/auth";
import { createBooking } from "@/lib/booking";
import { ApiError } from "@/lib/api";

import { validateBooking } from "../lib/validate-booking";


export async function submitDemoPayment(
  sessionId: string,
  formData: FormData,
) {

  const token = await getAccessToken();

  if (!token) {
    redirect("/login");
  }

  const encodedSessionId =
    encodeURIComponent(sessionId);

  const basePath = `/booking/${encodedSessionId}`;

  const outcome = formData.get("outcome");

  const rawSeats = formData.get("seats");


  if (
    outcome !== "success" &&
    outcome !== "cancelled"
  ) {
    redirect(`${basePath}/review`);
  }


  const booking = await validateBooking(
    sessionId,
    rawSeats,
  );


  if (!booking) {
    redirect(`${basePath}/review`);
  }


  // Cancelled payment
  if (outcome === "cancelled") {

    redirect(
      `${basePath}/payment/result?status=cancelled&${booking.query}`,
    );

  }


  // Successful simulated payment
  let bookingId: number;

  try {

    const result = await createBooking(
      {
        sessionId,
        seats: booking.selectedIds,
      },
      token,
    );

    bookingId = result.bookingId;

  } catch (error) {

    if (error instanceof ApiError) {

      if (error.status === 401) {
        redirect("/login");
      }

      if ([404, 409, 422].includes(error.status)) {

        redirect(
          `${basePath}/review?${booking.query}`,
        );

      }

    }

    throw error;

  }


  revalidatePath(basePath);
  revalidatePath("/account");


  redirect(
    `${basePath}/payment/result?bookingId=${bookingId}`,
  );
}
