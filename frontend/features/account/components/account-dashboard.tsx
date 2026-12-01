
"use client";

import { useState } from "react";
import Link from "next/link";

import {
  LayoutDashboard,
  Ticket,
  Heart,
  History,
  Settings,
  LogOut,
  UserRound,
  X,
} from "lucide-react";

import {
  useAccountStore,
  useAccountReady,
} from "../store/account-store";

import { cn } from "@/lib/utils";

const navigation = [
  {
    id: "overview",
    label: "داشبورد",
    icon: LayoutDashboard,
  },
  {
    id: "tickets",
    label: "بلیت‌های من",
    icon: Ticket,
  },
  {
    id: "favorites",
    label: "علاقه‌مندی‌ها",
    icon: Heart,
  },
  {
    id: "history",
    label: "تاریخچه رزرو",
    icon: History,
  },
  {
    id: "settings",
    label: "تنظیمات",
    icon: Settings,
  },
] as const;

type Tab = (typeof navigation)[number]["id"];

type AccountDashboardProps = {
  events: readonly {
    slug: string;
    title: string;
  }[];
};

export function AccountDashboard({
  events,
}: AccountDashboardProps) {

  const [activeTab, setActiveTab] =
    useState<Tab>("overview");

  const ready = useAccountReady();

  const isLoggedIn = useAccountStore(
    (state) => state.isLoggedIn,
  );

  const name = useAccountStore(
    (state) => state.name,
  );

  const tickets = useAccountStore(
    (state) => state.tickets,
  );

  const favorites = useAccountStore(
    (state) => state.favorites,
  );

  const logout = useAccountStore(
    (state) => state.logout,
  );

  const updateName = useAccountStore(
    (state) => state.updateName,
  );

  const toggleFavorite = useAccountStore(
    (state) => state.toggleFavorite,
  );

  const favoriteEvents = events.filter(
    (event) => favorites.includes(event.slug),
  );

  const visibleTickets =
    activeTab === "overview"
      ? tickets.slice(0, 1)
      : tickets;

  if (!ready) {
    return (
      <p role="status" className="py-16 text-center text-muted">
        در حال آماده‌سازی حساب...
      </p>
    );
  }

  if (!isLoggedIn) {
    return (
      <section className="mx-auto max-w-md rounded-card border border-border bg-surface p-8 text-center">

        <UserRound
          size={36}
          className="mx-auto mb-5 text-secondary"
          aria-hidden="true"
        />

        <h2 className="text-xl font-black">
          وارد حساب آزمایشی خود شو
        </h2>

        <Link
          href="/login"
          className="mt-6 inline-flex min-h-12 items-center rounded-full bg-primary px-8 font-bold text-primary-foreground"
        >
          ورود به پالس
        </Link>

      </section>
    );
  }

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[250px_minmax(0,1fr)]">

      {/* Dashboard sidebar */}
      <aside className="rounded-card border border-border bg-surface p-4 lg:sticky lg:top-28">

        <div className="border-b border-border p-4 pb-6 text-center">

          <span className="mx-auto mb-4 grid size-16 place-items-center rounded-full bg-secondary/15 text-secondary">
            <UserRound size={30} aria-hidden="true" />
          </span>

          <p className="font-bold">{name}</p>

          <p className="mt-2 text-xs text-muted">
            حساب آزمایشی پالس
          </p>

        </div>

        <nav
          aria-label="بخش‌های حساب کاربری"
          className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-1"
        >
          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={activeTab === item.id}
                onClick={() => setActiveTab(item.id)}
                className={cn(
                  "flex min-h-12 items-center gap-2 rounded-xl px-3 text-start text-sm transition-colors",
                  activeTab === item.id
                    ? "bg-primary font-bold text-primary-foreground"
                    : "text-muted hover:bg-surface-hover hover:text-foreground",
                )}
              >
                <Icon
                  size={18}
                  className="shrink-0"
                  aria-hidden="true"
                />
                {item.label}
              </button>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => {
            setActiveTab("overview");
            logout();
          }}
          className="mt-5 flex min-h-12 w-full items-center gap-3 border-t border-border px-3 pt-4 text-sm text-error"
        >
          <LogOut size={18} aria-hidden="true" />
          خروج از حساب
        </button>

      </aside>

      {/* Dashboard main content */}
      <div className="min-w-0 space-y-8">

        {activeTab === "overview" && (
          <>
            <section aria-labelledby="overview-heading">

              <h2
                id="overview-heading"
                className="text-2xl font-black"
              >
                خوش آمدی، {name}
              </h2>

              <p className="mt-3 text-sm text-muted">
                تجربه‌های تو، همه در یک جا.
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">

                <button
                  type="button"
                  onClick={() => setActiveTab("tickets")}
                  className="rounded-card border border-border bg-surface p-6 text-start hover:border-secondary"
                >
                  <Ticket
                    className="mb-4 text-secondary"
                    aria-hidden="true"
                  />

                  <span className="block text-3xl font-black text-primary">
                    {tickets.length.toLocaleString("fa-IR")}
                  </span>

                  <span className="mt-2 block text-sm text-muted">
                    رزروهای نمایشی ذخیره‌شده
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab("favorites")}
                  className="rounded-card border border-border bg-surface p-6 text-start hover:border-secondary"
                >
                  <Heart
                    className="mb-4 text-secondary"
                    aria-hidden="true"
                  />

                  <span className="block text-3xl font-black text-primary">
                    {favoriteEvents.length.toLocaleString("fa-IR")}
                  </span>

                  <span className="mt-2 block text-sm text-muted">
                    علاقه‌مندی‌ها
                  </span>
                </button>

              </div>

            </section>
          </>
        )}

        {/* Tickets and booking history */}
        {(activeTab === "overview" ||
          activeTab === "tickets" ||
          activeTab === "history") && (

          <section aria-labelledby="tickets-heading">

            <h2
              id="tickets-heading"
              className="mb-5 text-xl font-black"
            >
              {activeTab === "overview"
                ? "آخرین بلیت ذخیره‌شده"
                : activeTab === "history"
                  ? "تاریخچه رزروهای آزمایشی"
                  : "بلیت‌های من"}
            </h2>

            {visibleTickets.length === 0 ? (

              <div className="rounded-card border border-dashed border-border p-8 text-center">

                <Ticket
                  className="mx-auto mb-4 text-muted"
                  size={32}
                  aria-hidden="true"
                />

                <p className="text-sm text-muted">
                  هنوز بلیتی ذخیره نکرده‌ای.
                </p>

                <Link
                  href="/events"
                  className="mt-5 inline-block text-sm font-bold text-primary"
                >
                  کشف رویدادها
                </Link>

              </div>

            ) : (

              <div className="space-y-4">

                {visibleTickets.map((ticket) => {

                  const date = new Intl.DateTimeFormat(
                    "fa-IR-u-ca-persian",
                    {
                      dateStyle: "long",
                      timeZone: "UTC",
                    },
                  ).format(new Date(ticket.date));

                  const query = new URLSearchParams({
                    seats: ticket.seats.join(","),
                    status: "success",
                  });

                  return (
                    <article
                      key={ticket.id}
                      className="rounded-card border border-secondary/25 bg-surface p-5 sm:p-6"
                    >

                      <div className="flex flex-wrap items-center justify-between gap-3">

                        <h3 className="text-xl font-black">
                          {ticket.eventTitle}
                        </h3>

                        <span className="rounded-full bg-secondary/10 px-3 py-1 text-xs text-secondary">
                          آزمایشی
                        </span>

                      </div>

                      <p className="mt-3 text-sm leading-7 text-muted">
                        {ticket.venue}
                        {" · "}
                        {date}
                        {" · "}
                        {ticket.time}
                      </p>

                      <div className="mt-5 border-t border-dashed border-border pt-5">

                        <p
                          dir="ltr"
                          className="w-fit font-brand font-bold text-primary"
                        >
                          {ticket.seats.join(" · ")}
                        </p>

                        <p className="mt-3 text-sm">
                          {ticket.totalPrice.toLocaleString("fa-IR")}
                          {" "}تومان
                        </p>

                      </div>

                      <Link
                        href={`/booking/${ticket.sessionId}/payment/result?${query.toString()}`}
                        className="mt-5 inline-block text-sm text-secondary hover:text-primary"
                      >
                        مشاهده بلیت نمایشی
                      </Link>

                    </article>
                  );
                })}

              </div>
            )}

          </section>
        )}

        {/* Favorites */}
        {activeTab === "favorites" && (
          <section aria-labelledby="favorites-heading">

            <h2
              id="favorites-heading"
              className="mb-6 text-2xl font-black"
            >
              علاقه‌مندی‌های من
            </h2>

            {favoriteEvents.length === 0 ? (
              <div className="rounded-card border border-dashed border-border p-8 text-center">

                <Heart
                  size={30}
                  className="mx-auto mb-4 text-secondary"
                  aria-hidden="true"
                />

                <p className="text-sm text-muted">
                  هنوز رویدادی به علاقه‌مندی‌ها اضافه نکرده‌ای.
                </p>

                <Link
                  href="/events"
                  className="mt-5 inline-block text-primary"
                >
                  مشاهده رویدادها
                </Link>

              </div>
            ) : (
              <ul className="space-y-3">

                {favoriteEvents.map((event) => (
                  <li
                    key={event.slug}
                    className="flex items-center justify-between gap-4 rounded-card border border-border bg-surface p-5"
                  >
                    <Link
                      href={`/events/${event.slug}`}
                      className="font-bold hover:text-primary"
                    >
                      {event.title}
                    </Link>

                    <button
                      type="button"
                      onClick={() => toggleFavorite(event.slug)}
                      aria-label={`حذف ${event.title} از علاقه‌مندی‌ها`}
                      className="grid size-10 shrink-0 place-items-center rounded-full text-muted hover:bg-error/10 hover:text-error"
                    >
                      <X size={20} aria-hidden="true" />
                    </button>
                  </li>
                ))}

              </ul>
            )}

          </section>
        )}

        {/* Profile settings */}
        {activeTab === "settings" && (
          <section aria-labelledby="settings-heading">

            <h2
              id="settings-heading"
              className="mb-6 text-2xl font-black"
            >
              تنظیمات حساب
            </h2>

            <form
              className="rounded-card border border-border bg-surface p-6"
              onSubmit={(event) => {
                event.preventDefault();

                const data = new FormData(
                  event.currentTarget,
                );

                const value = String(
                  data.get("name") ?? "",
                ).trim();

                if (value && value.length <= 40) {
                  updateName(value);
                }
              }}
            >

              <label
                htmlFor="display-name"
                className="text-sm font-bold"
              >
                نام نمایشی آزمایشی
              </label>

              <input
                key={name}
                id="display-name"
                name="name"
                defaultValue={name}
                required
                maxLength={40}
                className="mt-3 min-h-12 w-full rounded-xl border border-border bg-background px-4"
              />

              <button
                type="submit"
                className="mt-5 min-h-12 rounded-full bg-primary px-6 font-bold text-primary-foreground"
              >
                ذخیره تغییرات
              </button>

              <p className="mt-4 text-xs text-muted">
                نام نمایشی فعلی: {name}
              </p>

            </form>

          </section>
        )}

        <p className="text-xs leading-6 text-muted">
          اطلاعات این حساب صرفاً آزمایشی است و در همین
          مرورگر نگهداری می‌شود.
        </p>

      </div>

    </div>
  );
}
