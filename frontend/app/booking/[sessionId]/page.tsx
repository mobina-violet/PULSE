
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import {
  ArrowRight,
  CalendarDays,
  Clock3,
  MapPin,
  Check,
} from "lucide-react";

import { getBookingContext } from "@/features/booking/data/seats-data";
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

export default async function BookingPage({
  params,
}: BookingPageProps) {

  const { sessionId } = await params;

  const booking = getBookingContext(sessionId);

  if (!booking) {
    notFound();
  }

  const { event, session, seats } = booking;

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

      {/* Booking heading */}
      <header className="mb-10">

        <p
          lang="en"
          className="mb-4 font-brand text-xs tracking-widest text-secondary"
        >
          PULSE / BOOKING EXPERIENCE
        </p>

        <h1 className="text-4xl font-black leading-relaxed sm:text-6xl">
          بهترین جایگاه،
          <span className="block text-primary">
            برای تو.
          </span>
        </h1>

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

      </header>

      {/* Booking steps */}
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

      {/* Session availability */}
      {session.available ? (
        <SeatSelection
          key={sessionId}
          sessionId={sessionId}
          seats={seats}
        />
      ) : (
        <section className="glass rounded-card p-10 text-center">

          <h2 className="text-2xl font-bold text-error">
            ظرفیت این سانس تکمیل شده است.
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
