
"use client";

import { useState } from "react";
import Link from "next/link";
import { useStore } from "zustand";

import {
  ArrowUpLeft,
  Armchair,
  Check,
  Trash2,
  X,
} from "lucide-react";

import {
  MAX_SEATS,
  seatRows,
  seatTierLabels,
  type Seat,
  type SeatTier,
} from "../data/seats-data";

import { createBookingStore } from "../store/booking-store";
import { cn } from "@/lib/utils";

type SeatSelectionProps = {
  sessionId: string;
  seats: readonly Seat[];
};

const tierStyles: Record<SeatTier, string> = {
  vip: "border-secondary/40 bg-secondary/30",
  premium: "border-secondary/25 bg-secondary/15",
  standard: "border-border bg-surface-hover",
};

export function SeatSelection({
  sessionId,
  seats,
}: SeatSelectionProps) {

  const [store] = useState(
    () => createBookingStore(seats),
  );

  const selectedIds = useStore(
    store,
    (state) => state.selectedIds,
  );

  const toggleSeat = useStore(
    store,
    (state) => state.toggleSeat,
  );

  const removeSeat = useStore(
    store,
    (state) => state.removeSeat,
  );

  const clearSeats = useStore(
    store,
    (state) => state.clearSeats,
  );

  const selectedSeats = seats.filter(
    (seat) => selectedIds.includes(seat.id),
  );

  const totalPrice = selectedSeats.reduce(
    (total, seat) => total + seat.price,
    0,
  );

  const limitReached =
    selectedIds.length >= MAX_SEATS;

  return (
    <div className="grid min-w-0 items-start gap-8 lg:grid-cols-[minmax(0,1fr)_340px]">

      {/* Seat map */}
      <section
        aria-labelledby="seat-map-heading"
        className="min-w-0 rounded-card border border-border bg-surface p-4 sm:p-8"
      >
        <div className="mb-8">

          <p
            lang="en"
            className="mb-3 font-brand text-xs tracking-widest text-secondary"
          >
            FIND YOUR PERFECT SPOT
          </p>

          <h2
            id="seat-map-heading"
            className="text-2xl font-black"
          >
            نقشه سالن
          </h2>

          <p className="mt-3 text-sm text-muted">
            حداکثر ۶ صندلی انتخاب کن.
          </p>

        </div>

        {/* Stage */}
        <div className="mx-auto mb-10 max-w-md text-center">

          <div
            aria-hidden="true"
            className="h-12 rounded-t-[50%] border-t-4 border-secondary bg-linear-to-b from-secondary/20 to-transparent"
          />

          <p
            lang="en"
            className="font-brand text-xs tracking-[0.3em] text-secondary"
          >
            STAGE
          </p>

          <p className="mt-2 text-xs text-muted">
            صحنه اجرا
          </p>

        </div>

        {/* Scrollable seating area */}
        <div
          dir="ltr"
          role="region"
          aria-label="نقشه قابل پیمایش صندلی‌های سالن"
          tabIndex={0}
          className="overflow-x-auto rounded-lg p-2 pb-5"
        >

          <div className="mx-auto min-w-[420px] max-w-lg space-y-3">

            {seatRows.map((row) => (
              <div
                key={row}
                role="group"
                aria-label={`ردیف ${row}`}
                className="flex items-center justify-center gap-2"
              >

                <span
                  aria-hidden="true"
                  className="w-5 text-center font-brand text-xs text-muted"
                >
                  {row}
                </span>

                {seats
                  .filter((seat) => seat.row === row)
                  .map((seat) => {

                    const isSelected =
                      selectedIds.includes(seat.id);

                    const isReserved =
                      seat.status === "reserved";

                    return (
                      <button
                        key={seat.id}
                        type="button"
                        disabled={
                          isReserved ||
                          (limitReached && !isSelected)
                        }
                        aria-pressed={isSelected}
                        aria-label={
                          `صندلی ${seat.id}، ` +
                          `${seatTierLabels[seat.tier]}، ` +
                          `${seat.price.toLocaleString("fa-IR")} تومان` +
                          (isReserved ? "، رزروشده" : "")
                        }
                        title={`${seat.id} - ${seat.price.toLocaleString("fa-IR")} تومان`}
                        onClick={() => toggleSeat(seat.id)}
                        className={cn(
                          "relative flex size-10 shrink-0",
                          "items-center justify-center",
                          "rounded-t-xl rounded-b-md border",
                          "transition-colors duration-200",
                          "motion-safe:transition-transform",
                          "motion-safe:enabled:hover:scale-110",
                          "motion-safe:enabled:active:scale-95",
                          "disabled:cursor-not-allowed",
                          seat.number === 5 && "ms-3",

                          isReserved
                            ? "border-border bg-background text-muted/40"
                            : isSelected
                              ? "border-primary bg-primary text-primary-foreground"
                              : cn(
                                  tierStyles[seat.tier],
                                  "enabled:hover:border-primary",
                                ),
                        )}
                      >
                        {isReserved ? (
                          <X
                            size={15}
                            aria-hidden="true"
                          />
                        ) : isSelected ? (
                          <Check
                            size={19}
                            aria-hidden="true"
                          />
                        ) : (
                          <span className="font-brand text-xs">
                            {seat.number}
                          </span>
                        )}
                      </button>
                    );
                  })}

              </div>
            ))}

          </div>
        </div>

        <p className="mt-3 text-center text-xs text-muted sm:hidden">
          برای مشاهده تمام صندلی‌ها، نقشه را به طرفین حرکت بده.
        </p>

        {/* Seat legend */}
        <div className="mt-6 flex flex-wrap justify-center gap-4 border-t border-border pt-6">

          <div className="flex items-center gap-2 text-xs">
            <span className="size-4 rounded-md border border-secondary/40 bg-secondary/30" />
            VIP
          </div>

          <div className="flex items-center gap-2 text-xs">
            <span className="size-4 rounded-md border border-secondary/25 bg-secondary/15" />
            Premium
          </div>

          <div className="flex items-center gap-2 text-xs">
            <span className="size-4 rounded-md border border-border bg-surface-hover" />
            Standard
          </div>

          <div className="flex items-center gap-2 text-xs">
            <span className="size-4 rounded-md bg-primary" />
            انتخاب‌شده
          </div>

          <div className="flex items-center gap-2 text-xs">
            <span className="grid size-4 place-items-center rounded-md border border-border bg-background">
              <X size={12} aria-hidden="true" />
            </span>
            رزروشده
          </div>

        </div>

      </section>

      {/* Booking summary */}
      <aside
        aria-labelledby="summary-heading"
        className="rounded-card border border-secondary/25 bg-surface p-5 sm:p-6 lg:sticky lg:top-28"
      >

        <div className="mb-6 flex items-center gap-3">

          <span className="grid size-12 place-items-center rounded-2xl bg-primary/10 text-primary">
            <Armchair
              size={24}
              aria-hidden="true"
            />
          </span>

          <div>
            <h2
              id="summary-heading"
              className="text-xl font-black"
            >
              خلاصه انتخاب
            </h2>

            <p className="text-xs text-muted">
              صندلی‌های موردعلاقه تو
            </p>
          </div>

        </div>

        <div
          role="status"
          className="mb-6 text-sm text-muted"
        >
          {selectedIds.length.toLocaleString("fa-IR")}
          {" "}از{" "}
          {MAX_SEATS.toLocaleString("fa-IR")}
          {" "}صندلی انتخاب شده
        </div>

        {selectedSeats.length === 0 ? (

          <div className="rounded-2xl border border-dashed border-border py-8 text-center">

            <Armchair
              size={32}
              className="mx-auto mb-3 text-muted"
              aria-hidden="true"
            />

            <p className="text-sm text-muted">
              هنوز صندلی انتخاب نکرده‌ای.
            </p>

          </div>

        ) : (

          <ul className="space-y-3">

            {selectedSeats.map((seat) => (
              <li
                key={seat.id}
                className="flex items-center gap-3 rounded-xl border border-border bg-background/50 p-3"
              >

                <span
                  dir="ltr"
                  className="grid size-10 shrink-0 place-items-center rounded-lg bg-primary/10 font-brand text-sm text-primary"
                >
                  {seat.id}
                </span>

                <div className="min-w-0 flex-1">

                  <p className="text-xs text-secondary">
                    {seatTierLabels[seat.tier]}
                  </p>

                  <p className="mt-1 text-xs font-medium">
                    {seat.price.toLocaleString("fa-IR")}
                    {" "}تومان
                  </p>

                </div>

                <button
                  type="button"
                  onClick={() => removeSeat(seat.id)}
                  aria-label={`حذف صندلی ${seat.id}`}
                  className="grid size-10 shrink-0 place-items-center rounded-lg text-muted transition-colors hover:bg-error/10 hover:text-error"
                >
                  <X size={17} aria-hidden="true" />
                </button>

              </li>
            ))}

          </ul>

        )}

        {selectedSeats.length > 0 && (
          <button
            type="button"
            onClick={clearSeats}
            className="mt-5 inline-flex items-center gap-2 text-xs text-muted hover:text-error"
          >
            <Trash2 size={15} aria-hidden="true" />
            پاک کردن انتخاب‌ها
          </button>
        )}

        {/* Total price */}
        <div className="mt-6 border-t border-border pt-6">

          <p className="text-sm text-muted">
            مبلغ کل
          </p>

          <p
            aria-live="polite"
            className="mt-2 text-3xl font-black text-primary"
          >
            {totalPrice.toLocaleString("fa-IR")}

            <span className="ms-2 text-sm font-medium">
              تومان
            </span>
          </p>

        </div>

        {/* Continue */}
        {selectedSeats.length > 0 ? (
          <Link
            href={{
              pathname: `/booking/${sessionId}/review`,
              query: {
                seats: selectedIds.join(","),
              },
            }}
            className="mt-6 flex min-h-14 items-center justify-center gap-2 rounded-full bg-primary px-4 font-bold text-primary-foreground transition-colors hover:bg-primary-hover"
          >
            ادامه رزرو
            <ArrowUpLeft
              size={19}
              aria-hidden="true"
            />
          </Link>
        ) : (
          <button
            type="button"
            disabled
            className="mt-6 min-h-14 w-full rounded-full bg-surface-hover text-muted opacity-60"
          >
            ابتدا صندلی انتخاب کن
          </button>
        )}

        {limitReached && (
          <p className="mt-4 text-center text-xs text-secondary">
            به حداکثر تعداد مجاز صندلی رسیده‌ای.
          </p>
        )}

        <p className="mt-4 text-center text-xs text-muted">
          انتخاب آزمایشی؛ صندلی‌ها هنوز رزرو نشده‌اند.
        </p>

      </aside>

    </div>
  );
}
