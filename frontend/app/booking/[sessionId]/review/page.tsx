
import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";

import {
  ArrowRight,
  ArrowUpLeft,
  CreditCard,
  Ticket,
} from "lucide-react";

import { validateBooking } from "@/features/booking/lib/validate-booking";
import { seatTierLabels } from "@/features/booking/data/seats-data";


export const metadata: Metadata = {
  title: "بررسی نهایی رزرو",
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


// Review Content
async function ReviewContent({
  params,
  searchParams,
}: ReviewPageProps) {

  const { sessionId } = await params;

  const query = await searchParams;


  // Validate booking with Python API
  const booking = await validateBooking(
    sessionId,
    query.seats,
  );


  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="container-pulse min-h-[75svh] py-10 sm:py-16"
    >

      <div className="mx-auto max-w-2xl">

        {/* Back Link */}
        <Link
          href={`/booking/${sessionId}`}
          className="mb-8 inline-flex items-center gap-2 text-sm text-muted hover:text-primary"
        >
          <ArrowRight
            size={17}
            aria-hidden="true"
          />

          بازگشت به انتخاب صندلی

        </Link>


        {/* Page Header */}
        <header className="mb-8">

          <p
            lang="en"
            className="mb-3 font-brand text-xs tracking-widest text-secondary"
          >
            CHECKOUT / 03
          </p>

          <h1 className="text-3xl font-black">
            بررسی نهایی رزرو
          </h1>

          <p className="mt-3 text-sm text-muted">
            پیش از پرداخت، اطلاعات سفارش را بررسی کن.
          </p>

        </header>


        {!booking ? (

          // Invalid Booking
          <section className="rounded-card border border-error/30 bg-surface p-6">

            <h2 className="font-bold text-error">
              اطلاعات رزرو معتبر نیست.
            </h2>

            <p className="mt-3 text-sm leading-7 text-muted">
              ممکن است صندلی‌های انتخاب‌شده دیگر آزاد نباشند
              یا اطلاعات رزرو نامعتبر باشد.
              لطفاً سانس و صندلی‌های خود را دوباره انتخاب کن.
            </p>

            <Link
              href={`/booking/${sessionId}`}
              className="mt-6 inline-flex rounded-full bg-primary px-6 py-3 text-sm font-bold text-primary-foreground"
            >
              انتخاب مجدد صندلی
            </Link>

          </section>

        ) : (

          <section className="rounded-card border border-border bg-surface p-5 sm:p-8">

            {/* Event Information */}
            <div className="flex items-center gap-4 border-b border-border pb-6">

              <span className="grid size-14 place-items-center rounded-2xl bg-primary/10 text-primary">

                <Ticket
                  size={27}
                  aria-hidden="true"
                />

              </span>

              <div>

                <h2 className="text-xl font-black">
                  {booking.event.title}
                </h2>

                <p className="mt-2 text-sm text-muted">
                  {booking.event.venue} · سانس{" "}
                  {booking.session.time}
                </p>

              </div>

            </div>


            {/* Selected Seats */}
            <h3 className="mb-4 mt-6 text-sm font-bold">
              صندلی‌های انتخاب‌شده
            </h3>


            <ul className="space-y-3">

              {booking.selectedSeats.map((seat) => (

                <li
                  key={seat.id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-border bg-background/50 p-4"
                >

                  <div className="flex items-center gap-3">

                    <span
                      dir="ltr"
                      className="font-brand font-bold text-primary"
                    >
                      {seat.id}
                    </span>

                    <span className="text-xs text-muted">
                      {seatTierLabels[seat.tier]}
                    </span>

                  </div>


                  <span className="text-sm">

                    {seat.price.toLocaleString("fa-IR")}

                    {" "}تومان

                  </span>

                </li>

              ))}

            </ul>


            {/* Order Total */}
            <div className="mt-6 border-t border-border pt-6">

              <div className="flex justify-between gap-3 text-sm text-muted">

                <span>
                  تعداد بلیت
                </span>

                <span>
                  {booking.selectedSeats.length.toLocaleString("fa-IR")}
                  {" "}عدد
                </span>

              </div>


              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">

                <span className="font-bold">
                  مبلغ قابل پرداخت
                </span>

                <span className="text-2xl font-black text-primary">

                  {booking.totalPrice.toLocaleString("fa-IR")}

                  <span className="ms-2 text-xs">
                    تومان
                  </span>

                </span>

              </div>

            </div>


            {/* Booking Notice */}
            <p className="mt-5 text-xs leading-6 text-muted">
              صندلی‌ها تا زمان ثبت نهایی سفارش رزرو نشده‌اند
              و ممکن است وضعیت آن‌ها تغییر کند.
            </p>


            {/* Payment Method */}
            <div className="mt-8 rounded-2xl border border-secondary/30 bg-secondary/5 p-4">

              <div className="flex items-center gap-3">

                <CreditCard
                  className="text-secondary"
                  aria-hidden="true"
                />

                <div>

                  <p className="text-sm font-bold">
                    درگاه پرداخت آزمایشی
                  </p>

                  <p
                    lang="en"
                    className="mt-1 font-brand text-xs text-muted"
                  >
                    PULSE PAY
                  </p>

                </div>

              </div>

            </div>


            {/* Continue to Payment */}
            <Link
              href={`/booking/${sessionId}/payment?${booking.query}`}
              className="mt-6 flex min-h-14 items-center justify-center gap-3 rounded-full bg-primary px-5 font-bold text-primary-foreground transition-colors hover:bg-primary-hover"
            >

              ورود به درگاه پرداخت

              <ArrowUpLeft
                size={20}
                aria-hidden="true"
              />

            </Link>


            <p className="mt-4 text-center text-xs text-muted">
              هیچ پرداخت واقعی انجام نخواهد شد.
            </p>

          </section>

        )}

      </div>

    </main>
  );
}


// Loading Skeleton
function ReviewSkeleton() {

  return (

    <main
      id="main-content"
      tabIndex={-1}
      className="container-pulse min-h-[75svh] py-10 sm:py-16"
    >

      <div
        role="status"
        className="mx-auto max-w-2xl motion-safe:animate-pulse"
      >

        {/* Back Link Skeleton */}
        <div className="mb-8 h-4 w-44 rounded bg-white/10" />


        {/* Header Skeleton */}
        <div className="mb-3 h-3 w-24 rounded bg-white/10" />

        <div className="mb-4 h-9 w-2/3 rounded bg-white/10" />

        <div className="mb-8 h-4 w-3/4 rounded bg-white/10" />


        {/* Order Skeleton */}
        <section className="space-y-6 rounded-card border border-border bg-surface p-5 sm:p-8">

          <div className="flex items-center gap-4 border-b border-border pb-6">

            <div className="size-14 rounded-2xl bg-white/5" />

            <div className="flex-1 space-y-3">

              <div className="h-6 w-1/2 rounded bg-white/10" />

              <div className="h-4 w-3/4 rounded bg-white/10" />

            </div>

          </div>


          {/* Seat Skeletons */}
          {Array.from({ length: 2 }).map((_, index) => (

            <div
              key={index}
              className="h-16 rounded-xl border border-border bg-background/50"
            />

          ))}


          {/* Total Price Skeleton */}
          <div className="space-y-5 border-t border-border pt-6">

            <div className="h-4 w-1/3 rounded bg-white/10" />

            <div className="h-8 w-1/2 rounded bg-white/10" />

          </div>


          {/* Payment Button Skeleton */}
          <div className="h-14 rounded-full bg-primary/10" />

        </section>

        <span className="sr-only">
          در حال بررسی اطلاعات سفارش...
        </span>

      </div>

    </main>

  );
}


// Main Review Page
export default function ReviewPage({
  params,
  searchParams,
}: ReviewPageProps) {

  return (

    <Suspense fallback={<ReviewSkeleton />}>

      <ReviewContent
        params={params}
        searchParams={searchParams}
      />

    </Suspense>

  );
}
