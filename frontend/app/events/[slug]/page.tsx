
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import Image from "next/image";
import Link from "next/link";

import {
  ArrowRight,
  MapPin,
  Clock3,
  CalendarDays,
  Ticket,
} from "lucide-react";

import { events } from "@/features/events/data/events-data";
import { EventCard } from "@/features/events/components/event-card";
import { BookingPanel } from "@/features/events/components/booking-panel";

import {
  cities,
  eventCategories,
} from "@/config/event-filters";

type EventDetailsProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateMetadata({
  params,
}: EventDetailsProps): Promise<Metadata> {

  const { slug } = await params;

  const event = events.find(
    (item) => item.slug === slug,
  );

  if (!event) {
    return {
      title: "رویداد پیدا نشد",
      robots: { index: false },
    };
  }

  return {
    title: event.title,
    description: event.description,
    robots: { index: false },

    openGraph: {
      title: `${event.title} | PULSE`,
      description: event.description,
      type: "website",
      locale: "fa_IR",
    },
  };
}

export default async function EventDetails({
  params,
}: EventDetailsProps) {

  const { slug } = await params;

  const event = events.find(
    (item) => item.slug === slug,
  );

  if (!event) {
    notFound();
  }

  const category = eventCategories.find(
    (item) => item.value === event.category,
  )?.label;

  const city = cities.find(
    (item) => item.value === event.city,
  )?.label;

  const formattedDate = new Intl.DateTimeFormat(
    "fa-IR-u-ca-persian",
    {
      dateStyle: "long",
      timeZone: "UTC",
    },
  ).format(new Date(event.date));

  const relatedEvents = events
    .filter((item) => item.id !== event.id)
    .slice(0, 3);

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="container-pulse pb-24 pt-8"
    >

      {/* Breadcrumb */}
      <nav
        aria-label="مسیر صفحه"
        className="mb-8 text-sm text-muted"
      >
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href="/" className="hover:text-primary">
              خانه
            </Link>
          </li>

          <li aria-hidden="true">/</li>

          <li>
            <Link
              href="/events"
              className="hover:text-primary"
            >
              رویدادها
            </Link>
          </li>

          <li aria-hidden="true">/</li>

          <li
            aria-current="page"
            className="text-foreground"
          >
            {event.title}
          </li>
        </ol>
      </nav>

      {/* Cinematic event header */}
      <header className="relative isolate min-h-[420px] overflow-hidden rounded-[2rem] border border-secondary/20 sm:min-h-[500px]">

        <Image
          src={event.image}
          alt={`تصویر نمایشی رویداد ${event.title}`}
          fill
          sizes="(max-width: 1440px) 100vw, 1440px"
          fetchPriority="high"
          className="-z-20 object-cover object-[center_35%]"
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-linear-to-t from-background via-background/55 to-background/10"
        />

        <div className="flex min-h-[420px] flex-col justify-end p-6 sm:min-h-[500px] sm:p-12">

          <p
            lang="en"
            className="mb-5 font-brand text-xs tracking-widest text-secondary"
          >
            EVENT EXPERIENCE / PULSE
          </p>

          <span className="mb-4 w-fit rounded-full border border-secondary/40 bg-background/70 px-4 py-1.5 text-xs text-secondary backdrop-blur-md">
            {category}
          </span>

          <h1 className="text-5xl font-black leading-tight sm:text-7xl">
            {event.title}
          </h1>

          <div className="mt-6 flex flex-wrap items-center gap-5 text-sm text-foreground/90">

            <span className="flex items-center gap-2">
              <MapPin
                size={18}
                className="text-secondary"
                aria-hidden="true"
              />

              {city} · {event.venue}
            </span>

            <span className="flex items-center gap-2">
              <CalendarDays
                size={18}
                className="text-secondary"
                aria-hidden="true"
              />

              <time dateTime={event.date}>
                {formattedDate}
              </time>
            </span>

          </div>

          {/* Mobile booking shortcut */}
          <Link
            href="#booking-panel"
            className="mt-6 inline-flex min-h-12 w-fit items-center gap-2 rounded-full bg-primary px-6 text-sm font-bold text-primary-foreground lg:hidden"
          >
            <Ticket size={18} aria-hidden="true" />
            انتخاب سانس و رزرو
          </Link>

        </div>
      </header>

      {/* Event content and booking panel */}
      <div className="mt-12 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_360px] xl:grid-cols-[minmax(0,1fr)_400px]">

        {/* Main event information */}
        <div className="min-w-0 space-y-12">

          <section aria-labelledby="description-heading">

            <p
              lang="en"
              className="mb-3 font-brand text-xs tracking-widest text-secondary"
            >
              ABOUT THE EXPERIENCE
            </p>

            <h2
              id="description-heading"
              className="text-3xl font-black"
            >
              درباره این تجربه
            </h2>

            <p className="mt-5 max-w-3xl leading-9 text-muted">
              {event.description}
            </p>

          </section>

          {/* Event information */}
          <section aria-labelledby="information-heading">

            <h2
              id="information-heading"
              className="mb-6 text-2xl font-black"
            >
              اطلاعات رویداد
            </h2>

            <dl className="grid gap-4 sm:grid-cols-2">

              <div className="rounded-card border border-border bg-surface p-5">
                <Clock3
                  size={25}
                  className="mb-4 text-secondary"
                  aria-hidden="true"
                />

                <dt className="text-sm text-muted">
                  مدت اجرا
                </dt>

                <dd className="mt-2 font-bold">
                  {event.duration.toLocaleString("fa-IR")}
                  {" "}دقیقه
                </dd>
              </div>

              <div className="rounded-card border border-border bg-surface p-5">
                <MapPin
                  size={25}
                  className="mb-4 text-secondary"
                  aria-hidden="true"
                />

                <dt className="text-sm text-muted">
                  محل برگزاری
                </dt>

                <dd className="mt-2 font-bold">
                  {event.venue}
                </dd>
              </div>

              <div className="rounded-card border border-border bg-surface p-5">
                <CalendarDays
                  size={25}
                  className="mb-4 text-secondary"
                  aria-hidden="true"
                />

                <dt className="text-sm text-muted">
                  تاریخ رویداد
                </dt>

                <dd className="mt-2 font-bold">
                  <time dateTime={event.date}>
                    {formattedDate}
                  </time>
                </dd>
              </div>

              <div className="rounded-card border border-border bg-surface p-5">
                <Ticket
                  size={25}
                  className="mb-4 text-secondary"
                  aria-hidden="true"
                />

                <dt className="text-sm text-muted">
                  نوع رویداد
                </dt>

                <dd className="mt-2 font-bold">
                  {category}
                </dd>
              </div>

            </dl>
          </section>

          {/* Booking rules */}
          <section aria-labelledby="rules-heading">

            <h2
              id="rules-heading"
              className="mb-5 text-2xl font-black"
            >
              شرایط رزرو
            </h2>

            <ul className="list-disc space-y-3 ps-5 text-sm leading-7 text-muted">
              <li>
                پیش از ادامه، تاریخ و ساعت سانس را بررسی کنید.
              </li>

              <li>
                انتخاب صندلی در مرحله بعد انجام می‌شود.
              </li>

              <li>
                این رویداد بخشی از نسخه آزمایشی پالس است.
              </li>

              <li>
                در این نسخه پرداخت واقعی انجام نمی‌شود.
              </li>
            </ul>

          </section>

        </div>

        {/* Sticky booking panel */}
        <div className="lg:sticky lg:top-28">
          <BookingPanel
            price={event.price}
            sessions={event.sessions}
          />
        </div>

      </div>

      {/* Related events */}
      {relatedEvents.length > 0 && (
        <section
          aria-labelledby="related-heading"
          className="mt-24 border-t border-border pt-12"
        >

          <p
            lang="en"
            className="mb-3 font-brand text-xs tracking-widest text-secondary"
          >
            KEEP EXPLORING
          </p>

          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">

            <h2
              id="related-heading"
              className="text-3xl font-black"
            >
              تجربه‌های دیگر برای تو
            </h2>

            <Link
              href="/events"
              className="text-sm text-secondary hover:text-primary"
            >
              مشاهده همه رویدادها
            </Link>

          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {relatedEvents.map((item) => (
              <EventCard
                key={item.id}
                event={item}
              />
            ))}
          </div>

        </section>
      )}

      <Link
        href="/events"
        className="mt-12 inline-flex items-center gap-2 text-sm text-muted hover:text-primary"
      >
        <ArrowRight size={17} aria-hidden="true" />
        بازگشت به رویدادها
      </Link>

    </main>
  );
}
