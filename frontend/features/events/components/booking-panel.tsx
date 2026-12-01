
"use client";

import { useState } from "react";
import Link from "next/link";

import {
  ArrowUpLeft,
  CalendarDays,
  Check,
  Clock3,
  Ticket,
} from "lucide-react";

import type { EventSession } from "../data/events-data";
import { cn } from "@/lib/utils";

type BookingPanelProps = {
  price: number;
  sessions: readonly EventSession[];
};

export function BookingPanel({
  price,
  sessions,
}: BookingPanelProps) {

  const [selectedId, setSelectedId] = useState(
    () => sessions.find((session) => session.available)?.id ?? "",
  );

  const selectedSession = sessions.find(
    (session) =>
      session.id === selectedId && session.available,
  );

  return (
    <aside
      id="booking-panel"
      aria-labelledby="booking-heading"
      className="scroll-mt-32 rounded-card border border-secondary/25 bg-surface p-5 sm:p-6"
    >
      {/* Panel heading */}
      <div className="mb-6 flex items-center gap-3">

        <span className="grid size-12 place-items-center rounded-2xl bg-primary/10 text-primary">
          <Ticket size={24} aria-hidden="true" />
        </span>

        <div>
          <h2
            id="booking-heading"
            className="text-xl font-black"
          >
            رزرو تجربه تو
          </h2>

          <p className="text-xs text-muted">
            لحظه بعدی، مال توست.
          </p>
        </div>

      </div>

      {/* Price */}
      <div className="border-b border-border pb-6">
        <p className="text-sm text-muted">
          قیمت هر بلیت
        </p>

        <p className="mt-2 text-3xl font-black text-primary">
          {price.toLocaleString("fa-IR")}

          <span className="ms-2 text-sm font-medium">
            تومان
          </span>
        </p>
      </div>

      {/* Session selection */}
      <fieldset className="mt-6 min-w-0">
        <legend className="mb-4 text-sm font-bold">
          سانس موردنظر را انتخاب کن
        </legend>

        <div className="space-y-3">
          {sessions.map((session) => {
            const isSelected = selectedId === session.id;

            const formattedDate = new Intl.DateTimeFormat(
              "fa-IR-u-ca-persian",
              {
                dateStyle: "long",
                timeZone: "UTC",
              },
            ).format(new Date(session.date));

            return (
              <label
                key={session.id}
                className={cn(
                  "relative flex items-center justify-between",
                  "gap-3 rounded-2xl border p-4",
                  "transition-colors",
                  !session.available
                    ? "cursor-not-allowed border-border opacity-40"
                    : "cursor-pointer hover:border-secondary",
                  isSelected && session.available
                    ? "border-primary bg-primary/5"
                    : "border-border bg-background/40",
                )}
              >
                <input
                  type="radio"
                  name="session"
                  value={session.id}
                  checked={isSelected}
                  disabled={!session.available}
                  onChange={() => setSelectedId(session.id)}
                  className="peer sr-only"
                />

                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-2xl peer-focus-visible:ring-2 peer-focus-visible:ring-primary"
                />

                <span className="space-y-2">

                  <span className="flex items-center gap-2 text-xs">
                    <CalendarDays
                      size={15}
                      aria-hidden="true"
                      className="text-secondary"
                    />

                    {formattedDate}
                  </span>

                  <span className="flex items-center gap-2 text-sm font-bold">
                    <Clock3
                      size={15}
                      aria-hidden="true"
                      className="text-secondary"
                    />

                    <span dir="ltr">
                      {session.time}
                    </span>
                  </span>

                  {!session.available && (
                    <span className="block text-xs text-error">
                      تکمیل ظرفیت
                    </span>
                  )}

                </span>

                <span
                  aria-hidden="true"
                  className={cn(
                    "grid size-6 shrink-0 place-items-center",
                    "rounded-full border border-border",
                    isSelected &&
                      "border-primary bg-primary text-primary-foreground",
                  )}
                >
                  {isSelected && <Check size={14} />}
                </span>

              </label>
            );
          })}
        </div>
      </fieldset>

      {/* Booking action */}
      {selectedSession ? (
        <Link
          href={`/booking/${selectedSession.id}`}
          className="group mt-6 flex min-h-14 w-full items-center justify-center gap-3 rounded-full bg-primary px-4 font-bold text-primary-foreground transition-colors hover:bg-primary-hover"
        >
          انتخاب صندلی

          <ArrowUpLeft
            size={20}
            aria-hidden="true"
            className="transition-transform motion-safe:group-hover:-translate-x-1"
          />
        </Link>
      ) : (
        <button
          type="button"
          disabled
          className="mt-6 min-h-14 w-full rounded-full bg-surface-hover text-muted opacity-60"
        >
          سانس قابل رزرو وجود ندارد
        </button>
      )}

      <p className="mt-4 text-center text-xs text-muted">
        رزرو آزمایشی — بدون پرداخت واقعی
      </p>
    </aside>
  );
}
