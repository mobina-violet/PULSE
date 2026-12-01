
import Image from "next/image";
import Link from "next/link";

import {
  ArrowUpLeft,
  CalendarDays,
  MapPin,
} from "lucide-react";

import type { Event } from "../data/events-data";

import {
  cities,
  eventCategories,
} from "@/config/event-filters";

import { cn } from "@/lib/utils";

type EventCardProps = {
  event: Event;
  featured?: boolean;
  className?: string;
  headingLevel?: "h2" | "h3";
};

export function EventCard({
  event,
  featured = false,
  className,
  headingLevel = "h3",
}: EventCardProps) {

  const Heading = headingLevel;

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

  return (
    <article className={cn("min-w-0", className)}>

      <Link
        href={`/events/${event.slug}`}
        className={cn(
          "group relative isolate flex h-full",
          "min-h-96 flex-col justify-end",
          "overflow-hidden rounded-card",
          "border border-border bg-surface",
          "transition-colors duration-300",
          "hover:border-secondary",
          "focus-visible:ring-2",
          "focus-visible:ring-primary",
          featured && "border-secondary/40",
        )}
      >
        {/* Event image */}
        <Image
          src={event.image}
          alt=""
          fill
          sizes={
            featured
              ? "(max-width: 639px) 85vw, 100vw"
              : "(max-width: 639px) 85vw, (max-width: 1023px) 50vw, 33vw"
          }
          className="
            -z-20 object-cover
            transition-transform duration-700
            motion-safe:group-hover:scale-105
            motion-safe:group-focus-visible:scale-105
            motion-reduce:transition-none
          "
        />

        {/* Gradient overlay */}
        <div
          aria-hidden="true"
          className="
            absolute inset-0 -z-10
            bg-linear-to-t
            from-background
            via-background/80
            to-background/5
          "
        />

        {/* Top badges */}
        <div className="absolute inset-x-5 top-5 flex items-center justify-between">

          <span
            className="
              rounded-full border border-secondary/30
              bg-background/80 px-4 py-1.5
              text-xs text-secondary
              backdrop-blur-md
            "
          >
            {category}
          </span>

          {featured && (
            <span
              className="
                rounded-full bg-primary
                px-3 py-1.5 text-xs font-bold
                text-primary-foreground
              "
            >
              منتخب پالس
            </span>
          )}

        </div>

        {/* Event information */}
        <div className="space-y-4 p-5 sm:p-6">

          <Heading
            className={cn(
              "font-black leading-relaxed",
              featured
                ? "text-3xl sm:text-4xl"
                : "text-xl sm:text-2xl",
            )}
          >
            {event.title}
          </Heading>

          <div className="space-y-2 text-sm text-foreground/80">

            <p className="flex items-center gap-2">
              <MapPin
                size={16}
                aria-hidden="true"
                className="text-secondary"
              />

              {city}
            </p>

            <div className="flex items-center gap-2">
              <CalendarDays
                size={16}
                aria-hidden="true"
                className="text-secondary"
              />

              <time dateTime={event.date}>
                {formattedDate}
              </time>
            </div>

          </div>

          {/* Price and action */}
          <div
            className="
              flex items-center justify-between gap-2
              border-t border-white/10 pt-4
            "
          >
            <div>
              <p className="text-xs text-muted">
                شروع قیمت از
              </p>

              <p className="mt-1 font-bold text-primary">
                {event.price.toLocaleString("fa-IR")}
                <span className="ms-1 text-xs">
                  تومان
                </span>
              </p>
            </div>

            <span
              aria-hidden="true"
              className="
                grid size-11 shrink-0 place-items-center
                rounded-full border border-white/20
                transition-colors duration-300
                group-hover:border-primary
                group-hover:bg-primary
                group-hover:text-primary-foreground
                group-focus-visible:bg-primary
                group-focus-visible:text-primary-foreground
              "
            >
              <ArrowUpLeft size={20} />
            </span>

          </div>
        </div>

      </Link>
    </article>
  );
}
