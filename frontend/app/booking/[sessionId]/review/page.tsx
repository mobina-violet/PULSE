
import type { Metadata } from "next";
import Link from "next/link";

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

export default async function ReviewPage({
  params,
  searchParams,
}: ReviewPageProps) {

  const { sessionId } = await params;
  const query = await searchParams;

  const booking = validateBooking(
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

        <Link
          href={`/booking/${sessionId}`}
          className="mb-8 inline-flex items-center gap-2 text-sm text-muted hover:text-primary"
        >
          <ArrowRight size={17} aria-hidden="true" />
          بازگشت به انتخاب صندلی
        </Link>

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
          <section className="rounded-card border border-error/30 bg-surface p-6">

            <h2 className="font-bold text-error">
              اطلاعات رزرو معتبر نیست.
            </h2>

            <p className="mt-3 text-sm text-muted">
              لطفاً سانس و صندلی‌های خود را دوباره انتخاب کن.
            </p>

          </section>
        ) : (
          <section className="rounded-card border border-border bg-surface p-5 sm:p-8">

            {/* Event information */}
            <div className="flex items-center gap-4 border-b border-border pb-6">

              <span className="grid size-14 place-items-center rounded-2xl bg-primary/10 text-primary">
                <Ticket size={27} aria-hidden="true" />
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

            {/* Selected seats */}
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

            {/* Order total */}
            <div className="mt-6 border-t border-border pt-6">

              <div className="flex justify-between gap-3 text-sm text-muted">

                <span>تعداد بلیت</span>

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

            {/* Payment method */}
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

            <Link
              href={`/booking/${sessionId}/payment?${booking.query}`}
              className="mt-6 flex min-h-14 items-center justify-center gap-3 rounded-full bg-primary px-5 font-bold text-primary-foreground transition-colors hover:bg-primary-hover"
            >
              ورود به درگاه پرداخت
              <ArrowUpLeft size={20} aria-hidden="true" />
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
