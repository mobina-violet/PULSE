
import Link from "next/link";

import {
  ChevronRight,
  ChevronLeft,
  CalendarDays,
  ArrowUpLeft,
  Clock3,
} from "lucide-react";

import type { Event } from "@/features/events/data/events-data";

import {
  getToday,
  getMonthDays,
  shiftMonth,
  formatMonthKey,
  persianMonths,
  type PersianMonth,
} from "../lib/persian-calendar";

import { cn } from "@/lib/utils";

type EventCalendarProps = {
  month: PersianMonth;
  selectedDay?: number;
  events: readonly Event[];
};

const weekdays = [
  "شنبه",
  "یکشنبه",
  "دوشنبه",
  "سه‌شنبه",
  "چهارشنبه",
  "پنجشنبه",
  "جمعه",
];

export function EventCalendar({
  month,
  selectedDay,
  events,
}: EventCalendarProps) {
  const today = getToday();

  const days = getMonthDays(month);

  const monthKey = formatMonthKey(month);

  const previousMonth = shiftMonth(month, -1);

  const nextMonth = shiftMonth(month, 1);

  const activeDay = days.find(
    (day) => day.day === selectedDay,
  );

  const monthEvents = days.flatMap((day) =>
    events.flatMap((event) => {
      const sessions = event.sessions.filter(
        (session) => session.date === day.date,
      );

      return sessions.length > 0
        ? [{ day, event, sessions }]
        : [];
    }),
  );

  const visibleEvents = activeDay
    ? monthEvents.filter(
        (item) => item.day.date === activeDay.date,
      )
    : monthEvents;

  const monthLabel =
    persianMonths[month.month - 1];

  return (
    <div className="grid min-w-0 items-start gap-8 xl:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">

      {/* Calendar */}
      <section
        aria-labelledby="calendar-heading"
        className="min-w-0 rounded-card border border-border bg-surface p-3 sm:p-6"
      >

        {/* Calendar navigation */}
        <div className="mb-6 flex items-center justify-between gap-2">

          {previousMonth ? (
            <Link
              href={`/calendar?month=${formatMonthKey(previousMonth)}`}
              aria-label="ماه قبل"
              className="grid size-10 shrink-0 place-items-center rounded-full border border-border hover:border-secondary sm:size-11"
            >
              <ChevronRight size={20} aria-hidden="true" />
            </Link>
          ) : (
            <span className="size-10" aria-hidden="true" />
          )}

          <h2
            id="calendar-heading"
            className="text-center text-xl font-black sm:text-2xl"
          >
            {monthLabel}
            {" "}
            {month.year.toLocaleString("fa-IR", {
              useGrouping: false,
            })}
          </h2>

          {nextMonth ? (
            <Link
              href={`/calendar?month=${formatMonthKey(nextMonth)}`}
              aria-label="ماه بعد"
              className="grid size-10 shrink-0 place-items-center rounded-full border border-border hover:border-secondary sm:size-11"
            >
              <ChevronLeft size={20} aria-hidden="true" />
            </Link>
          ) : (
            <span className="size-10" aria-hidden="true" />
          )}

        </div>

        <div className="mb-6 flex justify-center">
          <Link
            href={`/calendar?month=${formatMonthKey(today)}&day=${today.day}`}
            className="rounded-full border border-secondary/30 px-4 py-2 text-xs text-secondary hover:border-primary hover:text-primary"
          >
            بازگشت به امروز
          </Link>
        </div>

        {/* Weekdays */}
        <div className="mb-3 grid grid-cols-7 gap-1">
          {weekdays.map((weekday, index) => (
            <span
              key={weekday}
              className={cn(
                "text-center text-[10px] sm:text-xs",
                index === 6
                  ? "text-error"
                  : "text-muted",
              )}
            >
              <span className="hidden sm:inline">
                {weekday}
              </span>

              <span className="sm:hidden">
                {["ش", "ی", "د", "س", "چ", "پ", "ج"][index]}
              </span>
            </span>
          ))}
        </div>

        {/* Calendar days */}
        <div className="grid grid-cols-7 gap-1 sm:gap-2">

          {Array.from({
            length: days[0]?.weekday ?? 0,
          }).map((_, index) => (
            <span
              key={`empty-${index}`}
              aria-hidden="true"
            />
          ))}

          {days.map((day) => {
            const eventCount = monthEvents.filter(
              (item) => item.day.date === day.date,
            ).length;

            const isSelected =
              activeDay?.day === day.day;

            const isToday =
              today.year === month.year &&
              today.month === month.month &&
              today.day === day.day;

            return (
              <Link
                key={day.date}
                href={`/calendar?month=${monthKey}&day=${day.day}`}
                aria-current={isToday ? "date" : undefined}
                aria-label={`${day.day} ${monthLabel}، ${eventCount} رویداد${isSelected ? "، انتخاب‌شده" : ""}`}
                className={cn(
                  "relative flex aspect-square min-h-9 min-w-0",
                  "flex-col items-center justify-center gap-1",
                  "rounded-lg border transition-colors sm:rounded-xl",
                  isSelected
                    ? "border-primary bg-primary font-bold text-primary-foreground"
                    : isToday
                      ? "border-primary bg-primary/10 text-primary"
                      : eventCount > 0
                        ? "border-secondary/30 bg-secondary/15 hover:border-secondary"
                        : "border-transparent bg-background/50 text-muted hover:border-border",
                )}
              >
                <time
                  dateTime={day.date}
                  className="text-xs sm:text-lg"
                >
                  {day.day.toLocaleString("fa-IR")}
                </time>

                {eventCount > 0 && (
                  <span
                    aria-hidden="true"
                    className={cn(
                      "size-1.5 rounded-full",
                      isSelected
                        ? "bg-primary-foreground"
                        : "bg-secondary",
                    )}
                  />
                )}

              </Link>
            );
          })}

        </div>

        {/* Calendar legend */}
        <div className="mt-6 flex flex-wrap justify-center gap-4 border-t border-border pt-5">

          <span className="flex items-center gap-2 text-xs text-muted">
            <span className="size-2 rounded-full bg-secondary" />
            دارای رویداد
          </span>

          <span className="flex items-center gap-2 text-xs text-muted">
            <span className="size-3 rounded-sm border border-primary" />
            امروز
          </span>

          <span className="flex items-center gap-2 text-xs text-muted">
            <span className="size-3 rounded-sm bg-primary" />
            روز انتخاب‌شده
          </span>

        </div>

      </section>

      {/* Events list */}
      <section
        aria-labelledby="calendar-events-heading"
        className="min-w-0"
      >

        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">

          <h2
            id="calendar-events-heading"
            className="text-xl font-black"
          >
            {activeDay
              ? `رویدادهای ${activeDay.day.toLocaleString("fa-IR")} ${monthLabel}`
              : `رویدادهای ${monthLabel}`}
          </h2>

          {activeDay && (
            <Link
              href={`/calendar?month=${monthKey}`}
              className="text-xs text-secondary hover:text-primary"
            >
              نمایش کل ماه
            </Link>
          )}

        </div>

        {visibleEvents.length === 0 ? (
          <div className="rounded-card border border-dashed border-border bg-surface/40 p-8 text-center">

            <CalendarDays
              size={36}
              className="mx-auto mb-4 text-secondary"
              aria-hidden="true"
            />

            <h3 className="font-bold">
              رویدادی ثبت نشده است
            </h3>

            <p className="mt-3 text-sm leading-7 text-muted">
              تاریخ دیگری را انتخاب کن یا
              رویدادهای دیگر را بررسی کن.
            </p>

            <Link
              href="/events"
              className="mt-5 inline-block text-sm text-primary"
            >
              مشاهده رویدادها
            </Link>

          </div>
        ) : (
          <ul className="space-y-4">

            {visibleEvents.map(
              ({ day, event, sessions }) => (
                <li key={`${day.date}-${event.id}`}>

                  <Link
                    href={`/events/${event.slug}`}
                    className="group flex items-start gap-4 rounded-card border border-border bg-surface p-4 transition-colors hover:border-secondary sm:p-5"
                  >

                    {/* Date */}
                    <div className="flex min-w-14 shrink-0 flex-col items-center justify-center rounded-xl bg-secondary/10 px-2 py-3">

                      <time
                        dateTime={day.date}
                        className="text-2xl font-black text-secondary"
                      >
                        {day.day.toLocaleString("fa-IR")}
                      </time>

                      <span className="text-xs text-muted">
                        {monthLabel}
                      </span>

                    </div>

                    {/* Event information */}
                    <div className="min-w-0 flex-1">

                      <h3 className="font-black group-hover:text-primary">
                        {event.title}
                      </h3>

                      <p className="mt-2 text-xs leading-6 text-muted">
                        {event.venue}
                      </p>

                      <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-secondary">
                        <Clock3 size={15} aria-hidden="true" />

                        {sessions.map((session) => (
                          <time
                            key={session.id}
                            dateTime={`${session.date}T${session.time}`}
                            className={cn(
                              "rounded-md bg-background px-2 py-1",
                              !session.available &&
                                "opacity-50 line-through",
                            )}
                          >
                            {session.time}
                          </time>
                        ))}
                      </div>

                      <p className="mt-4 text-sm font-bold text-primary">
                        از {event.price.toLocaleString("fa-IR")}
                        {" "}تومان
                      </p>

                    </div>

                    <ArrowUpLeft
                      size={18}
                      aria-hidden="true"
                      className="shrink-0 text-muted group-hover:text-primary"
                    />

                  </Link>

                </li>
              ),
            )}

          </ul>
        )}

      </section>

    </div>
  );
}
