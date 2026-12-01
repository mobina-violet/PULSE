
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import {
  getBookingContext,
  MAX_SEATS,
  seatTierLabels,
} from "@/features/booking/data/seats-data";

export const metadata: Metadata = {
  title: "بررسی رزرو",
  robots: {
    index: false,
    follow: false,
  },
};

type ReviewPageProps = {
  params: Promise<{
    sessionId: string;
  }>;

  searchParams: Promise<{
    seats?: string | string[];
  }>;
};

export default async function ReviewPage({
  params,
  searchParams,
}: ReviewPageProps) {

  const { sessionId } = await params;
  const query = await searchParams;

  const booking = getBookingContext(sessionId);

  if (!booking) {
    notFound();
  }

  const { event, session, seats } = booking;

  const selectedIds =
    typeof query.seats === "string"
      ? query.seats.split(",").filter(Boolean)
      : [];

  const selectedSeats = seats.filter(
    (seat) =>
      selectedIds.includes(seat.id) &&
      seat.status === "available",
  );

  const isValid =
    session.available &&
    selectedIds.length > 0 &&
    selectedIds.length <= MAX_SEATS &&
    new Set(selectedIds).size === selectedIds.length &&
    selectedSeats.length === selectedIds.length;

  const totalPrice = selectedSeats.reduce(
    (total, seat) => total + seat.price,
    0,
  );

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="container-pulse min-h-screen py-16"
    >
      <section
        aria-labelledby="review-heading"
        className="glass mx-auto max-w-xl rounded-card p-6 sm:p-10"
      >

        <p
          lang="en"
          className="mb-4 font-brand text-xs text-secondary"
        >
          REVIEW YOUR EXPERIENCE
        </p>

        <h1
          id="review-heading"
          className="text-3xl font-black"
        >
          بررسی نهایی انتخاب‌ها
        </h1>

        {isValid ? (
          <>

            <p className="mt-5 font-bold">
              {event.title}
            </p>

            <p className="mt-2 text-sm text-muted">
              سانس {session.time}
            </p>

            <ul className="mt-6 space-y-3">

              {selectedSeats.map((seat) => (
                <li
                  key={seat.id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-border bg-background/50 p-4"
                >

                  <span>
                    <span
                      dir="ltr"
                      className="font-brand text-primary"
                    >
                      {seat.id}
                    </span>

                    <span className="ms-3 text-xs text-muted">
                      {seatTierLabels[seat.tier]}
                    </span>
                  </span>

                  <span className="text-sm">
                    {seat.price.toLocaleString("fa-IR")}
                    {" "}تومان
                  </span>

                </li>
              ))}

            </ul>

            <div className="mt-6 border-t border-border pt-6">

              <p className="text-sm text-muted">
                مبلغ کل
              </p>

              <p className="mt-2 text-3xl font-black text-primary">
                {totalPrice.toLocaleString("fa-IR")}
                {" "}تومان
              </p>

            </div>

            <p className="mt-6 text-sm leading-8 text-muted">
              انتخاب‌ها بررسی شدند.
              در این نسخه هنوز رزرو نهایی و پرداخت
              انجام نمی‌شود.
            </p>

          </>
        ) : (
          <p
            role="alert"
            className="mt-6 text-sm leading-8 text-error"
          >
            اطلاعات انتخاب صندلی معتبر نیست
            یا سانس موردنظر قابل رزرو نیست.
            لطفاً دوباره صندلی انتخاب کن.
          </p>
        )}

        <Link
          href={`/booking/${sessionId}`}
          className="mt-8 inline-flex rounded-full border border-border px-6 py-3 text-sm hover:border-secondary"
        >
          بازگشت به انتخاب صندلی
        </Link>

      </section>
    </main>
  );
}
