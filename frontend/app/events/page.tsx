
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";

import { getEvents } from "@/lib/api";

import {
  cities,
  eventCategories,
} from "@/config/event-filters";


export const metadata: Metadata = {
  title: "کشف رویدادها",
  description:
    "کنسرت‌ها، فیلم‌ها، تئاترها و رویدادهای فرهنگی و هنری را در پالس کشف کنید.",
};


type EventsPageProps = {
  searchParams: Promise<{
    [key: string]: string | string[] | undefined;
  }>;
};


function getParam(
  value: string | string[] | undefined
) {
  return typeof value === "string" ? value : "";
}


async function EventsContent({
  searchParams,
}: EventsPageProps) {

  const params = await searchParams;

  const query = getParam(params.q).trim();
  const category = getParam(params.category);
  const city = getParam(params.city);
  const date = getParam(params.date);

  const filteredEvents = await getEvents({
    q: query,
    category,
    city,
    date,
  });

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="container-pulse min-h-screen py-16"
    >
      <header className="mb-10">

        <p className="mb-3 font-brand text-xs text-secondary">
          EXPLORE / PULSE
        </p>

        <h1 className="text-4xl font-black sm:text-5xl">
          کشف رویدادها
        </h1>

        <p className="mt-4 text-muted">
          {filteredEvents.length.toLocaleString("fa-IR")}
          {" "}رویداد پیدا شد.
        </p>

        <Link
          href="/events"
          className="mt-4 inline-block text-sm text-primary"
        >
          پاک کردن فیلترها
        </Link>

      </header>

      {filteredEvents.length > 0 ? (

        <section
          aria-label="نتایج رویدادها"
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >

          {filteredEvents.map((event) => (

            <article
              key={event.id}
              className="
                group overflow-hidden rounded-card
                border border-border bg-surface
                transition-colors duration-300
                hover:border-secondary
              "
            >

              <Link
                href={`/events/${event.slug}`}
                className="block h-full focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset"
              >

                <div className="relative aspect-[4/3] overflow-hidden">

                  <Image
                    src={event.image}
                    alt={`تصویر نمایشی ${event.title}`}
                    fill
                    sizes="
                      (max-width: 639px) 100vw,
                      (max-width: 1023px) 50vw,
                      33vw
                    "
                    className="
                      object-cover
                      transition-transform duration-700
                      motion-safe:group-hover:scale-105
                      motion-reduce:transition-none
                    "
                  />

                </div>

                <div className="space-y-3 p-5">

                  <p className="text-xs text-secondary">
                    {
                      eventCategories.find(
                        (item) =>
                          item.value === event.category,
                      )?.label
                    }
                  </p>

                  <h2 className="text-xl font-bold">
                    {event.title}
                  </h2>

                  <p className="text-sm text-muted">
                    {
                      cities.find(
                        (item) =>
                          item.value === event.city,
                      )?.label
                    }
                  </p>

                  <time
                    dateTime={event.date}
                    className="block text-sm text-muted"
                  >
                    {new Intl.DateTimeFormat(
                      "fa-IR-u-ca-persian",
                      {
                        dateStyle: "long",
                        timeZone: "UTC",
                      },
                    ).format(new Date(event.date))}
                  </time>

                  <div className="flex items-center justify-between gap-3 border-t border-border pt-4">

                    <p className="font-bold text-primary">
                      {event.price.toLocaleString("fa-IR")}
                      {" "}تومان
                    </p>

                    <span className="text-xs text-secondary transition-colors group-hover:text-primary">
                      مشاهده جزئیات
                    </span>

                  </div>

                </div>

              </Link>

            </article>

          ))}

        </section>

      ) : (

        <section className="glass rounded-card p-10 text-center">

          <h2 className="text-xl font-bold">
            رویدادی پیدا نشد.
          </h2>

          <p className="mt-3 text-muted">
            فیلترهای جست‌وجو را تغییر بده و دوباره
            امتحان کن.
          </p>

          <Link
            href="/#event-search"
            className="
              mt-6 inline-flex rounded-full
              bg-primary px-6 py-3 font-bold
              text-primary-foreground
            "
          >
            جست‌وجوی مجدد
          </Link>

        </section>

      )}

    </main>
  );
}


function EventsSkeleton() {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="container-pulse min-h-screen py-16"
    >

      <p className="mb-3 font-brand text-xs text-secondary">
        EXPLORE / PULSE
      </p>

      <h1 className="mb-10 text-4xl font-black sm:text-5xl">
        کشف رویدادها
      </h1>

      <section
        role="status"
        className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >

        {Array.from({ length: 3 }).map((_, index) => (

          <div
            key={index}
            className="
              overflow-hidden rounded-card
              border border-border bg-surface
              motion-safe:animate-pulse
            "
          >

            <div className="aspect-[4/3] bg-white/5" />

            <div className="space-y-4 p-5">

              <div className="h-3 w-1/4 rounded bg-white/10" />

              <div className="h-6 w-3/4 rounded bg-white/10" />

              <div className="h-4 w-1/2 rounded bg-white/10" />

              <div className="h-4 w-2/3 rounded bg-white/10" />

              <div className="h-5 w-1/3 rounded bg-white/10" />

            </div>

          </div>

        ))}

        <span className="sr-only">
          در حال دریافت رویدادها...
        </span>

      </section>

    </main>
  );
}


export default function EventsPage({
  searchParams,
}: EventsPageProps) {

  return (

    <Suspense fallback={<EventsSkeleton />}>

      <EventsContent searchParams={searchParams} />

    </Suspense>

  );
}
