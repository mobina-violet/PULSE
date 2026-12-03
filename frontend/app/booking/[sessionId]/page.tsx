
import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";

import {
  ArrowRight,
  CalendarDays,
  Clock3,
  MapPin,
  Check,
} from "lucide-react";

import {
  ApiError,
  getSession,
  getSeats,
  type ApiSeat,
} from "@/lib/api";

import { SeatSelection } from "@/features/booking/components/seat-selection";


export const metadata: Metadata = {
  title: "انتخاب صندلی",
  description: "انتخاب جایگاه و صندلی رویداد در پالس.",
  robots: {
    index: false,
    follow: false,
  },
};


type BookingPageProps = {
  params: Promise<{
    sessionId: string;
  }>;
};


// دریافت اطلاعات سانس
async function getSessionOrNull(sessionId: string) {
  try {
    return await getSession(sessionId);
  } catch (error) {
    if (
      error instanceof ApiError &&
      error.status === 404
    ) {
      return null;
    }

    throw error;
  }
}


// Booking Content
async function BookingContent({
  params,
}: BookingPageProps) {

  const { sessionId } = await params;

  const booking = await getSessionOrNull(sessionId);

  if (!booking) {
    notFound();
  }

  const { event, session } = booking;

  let seats: ApiSeat[] = [];

  let sessionAvailable = session.available;


  // دریافت صندلی‌ها از Python
  if (sessionAvailable) {
    try {
      seats = await getSeats(sessionId);
    } catch (error) {

      if (
        error instanceof ApiError &&
        error.status === 409
      ) {
        sessionAvailable = false;
      } else {
        throw error;
      }

    }
  }


  const availableSeats = seats.filter(
    (seat) => seat.status === "available",
  );


  const canBook =
    sessionAvailable && availableSeats.length > 0;


  const formattedDate = new Intl.DateTimeFormat(
    "fa-IR-u-ca-persian",
    {
      dateStyle: "long",
      timeZone: "UTC",
    },
  ).format(new Date(session.date));


  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="container-pulse min-h-screen pb-24 pt-10"
    >

      {/* Back Link */}
      <Link
        href={`/events/${event.slug}`}
        className="mb-8 inline-flex items-center gap-2 text-sm text-muted hover:text-primary"
      >
        <ArrowRight
          size={18}
          aria-hidden="true"
        />

        بازگشت به رویداد

      </Link>


      {/* Booking Heading */}
      <header className="mb-6">

        <p
          lang="en"
          className="mb-4 font-brand text-xs tracking-widest text-secondary"
        >
          PULSE / BOOKING EXPERIENCE
        </p>

        <h1 className="text-2xl font-black sm:text-4xl">
          انتخاب صندلی
        </h1>

        <p className="mt-3 text-base font-medium text-secondary">
          {event.title}
        </p>

        <p className="mt-5 text-lg font-bold">
          انتخاب صندلی رویداد {event.title}
        </p>


        <div className="mt-5 flex flex-wrap items-center gap-5 text-sm text-muted">

          <span className="flex items-center gap-2">

            <MapPin
              size={18}
              className="text-secondary"
              aria-hidden="true"
            />

            {event.venue}

          </span>


          <span className="flex items-center gap-2">

            <CalendarDays
              size={18}
              className="text-secondary"
              aria-hidden="true"
            />

            <time dateTime={session.date}>
              {formattedDate}
            </time>

          </span>


          <span className="flex items-center gap-2">

            <Clock3
              size={18}
              className="text-secondary"
              aria-hidden="true"
            />

            <time dateTime={session.time}>
              {session.time}
            </time>

          </span>

        </div>


        {sessionAvailable && (
          <p className="mt-4 text-sm text-primary">
            {availableSeats.length.toLocaleString("fa-IR")}
            {" "}صندلی قابل رزرو
          </p>
        )}

      </header>


      {/* Booking Steps */}
      <nav
        aria-label="مراحل رزرو"
        className="mb-10 rounded-card border border-border bg-surface/50 p-4 sm:p-6"
      >

        <ol className="grid grid-cols-3 gap-3">

          <li className="flex flex-col items-center gap-2 text-center">

            <span className="grid size-10 place-items-center rounded-full bg-primary/10 text-primary">

              <Check
                size={19}
                aria-hidden="true"
              />

            </span>

            <span className="text-xs text-muted sm:text-sm">
              انتخاب سانس
            </span>

          </li>


          <li
            aria-current="step"
            className="flex flex-col items-center gap-2 text-center"
          >

            <span className="grid size-10 place-items-center rounded-full bg-primary font-brand font-bold text-primary-foreground">
              02
            </span>

            <span className="text-xs font-bold text-primary sm:text-sm">
              انتخاب صندلی
            </span>

          </li>


          <li className="flex flex-col items-center gap-2 text-center">

            <span className="grid size-10 place-items-center rounded-full border border-border font-brand text-muted">
              03
            </span>

            <span className="text-xs text-muted sm:text-sm">
              تأیید رزرو
            </span>

          </li>

        </ol>

      </nav>


      {/* Live Seat Selection */}
      {canBook ? (

        <SeatSelection
          key={`${sessionId}:${seats.map(
            (seat) => `${seat.id}:${seat.status}:${seat.price}`,
          ).join("|")}`}
          sessionId={sessionId}
          seats={seats}
        />

      ) : (

        <section className="glass rounded-card p-10 text-center">

          <h2 className="text-2xl font-bold text-error">
            در حال حاضر صندلی قابل رزرو وجود ندارد.
          </h2>

          <p className="mt-4 text-sm text-muted">
            لطفاً سانس دیگری را انتخاب کن.
          </p>

          <Link
            href={`/events/${event.slug}`}
            className="mt-6 inline-flex rounded-full bg-primary px-6 py-3 font-bold text-primary-foreground"
          >
            انتخاب سانس دیگر
          </Link>

        </section>

      )}

    </main>
  );
}


// Loading Skeleton
function BookingSkeleton() {

  return (

    <main
      id="main-content"
      tabIndex={-1}
      className="container-pulse min-h-screen pb-24 pt-10"
    >

      <div
        role="status"
        className="space-y-8 motion-safe:animate-pulse"
      >

        <div className="h-4 w-40 rounded bg-white/10" />

        <div className="h-10 w-1/3 rounded bg-white/10" />

        <div className="h-5 w-1/2 rounded bg-white/10" />

        <div className="h-24 rounded-card border border-border bg-surface" />


        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_340px]">

          <div className="min-h-[550px] rounded-card border border-border bg-surface" />

          <div className="min-h-96 rounded-card border border-border bg-surface" />

        </div>

        <span className="sr-only">
          در حال دریافت اطلاعات صندلی‌ها...
        </span>

      </div>

    </main>

  );
}


// Main Booking Page
export default function BookingPage({
  params,
}: BookingPageProps) {

  return (

    <Suspense fallback={<BookingSkeleton />}>

      <BookingContent params={params} />

    </Suspense>

  );
}
