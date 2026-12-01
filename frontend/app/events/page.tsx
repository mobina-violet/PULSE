
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { events } from "@/features/events/data/events-data";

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

function getParam(value: string | string[] | undefined) {
  return typeof value === "string" ? value : "";
}

export default async function EventsPage({
  searchParams,
}: EventsPageProps) {
  const params = await searchParams;

  const query = getParam(params.q).trim().toLowerCase();
  const category = getParam(params.category);
  const city = getParam(params.city);
  const date = getParam(params.date);

  const filteredEvents = events.filter((event) => {
    const matchesQuery =
      !query || event.title.toLowerCase().includes(query);

    const matchesCategory =
      !category || event.category === category;

    const matchesCity =
      !city || event.city === city;

    const matchesDate =
      !date || event.date === date;

    return (
      matchesQuery &&
      matchesCategory &&
      matchesCity &&
      matchesDate
    );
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

        <p className="mt-2 text-xs text-muted">
          رویدادهای نمایشی — نسخه آزمایشی پالس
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
                overflow-hidden rounded-card
                border border-border bg-surface
              "
            >
              <div className="relative aspect-[4/3]">
                <Image
                  src={event.image}
                  alt={`تصویر نمایشی ${event.title}`}
                  fill
                  sizes="
                    (max-width: 639px) 100vw,
                    (max-width: 1023px) 50vw,
                    33vw
                  "
                  className="object-cover"
                />
              </div>

              <div className="space-y-3 p-5">
                <p className="text-xs text-secondary">
                  {
                    eventCategories.find(
                      (item) => item.value === event.category,
                    )?.label
                  }
                </p>

                <h2 className="text-xl font-bold">
                  {event.title}
                </h2>

                <p className="text-sm text-muted">
                  {
                    cities.find(
                      (item) => item.value === event.city,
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

                <p className="font-bold text-primary">
                  {event.price.toLocaleString("fa-IR")}
                  {" "}تومان
                </p>
              </div>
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
