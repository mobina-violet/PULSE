
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import Image from "next/image";
import Link from "next/link";

import {
  ArrowRight,
  MapPin,
  Clock3,
  CalendarDays,
  Ticket,
} from "lucide-react";

import { FavoriteButton } from "@/features/account/components/favorite-button";
import { EventCard } from "@/features/events/components/event-card";
import { BookingPanel } from "@/features/events/components/booking-panel";

import {
  cities,
  eventCategories,
} from "@/config/event-filters";

import {
  ApiError,
  getEvent,
  getEvents,
} from "@/lib/api";


type EventDetailsProps = {
  params: Promise<{
    slug: string;
  }>;
};


// دریافت اطلاعات رویداد و مدیریت خطای 404
async function getEventOrNull(slug: string) {
  try {
    return await getEvent(slug);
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


// SEO Metadata
export async function generateMetadata({
  params,
}: EventDetailsProps): Promise<Metadata> {

  const { slug } = await params;

  const event = await getEventOrNull(slug);

  if (!event) {

    return {
      title: "رویداد پیدا نشد",

      robots: {
        index: false,
        follow: false,
      },
    };

  }

  return {

    title: event.title,

    description: event.description,

    alternates: {
      canonical: `/events/${encodeURIComponent(event.slug)}`,
    },

    robots: {
      index: false,
    },

    openGraph: {

      title: `${event.title} | PULSE`,

      description: event.description,

      type: "website",

      locale: "fa_IR",

      siteName: "PULSE",

      url: `/events/${encodeURIComponent(event.slug)}`,

      images: [
        {
          url: event.image,
          alt: event.title,
        },
      ],

    },

    twitter: {

      card: "summary_large_image",

      title: `${event.title} | PULSE`,

      description: event.description,

      images: [event.image],

    },

  };
}


// Event Details Content
async function EventDetailsContent({
  params,
}: EventDetailsProps) {

  const { slug } = await params;

  const event = await getEventOrNull(slug);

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


  // دریافت رویدادهای مرتبط از Backend
  const allEvents = await getEvents();

  const relatedEvents = allEvents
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


      {/* Cinematic Event Header */}
      <header className="space-y-6">

        {/* Event Cover */}
        <div className="relative aspect-[16/10] overflow-hidden rounded-card border border-border sm:aspect-[21/9]">

          <Image
            src={event.image}
            alt={`تصویر نمایشی رویداد ${event.title}`}
            fill
            sizes="(max-width: 1440px) 100vw, 1440px"
            fetchPriority="high"
            className="object-cover object-[center_35%]"
          />

          <div
            aria-hidden="true"
            className="absolute inset-0 bg-linear-to-t from-background/60 to-transparent"
          />

          <span className="absolute end-5 top-5 rounded-full border border-white/15 bg-background/70 px-4 py-2 text-xs text-secondary backdrop-blur-md">
            {category}
          </span>

        </div>


        {/* Event Title and Information */}
        <div className="border-b border-border pb-8">

          <p
            lang="en"
            className="mb-3 font-brand text-xs tracking-widest text-secondary"
          >
            EVENT EXPERIENCE / PULSE
          </p>

          <h1 className="text-3xl font-black sm:text-5xl">
            {event.title}
          </h1>

          <div className="mt-5 flex flex-wrap items-center gap-5 text-sm text-muted">

            <span className="flex items-center gap-2">

              <MapPin
                size={18}
                className="text-secondary"
                aria-hidden="true"
              />

              {city} · {event.venue}

            </span>

            <div className="mt-6">
              <FavoriteButton slug={event.slug} />
            </div>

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


          {/* Mobile Booking Shortcut */}
          <Link
            href="#booking-panel"
            className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full bg-primary px-6 text-sm font-bold text-primary-foreground lg:hidden"
          >
            <Ticket
              size={18}
              aria-hidden="true"
            />

            انتخاب سانس و رزرو

          </Link>

        </div>

      </header>


      {/* Event Content and Booking Panel */}
      <div className="mt-12 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_360px] xl:grid-cols-[minmax(0,1fr)_400px]">

        {/* Main Event Information */}
        <div className="min-w-0 space-y-12">

          {/* Description */}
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


          {/* Event Information */}
          <section aria-labelledby="information-heading">

            <h2
              id="information-heading"
              className="mb-6 text-2xl font-black"
            >
              اطلاعات رویداد
            </h2>

            <dl className="grid gap-4 sm:grid-cols-2">

              {/* Duration */}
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


              {/* Venue */}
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


              {/* Event Date */}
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


              {/* Event Category */}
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


          {/* Booking Rules */}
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


        {/* Sticky Booking Panel */}
        <div className="lg:sticky lg:top-28">

          <BookingPanel
            price={event.price}
            sessions={event.sessions}
          />

        </div>

      </div>


      {/* Related Events */}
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


      {/* Back Button */}
      <Link
        href="/events"
        className="mt-12 inline-flex items-center gap-2 text-sm text-muted hover:text-primary"
      >

        <ArrowRight
          size={17}
          aria-hidden="true"
        />

        بازگشت به رویدادها

      </Link>

    </main>
  );
}


// Loading Skeleton
function EventDetailsSkeleton() {

  return (

    <main
      id="main-content"
      tabIndex={-1}
      className="container-pulse pb-24 pt-8"
    >

      <div
        role="status"
        className="space-y-6 motion-safe:animate-pulse"
      >

        {/* Breadcrumb Skeleton */}
        <div className="h-4 w-48 rounded bg-white/10" />


        {/* Event Cover Skeleton */}
        <div className="aspect-[16/10] rounded-card border border-border bg-surface sm:aspect-[21/9]" />


        {/* Event Title Skeleton */}
        <div className="h-10 w-1/3 rounded bg-white/10" />

        <div className="h-4 w-2/3 rounded bg-white/10" />


        {/* Content Skeleton */}
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_360px] xl:grid-cols-[minmax(0,1fr)_400px]">

          <div className="space-y-4">

            <div className="h-8 w-1/3 rounded bg-white/10" />

            <div className="h-4 w-full rounded bg-white/10" />

            <div className="h-4 w-3/4 rounded bg-white/10" />

          </div>


          {/* Booking Panel Skeleton */}
          <div className="min-h-80 rounded-card border border-border bg-surface" />

        </div>

        <span className="sr-only">
          در حال دریافت اطلاعات رویداد...
        </span>

      </div>

    </main>

  );
}


// Main Page
export default function EventDetails({
  params,
}: EventDetailsProps) {

  return (

    <Suspense fallback={<EventDetailsSkeleton />}>

      <EventDetailsContent params={params} />

    </Suspense>

  );
}
