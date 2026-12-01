
import Link from "next/link";
import { ArrowUpLeft } from "lucide-react";

import { EventCard } from "@/features/events/components/event-card";
import { events } from "@/features/events/data/events-data";

import { cn } from "@/lib/utils";

export function FeaturedEvents() {
  const featuredEvents = events.slice(0, 3);

  return (
    <section
      id="events"
      aria-labelledby="featured-heading"
      className="container-pulse scroll-mt-32 py-12 sm:py-20"
    >
      {/* Section heading */}
      <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
        <div>
          <p
            lang="en"
            className="mb-3 font-brand text-xs tracking-widest text-secondary"
          >
            FEEL THE MOMENT — 03
          </p>

          <h2
            id="featured-heading"
            className="text-3xl font-black sm:text-4xl"
          >
            روی موج

            <span className="ms-2 text-primary">
              رویدادها
            </span>
          </h2>

          <p className="mt-4 text-sm text-muted">
            تجربه‌های منتخب پالس برای لحظه‌های متفاوت.
          </p>
        </div>

        <Link
          href="/events"
          className="group inline-flex min-h-11 items-center gap-2 text-sm font-medium text-secondary transition-colors hover:text-primary"
        >
          مشاهده همه رویدادها

          <ArrowUpLeft
            size={18}
            aria-hidden="true"
            className="transition-transform motion-safe:group-hover:-translate-x-1 motion-reduce:transition-none"
          />
        </Link>
      </div>

      {/* Responsive Bento Grid */}
      <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto p-1 pb-5 sm:grid sm:grid-cols-2 sm:overflow-visible lg:grid-cols-4 lg:gap-5">
        {featuredEvents.map((event, index) => (
          <EventCard
            key={event.id}
            event={event}
            featured={index === 0}
            className={cn(
              "w-[85%] shrink-0 snap-start",
              "sm:w-auto",
              index === 0 && "sm:col-span-2",
            )}
          />
        ))}
      </div>

      <p className="mt-3 text-xs text-muted sm:hidden">
        برای مشاهده رویدادهای بیشتر،
        کارت‌ها را ورق بزن.
      </p>

      <p className="mt-4 text-xs text-muted">
        رویدادهای نمایشی نسخه آزمایشی پالس
      </p>
    </section>
  );
}
