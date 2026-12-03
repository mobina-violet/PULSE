
import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";

import {
  CreditCard,
  ShieldCheck,
  ArrowUpLeft,
  FlaskConical,
} from "lucide-react";

import { validateBooking } from "@/features/booking/lib/validate-booking";
import { submitDemoPayment } from "@/features/booking/actions/payment-actions";

import { getCurrentUser } from "@/lib/auth";


export const metadata: Metadata = {
  title: "درگاه پرداخت آزمایشی",
  robots: {
    index: false,
    follow: false,
  },
};


type PaymentPageProps = {
  params: Promise<{
    sessionId: string;
  }>;

  searchParams: Promise<{
    seats?: string | string[];
  }>;
};


// Payment Content
async function PaymentContent({
  params,
  searchParams,
}: PaymentPageProps) {

  const { sessionId } = await params;

  const query = await searchParams;

  const encodedSessionId =
    encodeURIComponent(sessionId);


  // Authentication Check
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }


  // Validate Booking with Python
  const booking = await validateBooking(
    sessionId,
    query.seats,
  );


  if (!booking) {
    redirect(
      `/booking/${encodedSessionId}/review`,
    );
  }


  // Bind Payment Server Action
  const paymentAction = submitDemoPayment.bind(
    null,
    sessionId,
  );


  return (

    <main
      id="main-content"
      tabIndex={-1}
      className="container-pulse min-h-[85svh] py-10 sm:py-16"
    >

      <div className="mx-auto max-w-lg">

        {/* Gateway Identity */}
        <header className="mb-8 flex items-center justify-between">

          <span
            dir="ltr"
            className="font-[Arial,sans-serif] text-2xl font-black italic text-primary"
          >
            PULSE PAY
          </span>

          <ShieldCheck
            size={28}
            className="text-secondary"
            aria-hidden="true"
          />

        </header>


        {/* Payment Card */}
        <section className="rounded-card border border-secondary/30 bg-surface p-6 sm:p-8">

          {/* Demo Payment Notice */}
          <div className="mb-6 flex items-center gap-3 rounded-2xl border border-secondary/20 bg-secondary/10 p-4">

            <FlaskConical
              size={22}
              className="shrink-0 text-secondary"
              aria-hidden="true"
            />

            <p className="text-xs leading-6 text-muted">
              این درگاه فقط برای شبیه‌سازی پرداخت
              طراحی شده است و به شبکه بانکی متصل نیست.
            </p>

          </div>


          <h1 className="text-2xl font-black">
            پرداخت سفارش
          </h1>

          <p className="mt-3 text-sm text-muted">
            اطلاعات تراکنش آزمایشی
          </p>


          {/* Authenticated User */}
          <div className="mt-5 flex items-center gap-3 rounded-xl border border-primary/20 bg-primary/5 p-4">

            <ShieldCheck
              size={20}
              className="shrink-0 text-primary"
              aria-hidden="true"
            />

            <div>

              <p className="text-xs text-muted">
                حساب کاربری تأییدشده
              </p>

              <p className="mt-1 text-sm font-bold">
                {user.name || "کاربر پالس"}
              </p>

            </div>

          </div>


          {/* Payment Details */}
          <dl className="my-8 space-y-5 border-y border-border py-6">

            {/* Merchant */}
            <div className="flex justify-between gap-3 text-sm">

              <dt className="text-muted">
                پذیرنده
              </dt>

              <dd className="font-bold">
                PULSE
              </dd>

            </div>


            {/* Event */}
            <div className="flex justify-between gap-3 text-sm">

              <dt className="text-muted">
                رویداد
              </dt>

              <dd>
                {booking.event.title}
              </dd>

            </div>


            {/* Session */}
            <div className="flex justify-between gap-3 text-sm">

              <dt className="text-muted">
                ساعت سانس
              </dt>

              <dd>
                {booking.session.time}
              </dd>

            </div>


            {/* Selected Seats */}
            <div className="flex justify-between gap-3 text-sm">

              <dt className="text-muted">
                صندلی‌ها
              </dt>

              <dd dir="ltr">
                {booking.selectedIds.join(" · ")}
              </dd>

            </div>


            {/* Ticket Count */}
            <div className="flex justify-between gap-3 text-sm">

              <dt className="text-muted">
                تعداد بلیت
              </dt>

              <dd>
                {booking.selectedIds.length.toLocaleString("fa-IR")}
                {" "}عدد
              </dd>

            </div>


            {/* Total Price */}
            <div className="flex flex-wrap items-center justify-between gap-3">

              <dt className="text-sm font-bold">
                مبلغ پرداخت
              </dt>

              <dd className="text-2xl font-black text-primary">

                {booking.totalPrice.toLocaleString("fa-IR")}

                <span className="ms-2 text-xs">
                  تومان
                </span>

              </dd>

            </div>

          </dl>


          {/* Demo Card */}
          <div className="mb-6 rounded-2xl border border-border bg-background p-5">

            <div className="mb-5 flex items-center justify-between">

              <CreditCard
                className="text-secondary"
                size={30}
                aria-hidden="true"
              />

              <span
                lang="en"
                className="font-brand text-xs text-primary"
              >
                DEMO CARD
              </span>

            </div>


            <p
              dir="ltr"
              className="font-brand text-center text-sm tracking-widest text-muted"
            >
              XXXX · XXXX · XXXX · XXXX
            </p>


            <p className="mt-4 text-center text-xs text-muted">
              کارت آزمایشی — بدون اطلاعات بانکی
            </p>

          </div>


          {/* Payment Actions */}
          <form
            action={paymentAction}
            className="space-y-3"
          >

            {/* Selected Seat IDs */}
            <input
              type="hidden"
              name="seats"
              value={booking.selectedIds.join(",")}
            />


            {/* Submit Payment */}
            <button
              type="submit"
              name="outcome"
              value="success"
              className="flex min-h-14 w-full items-center justify-center gap-3 rounded-full bg-primary px-4 font-bold text-primary-foreground transition-colors hover:bg-primary-hover"
            >

              پرداخت آزمایشی

              <ArrowUpLeft
                size={20}
                aria-hidden="true"
              />

            </button>


            {/* Cancel Payment */}
            <button
              type="submit"
              name="outcome"
              value="cancelled"
              className="min-h-12 w-full rounded-full border border-border text-sm text-muted transition-colors hover:border-error/50 hover:text-error"
            >
              انصراف از پرداخت
            </button>

          </form>


          {/* Payment Notice */}
          <p className="mt-5 text-center text-xs leading-6 text-muted">
            در صورت موفقیت پرداخت آزمایشی، سفارش
            در حساب کاربری شما ثبت خواهد شد.
          </p>

        </section>


        {/* Return to Review */}
        <Link
          href={`/booking/${encodedSessionId}/review?${booking.query}`}
          className="mt-6 block text-center text-sm text-muted hover:text-primary"
        >
          بازگشت به سفارش
        </Link>

      </div>

    </main>

  );
}


// Loading Skeleton
function PaymentSkeleton() {

  return (

    <main
      id="main-content"
      tabIndex={-1}
      className="container-pulse min-h-[85svh] py-10 sm:py-16"
    >

      <div
        role="status"
        className="mx-auto max-w-lg motion-safe:animate-pulse"
      >

        {/* Gateway Header */}
        <div className="mb-8 h-8 w-32 rounded bg-white/10" />


        {/* Payment Card Skeleton */}
        <section className="space-y-6 rounded-card border border-border bg-surface p-6 sm:p-8">

          <div className="h-16 rounded-2xl bg-secondary/10" />

          <div className="h-8 w-1/2 rounded bg-white/10" />

          <div className="h-16 rounded-xl border border-primary/10 bg-primary/5" />


          {/* Payment Details Skeleton */}
          <div className="space-y-5 border-y border-border py-6">

            <div className="h-4 w-full rounded bg-white/10" />

            <div className="h-4 w-3/4 rounded bg-white/10" />

            <div className="h-4 w-2/3 rounded bg-white/10" />

            <div className="h-4 w-1/2 rounded bg-white/10" />

            <div className="h-7 w-1/2 rounded bg-white/10" />

          </div>


          {/* Demo Card Skeleton */}
          <div className="h-32 rounded-2xl bg-background" />


          {/* Buttons Skeleton */}
          <div className="h-14 rounded-full bg-primary/10" />

          <div className="h-12 rounded-full border border-border" />

        </section>


        <span className="sr-only">
          در حال دریافت اطلاعات پرداخت...
        </span>

      </div>

    </main>

  );
}


// Main Payment Page
export default function PaymentPage({
  params,
  searchParams,
}: PaymentPageProps) {

  return (

    <Suspense fallback={<PaymentSkeleton />}>

      <PaymentContent
        params={params}
        searchParams={searchParams}
      />

    </Suspense>

  );
}
