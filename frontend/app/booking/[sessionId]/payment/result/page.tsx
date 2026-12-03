
import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { redirect, notFound } from "next/navigation";

import {
  CheckCircle2,
  XCircle,
  Ticket,
  CalendarDays,
  Clock3,
  MapPin,
} from "lucide-react";

import { getAccessToken, getCurrentUser } from "@/lib/auth";
import { getBooking } from "@/lib/booking";
import { ApiError } from "@/lib/api";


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
    bookingId?: string | string[];
    status?: string | string[];
  }>;
};


async function PaymentResultContent({
  params,
  searchParams,
}: PaymentResultProps) {

  const { sessionId } = await params;
  const query = await searchParams;

  const token = await getAccessToken();
  const user = await getCurrentUser();

  if (!token || !user) {
    redirect("/login");
  }

  const basePath =
    `/booking/${encodeURIComponent(sessionId)}`;


  // Cancelled Payment
  if (query.status === "cancelled") {

    return (
      <main
        id="main-content"
        tabIndex={-1}
        className="container-pulse min-h-[80svh] py-16"
      >
        <section className="mx-auto max-w-lg rounded-card border border-border bg-surface p-8 text-center">

          <XCircle
            size={50}
            className="mx-auto mb-6 text-error"
            aria-hidden="true"
          />

          <h1 className="text-2xl font-black">
            پرداخت لغو شد
          </h1>

          <p className="mt-4 text-sm leading-7 text-muted">
            هیچ سفارش جدیدی ثبت نشده و هیچ مبلغی
            از حساب شما کسر نشده است.
          </p>

          <Link
            href={basePath}
            className="mt-8 flex min-h-14 items-center justify-center rounded-full bg-primary font-bold text-primary-foreground"
          >
            انتخاب مجدد صندلی
          </Link>

        </section>
      </main>
    );

  }


  // Validate Booking ID
  if (
    typeof query.bookingId !== "string" ||
    !/^[1-9][0-9]*$/.test(query.bookingId)
  ) {
    notFound();
  }

  const bookingId = Number(query.bookingId);

  if (!Number.isSafeInteger(bookingId)) {
    notFound();
  }


  // Read Confirmed Booking
  let booking;

  try {

    booking = await getBooking(
      bookingId,
      token,
    );

  } catch (error) {

    if (error instanceof ApiError) {

      if (error.status === 401) {
        redirect("/login");
      }

      if (error.status === 404) {
        notFound();
      }

    }

    throw error;

  }


  if (booking.sessionId !== sessionId) {
    notFound();
  }


  const formattedDate = new Intl.DateTimeFormat(
    "fa-IR-u-ca-persian",
    {
      dateStyle: "long",
      timeZone: "UTC",
    },
  ).format(new Date(booking.date));


  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="container-pulse min-h-[80svh] py-12 sm:py-20"
    >

      <div className="mx-auto max-w-lg">

        <header className="mb-10 text-center">

          <span className="mx-auto mb-6 grid size-20 place-items-center rounded-full bg-primary/10 text-primary">

            <CheckCircle2
              size={44}
              aria-hidden="true"
            />

          </span>

          <h1 className="text-2xl font-black sm:text-3xl">
            رزرو با موفقیت ثبت شد!
          </h1>

          <p className="mt-4 text-sm leading-7 text-muted">
            بلیت تو در حساب کاربری ذخیره شد.
            لحظه بعدی، مال توست.
          </p>

        </header>


        {/* Digital Ticket */}
        <article className="relative overflow-hidden rounded-card border border-secondary/40 bg-surface">

          <div className="bg-linear-to-br from-secondary/20 via-surface to-primary/5 p-6 sm:p-8">

            <div className="mb-8 flex items-center justify-between">

              <span className="font-brand text-2xl font-black text-primary">
                PULSE
              </span>

              <span className="font-brand text-xs text-secondary">
                DIGITAL TICKET
              </span>

            </div>


            <h2 className="text-3xl font-black">
              {booking.eventTitle}
            </h2>


            <div className="mt-8 space-y-4 text-sm">

              <p className="flex items-center gap-3">

                <MapPin
                  size={18}
                  className="text-secondary"
                  aria-hidden="true"
                />

                {booking.venue}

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

                ساعت {booking.time}

              </p>

            </div>

          </div>


          {/* Ticket Divider */}
          <div className="relative border-t-2 border-dashed border-border">

            <span className="absolute -start-3 -top-3 size-6 rounded-full bg-background" />

            <span className="absolute -end-3 -top-3 size-6 rounded-full bg-background" />

          </div>


          {/* Ticket Information */}
          <div className="space-y-6 p-6 sm:p-8">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-xs text-muted">
                  شماره سفارش
                </p>

                <p className="mt-2 font-brand text-lg font-bold text-primary">
                  PULSE-{String(booking.bookingId).padStart(6, "0")}
                </p>

              </div>

              <Ticket
                size={32}
                className="text-secondary"
                aria-hidden="true"
              />

            </div>


            <div className="flex flex-wrap justify-between gap-5">

              <div>

                <p className="text-xs text-muted">
                  صندلی‌ها
                </p>

                <p
                  dir="ltr"
                  className="mt-2 font-brand font-bold text-primary"
                >
                  {booking.seats.join(" · ")}
                </p>

              </div>

              <div>

                <p className="text-xs text-muted">
                  مبلغ شبیه‌سازی‌شده
                </p>

                <p className="mt-2 font-bold">
                  {booking.totalPrice.toLocaleString("fa-IR")}
                  {" "}تومان
                </p>

              </div>

            </div>


            <div className="rounded-xl border border-secondary/25 bg-secondary/5 p-4 text-center">

              <p className="text-xs font-bold text-secondary">
                DEMO — NOT VALID FOR ENTRY
              </p>

              <p className="mt-3 text-xs leading-6 text-muted">
                رزرو در دیتابیس ثبت شده است؛
                پرداخت شبیه‌سازی‌شده است و بلیت
                اعتبار ورود به رویداد واقعی ندارد.
              </p>

            </div>

          </div>

        </article>


        <Link
          href="/account"
          className="mt-8 flex min-h-14 items-center justify-center rounded-full bg-primary font-bold text-primary-foreground"
        >
          مشاهده بلیت‌های من
        </Link>


        <Link
          href="/events"
          className="mt-5 block text-center text-sm text-muted hover:text-primary"
        >
          کشف رویدادهای بیشتر
        </Link>

      </div>

    </main>
  );
}


export default function PaymentResult(
  props: PaymentResultProps,
) {

  return (

    <Suspense
      fallback={
        <main className="container-pulse min-h-screen py-16">

          <div className="mx-auto h-96 max-w-lg rounded-card border border-border bg-surface motion-safe:animate-pulse" />

          <p
            role="status"
            className="mt-5 text-center text-muted"
          >
            در حال دریافت بلیت...
          </p>

        </main>
      }
    >

      <PaymentResultContent {...props} />

    </Suspense>

  );
}
