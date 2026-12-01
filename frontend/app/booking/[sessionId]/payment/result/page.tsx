
import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";

import {
  CheckCircle2,
  XCircle,
  Ticket,
  CalendarDays,
  Clock3,
  MapPin,
} from "lucide-react";

import { validateBooking } from "@/features/booking/lib/validate-booking";

export const metadata: Metadata = {
  title: "نتیجه پرداخت",
  robots: {
    index: false,
    follow: false,
  },
};

type PaymentResultProps = {
  params: Promise<{
    sessionId: string;
  }>;

  searchParams: Promise<{
    seats?: string | string[];
    status?: string | string[];
  }>;
};

export default async function PaymentResult({
  params,
  searchParams,
}: PaymentResultProps) {

  const { sessionId } = await params;
  const query = await searchParams;

  const booking = validateBooking(
    sessionId,
    query.seats,
  );

  if (!booking) {
    redirect(`/booking/${sessionId}/review`);
  }

  if (
    query.status !== "success" &&
    query.status !== "cancelled"
  ) {
    redirect(
      `/booking/${sessionId}/payment?${booking.query}`,
    );
  }

  const isSuccess = query.status === "success";

  const formattedDate = new Intl.DateTimeFormat(
    "fa-IR-u-ca-persian",
    {
      dateStyle: "long",
      timeZone: "UTC",
    },
  ).format(new Date(booking.session.date));

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="container-pulse min-h-[80svh] py-12 sm:py-20"
    >
      <div className="mx-auto max-w-lg">

        {isSuccess ? (
          <>

            {/* Success message */}
            <header className="mb-10 text-center">

              <span className="mx-auto mb-6 grid size-20 place-items-center rounded-full bg-primary/10 text-primary">

                <CheckCircle2
                  size={44}
                  aria-hidden="true"
                />

              </span>

              <h1 className="text-2xl font-black sm:text-3xl">
                پرداخت آزمایشی موفق بود!
              </h1>

              <p className="mt-4 text-sm leading-7 text-muted">
                بلیت نمایشی شما آماده است.
                لحظه بعدی، مال توست.
              </p>

            </header>

            {/* Digital ticket */}
            <article
              aria-labelledby="ticket-heading"
              className="relative overflow-hidden rounded-card border border-secondary/40 bg-surface"
            >

              {/* Ticket top */}
              <div className="bg-linear-to-br from-secondary/20 via-surface to-primary/5 p-6 sm:p-8">

                <div className="mb-8 flex items-center justify-between">

                  <span
                    dir="ltr"
                    className="font-[Arial,sans-serif] text-2xl font-black italic text-primary"
                  >
                    PULSE
                  </span>

                  <span
                    lang="en"
                    className="font-brand text-xs text-secondary"
                  >
                    DEMO TICKET
                  </span>

                </div>

                <h2
                  id="ticket-heading"
                  className="text-3xl font-black"
                >
                  {booking.event.title}
                </h2>

                <p className="mt-3 text-sm text-muted">
                  بلیت دیجیتال رویداد
                </p>

                <div className="mt-8 space-y-4 text-sm">

                  <p className="flex items-center gap-3">

                    <MapPin
                      size={18}
                      className="text-secondary"
                      aria-hidden="true"
                    />

                    {booking.event.venue}

                  </p>

                  <p className="flex items-center gap-3">

                    <CalendarDays
                      size={18}
                      className="text-secondary"
                      aria-hidden="true"
                    />

                    {formattedDate}

                  </p>

                  <p className="flex items-center gap-3">

                    <Clock3
                      size={18}
                      className="text-secondary"
                      aria-hidden="true"
                    />

                    ساعت {booking.session.time}

                  </p>

                </div>

              </div>

              {/* Perforated ticket divider */}
              <div className="relative border-t-2 border-dashed border-border">

                <span
                  aria-hidden="true"
                  className="absolute -start-3 -top-3 size-6 rounded-full bg-background"
                />

                <span
                  aria-hidden="true"
                  className="absolute -end-3 -top-3 size-6 rounded-full bg-background"
                />

              </div>

              {/* Ticket details */}
              <div className="p-6 sm:p-8">

                <div className="flex flex-wrap items-center justify-between gap-4">

                  <div>

                    <p className="text-xs text-muted">
                      صندلی‌ها
                    </p>

                    <p
                      dir="ltr"
                      className="mt-2 font-brand text-lg font-bold text-primary"
                    >
                      {booking.selectedIds.join(" · ")}
                    </p>

                  </div>

                  <div>

                    <p className="text-xs text-muted">
                      مبلغ شبیه‌سازی‌شده
                    </p>

                    <p className="mt-2 text-lg font-bold">
                      {booking.totalPrice.toLocaleString("fa-IR")}
                      {" "}تومان
                    </p>

                  </div>

                </div>

                <div className="mt-6 flex items-center justify-center gap-3 rounded-2xl border border-dashed border-secondary/30 bg-background/50 p-5">

                  <Ticket
                    className="text-secondary"
                    size={28}
                    aria-hidden="true"
                  />

                  <p
                    lang="en"
                    className="font-brand text-xs tracking-widest text-secondary"
                  >
                    DEMO — NOT VALID FOR ENTRY
                  </p>

                </div>

                <p className="mt-4 text-center text-xs leading-6 text-muted">
                  این بلیت آزمایشی است و اعتبار ورود
                  به رویداد ندارد.
                </p>

              </div>

            </article>

            {/* Success navigation */}
            <Link
              href="/events"
              className="mt-8 flex min-h-14 items-center justify-center rounded-full bg-primary font-bold text-primary-foreground hover:bg-primary-hover"
            >
              کشف تجربه‌های بیشتر
            </Link>

            <Link
              href="/"
              className="mt-4 block text-center text-sm text-muted hover:text-primary"
            >
              بازگشت به صفحه اصلی
            </Link>

          </>
        ) : (
          <section className="rounded-card border border-border bg-surface p-8 text-center">

            <span className="mx-auto mb-6 grid size-20 place-items-center rounded-full bg-error/10 text-error">

              <XCircle
                size={44}
                aria-hidden="true"
              />

            </span>

            <h1 className="text-2xl font-black">
              پرداخت لغو شد
            </h1>

            <p className="mt-4 text-sm leading-7 text-muted">
              پرداخت آزمایشی تکمیل نشد.
              هیچ مبلغی از حساب شما کسر نشده است.
            </p>

            <Link
              href={`/booking/${sessionId}/payment?${booking.query}`}
              className="mt-8 flex min-h-14 items-center justify-center rounded-full bg-primary font-bold text-primary-foreground hover:bg-primary-hover"
            >
              تلاش مجدد برای پرداخت
            </Link>

            <Link
              href={`/booking/${sessionId}/review?${booking.query}`}
              className="mt-4 block text-sm text-muted hover:text-primary"
            >
              بازگشت به سفارش
            </Link>

          </section>
        )}

      </div>
    </main>
  );
}
