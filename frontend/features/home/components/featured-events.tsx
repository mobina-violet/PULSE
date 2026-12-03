
import { Suspense } from "react";
import Link from "next/link";
import { ArrowUpLeft } from "lucide-react";

import { EventCard } from "@/features/events/components/event-card";
import { getEvents } from "@/lib/api";
import { cn } from "@/lib/utils";


async function FeaturedEventsContent() {
  const events = await getEvents();

  const featuredEvents = events.slice(0, 3);

  if (featuredEvents.length === 0) {
    return (
      <p className="text-muted">
        در حال حاضر رویدادی برای نمایش وجود ندارد.
      </p>
    );
  }

  return (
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
  );
}


function FeaturedEventsSkeleton() {
  return (
    <div
      role="status"
      className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
    >
      {Array.from({ length: 3 }).map((_, index) => (
        <div
          key={index}
          className={cn(
            "min-h-96 animate-pulse rounded-card",
            "border border-border bg-surface",
            index === 0 && "sm:col-span-2",
          )}
        />
      ))}

      <span className="sr-only">
        در حال دریافت رویدادها...
      </span>
    </div>
  );
}


export function FeaturedEvents() {
  return (
    <section
      id="events"
      aria-labelledby="featured-heading"
      className="container-pulse scroll-mt-32 py-12 sm:py-20"
    >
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

      <Suspense fallback={<FeaturedEventsSkeleton />}>
        <FeaturedEventsContent />
      </Suspense>

      <p className="mt-3 text-xs text-muted sm:hidden">
        برای مشاهده رویدادهای بیشتر،
        کارت‌ها را ورق بزن.
      </p>

    </section>
  );
}
