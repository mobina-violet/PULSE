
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
  type DemoTicket,
} from "../store/account-store";

import { logoutAction } from "../actions/auth-actions";
import { cn } from "@/lib/utils";


// Dashboard Navigation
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


// Dashboard Props
type AccountDashboardProps = {
  authenticated: boolean;

  tickets: readonly DemoTicket[];

  events: readonly {
    slug: string;
    title: string;
  }[];
};


// Account Dashboard
export function AccountDashboard({
  events,
  authenticated,
  tickets,
}: AccountDashboardProps) {

  const [activeTab, setActiveTab] =
    useState<Tab>("overview");

  const [isLoggingOut, setIsLoggingOut] =
    useState(false);

  const [logoutError, setLogoutError] =
    useState("");

  const ready = useAccountReady();


  // Server-side Authentication
  const isLoggedIn = authenticated;


  // Local Account State
  const name = useAccountStore(
    (state) => state.name,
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


  // Favorite Events
  const favoriteEvents = events.filter(
    (event) => favorites.includes(event.slug),
  );


  // Tickets Received From Backend
  const visibleTickets =
    activeTab === "overview"
      ? tickets.slice(0, 1)
      : tickets;


  // Total Booking Amount
  const totalSpent = tickets.reduce(
    (total, ticket) => total + ticket.totalPrice,
    0,
  );


  // Loading State
  if (!ready) {
    return (
      <div
        role="status"
        className="space-y-5 motion-safe:animate-pulse"
      >

        <div className="h-20 rounded-card border border-border bg-surface" />

        <div className="h-96 rounded-card border border-border bg-surface" />

        <p className="text-center text-sm text-muted">
          در حال آماده‌سازی حساب...
        </p>

      </div>
    );
  }


  // Authentication Check
  if (!isLoggedIn) {
    return (

      <section className="mx-auto max-w-md rounded-card border border-border bg-surface p-8 text-center">

        <UserRound
          size={36}
          className="mx-auto mb-5 text-secondary"
          aria-hidden="true"
        />

        <h2 className="text-xl font-black">
          وارد حساب کاربری خود شو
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

      {/* Dashboard Sidebar */}
      <aside className="rounded-card border border-border bg-surface p-4 lg:sticky lg:top-28">

        {/* User Profile */}
        <div className="border-b border-border p-4 pb-6 text-center">

          <span className="mx-auto mb-4 grid size-16 place-items-center rounded-full bg-secondary/15 text-secondary">

            <UserRound
              size={30}
              aria-hidden="true"
            />

          </span>

          <p className="font-bold">
            {name}
          </p>

          <p className="mt-2 text-xs text-primary">
            حساب کاربری تأییدشده
          </p>

          <p className="mt-2 text-xs text-muted">
            PULSE MEMBER
          </p>

        </div>


        {/* Dashboard Navigation */}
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


        {/* Logout */}
        <button
          type="button"
          disabled={isLoggingOut}
          onClick={async () => {

            setIsLoggingOut(true);
            setLogoutError("");

            try {

              logout();

              await logoutAction();

            } catch {

              setLogoutError(
                "خروج از حساب انجام نشد. دوباره تلاش کن.",
              );

            } finally {

              setIsLoggingOut(false);

            }

          }}
          className="mt-5 flex min-h-12 w-full items-center gap-3 border-t border-border px-3 pt-4 text-sm text-error disabled:opacity-50"
        >

          <LogOut
            size={18}
            aria-hidden="true"
          />

          {isLoggingOut
            ? "در حال خروج..."
            : "خروج از حساب"}

        </button>

        {logoutError && (
          <p
            role="alert"
            className="mt-3 text-xs text-error"
          >
            {logoutError}
          </p>
        )}

      </aside>


      {/* Dashboard Main Content */}
      <div className="min-w-0 space-y-8">


        {/* Overview */}
        {activeTab === "overview" && (

          <section aria-labelledby="overview-heading">

            <p
              lang="en"
              className="mb-3 font-brand text-xs tracking-widest text-secondary"
            >
              YOUR PERSONAL SPACE
            </p>

            <h2
              id="overview-heading"
              className="text-2xl font-black sm:text-3xl"
            >
              خوش آمدی، {name}
            </h2>

            <p className="mt-3 text-sm text-muted">
              تجربه‌های تو، همه در یک جا.
            </p>


            {/* Dashboard Statistics */}
            <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">


              {/* Tickets Count */}
              <button
                type="button"
                onClick={() => setActiveTab("tickets")}
                className="rounded-card border border-border bg-surface p-6 text-start transition-colors hover:border-secondary"
              >

                <span className="mb-5 grid size-12 place-items-center rounded-xl bg-primary/10 text-primary">

                  <Ticket
                    size={24}
                    aria-hidden="true"
                  />

                </span>

                <span className="block text-3xl font-black text-primary">

                  {tickets.length.toLocaleString("fa-IR")}

                </span>

                <span className="mt-2 block text-sm text-muted">
                  سفارش‌های ثبت‌شده
                </span>

              </button>


              {/* Favorites Count */}
              <button
                type="button"
                onClick={() => setActiveTab("favorites")}
                className="rounded-card border border-border bg-surface p-6 text-start transition-colors hover:border-secondary"
              >

                <span className="mb-5 grid size-12 place-items-center rounded-xl bg-secondary/10 text-secondary">

                  <Heart
                    size={24}
                    aria-hidden="true"
                  />

                </span>

                <span className="block text-3xl font-black text-primary">

                  {favoriteEvents.length.toLocaleString("fa-IR")}

                </span>

                <span className="mt-2 block text-sm text-muted">
                  علاقه‌مندی‌ها
                </span>

              </button>


              {/* Booking Total */}
              <div className="rounded-card border border-border bg-surface p-6">

                <span className="mb-5 grid size-12 place-items-center rounded-xl bg-secondary/10 text-secondary">

                  <History
                    size={24}
                    aria-hidden="true"
                  />

                </span>

                <span className="block text-2xl font-black text-primary">

                  {totalSpent.toLocaleString("fa-IR")}

                </span>

                <span className="mt-2 block text-xs text-muted">
                  تومان
                </span>

                <span className="mt-2 block text-sm text-muted">
                  مجموع سفارش‌های آزمایشی
                </span>

              </div>

            </div>

          </section>

        )}


        {/* Tickets and Booking History */}
        {(activeTab === "overview" ||
          activeTab === "tickets" ||
          activeTab === "history") && (

          <section aria-labelledby="tickets-heading">

            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">

              <h2
                id="tickets-heading"
                className="text-xl font-black"
              >

                {activeTab === "overview"
                  ? "آخرین سفارش ثبت‌شده"
                  : activeTab === "history"
                    ? "تاریخچه رزرو"
                    : "بلیت‌های من"}

              </h2>

              {activeTab === "overview" &&
                tickets.length > 0 && (

                  <button
                    type="button"
                    onClick={() => setActiveTab("tickets")}
                    className="text-xs font-medium text-secondary hover:text-primary"
                  >
                    مشاهده همه
                  </button>

                )}

            </div>


            {/* Empty State */}
            {visibleTickets.length === 0 ? (

              <div className="rounded-card border border-dashed border-border bg-surface/40 p-10 text-center">

                <span className="mx-auto mb-5 grid size-16 place-items-center rounded-2xl bg-secondary/10">

                  <Ticket
                    className="text-secondary"
                    size={32}
                    aria-hidden="true"
                  />

                </span>

                <h3 className="text-lg font-bold">
                  هنوز سفارشی ثبت نکرده‌ای.
                </h3>

                <p className="mt-3 text-sm leading-7 text-muted">
                  اولین تجربه خود را با پالس آغاز کن.
                </p>

                <Link
                  href="/events"
                  className="mt-6 inline-flex min-h-12 items-center rounded-full bg-primary px-6 text-sm font-bold text-primary-foreground"
                >
                  کشف رویدادها
                </Link>

              </div>

            ) : (

              /* Tickets List */
              <div className="space-y-4">

                {visibleTickets.map((ticket) => {

                  const date = new Intl.DateTimeFormat(
                    "fa-IR-u-ca-persian",
                    {
                      dateStyle: "long",
                      timeZone: "UTC",
                    },
                  ).format(new Date(ticket.date));


                  // Booking ID from Backend
                  const query = new URLSearchParams({
                    bookingId: ticket.id,
                  });


                  return (

                    <article
                      key={ticket.id}
                      className="overflow-hidden rounded-card border border-secondary/25 bg-surface"
                    >


                      {/* Ticket Header */}
                      <div className="bg-linear-to-br from-secondary/10 to-transparent p-5 sm:p-6">

                        <div className="flex flex-wrap items-center justify-between gap-3">

                          <span
                            lang="en"
                            className="font-brand text-xs tracking-widest text-secondary"
                          >
                            PULSE / DIGITAL TICKET
                          </span>

                          <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                            رزرو تأییدشده
                          </span>

                        </div>


                        <h3 className="mt-5 text-2xl font-black">
                          {ticket.eventTitle}
                        </h3>


                        <p className="mt-3 text-sm leading-7 text-muted">

                          {ticket.venue}

                          {" · "}

                          {date}

                          {" · "}

                          {ticket.time}

                        </p>

                      </div>


                      {/* Ticket Details */}
                      <div className="border-t border-dashed border-border p-5 sm:p-6">

                        <div className="grid gap-5 sm:grid-cols-3">


                          {/* Booking Number */}
                          <div>

                            <p className="text-xs text-muted">
                              شماره سفارش
                            </p>

                            <p
                              dir="ltr"
                              className="mt-2 w-fit font-brand text-sm font-bold text-secondary"
                            >

                              PULSE-{ticket.id.padStart(6, "0")}

                            </p>

                          </div>


                          {/* Seat Numbers */}
                          <div>

                            <p className="text-xs text-muted">
                              صندلی‌ها
                            </p>

                            <p
                              dir="ltr"
                              className="mt-2 w-fit font-brand font-bold text-primary"
                            >

                              {ticket.seats.join(" · ")}

                            </p>

                          </div>


                          {/* Total Price */}
                          <div>

                            <p className="text-xs text-muted">
                              مبلغ شبیه‌سازی‌شده
                            </p>

                            <p className="mt-2 text-sm font-bold">

                              {ticket.totalPrice.toLocaleString("fa-IR")}

                              {" "}تومان

                            </p>

                          </div>

                        </div>


                        {/* Ticket Actions */}
                        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5">

                          <span className="text-xs text-muted">
                            پرداخت آزمایشی
                          </span>


                          <Link
                            href={`/booking/${encodeURIComponent(ticket.sessionId)}/payment/result?${query.toString()}`}
                            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-secondary/30 bg-secondary/5 px-5 text-sm font-medium text-secondary transition-colors hover:border-primary hover:text-primary"
                          >

                            <Ticket
                              size={17}
                              aria-hidden="true"
                            />

                            مشاهده بلیت

                          </Link>

                        </div>

                      </div>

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

              <div className="rounded-card border border-dashed border-border bg-surface/40 p-10 text-center">

                <Heart
                  size={36}
                  className="mx-auto mb-5 text-secondary"
                  aria-hidden="true"
                />

                <h3 className="text-lg font-bold">
                  هنوز علاقه‌مندی‌ای ثبت نشده است.
                </h3>

                <p className="mt-3 text-sm text-muted">
                  رویدادهای موردعلاقه‌ات را به فهرست اضافه کن.
                </p>

                <Link
                  href="/events"
                  className="mt-6 inline-flex min-h-12 items-center rounded-full bg-primary px-6 text-sm font-bold text-primary-foreground"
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

                    <div className="flex min-w-0 items-center gap-3">

                      <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-secondary/10 text-secondary">

                        <Heart
                          size={20}
                          aria-hidden="true"
                        />

                      </span>

                      <Link
                        href={`/events/${encodeURIComponent(event.slug)}`}
                        className="font-bold hover:text-primary"
                      >
                        {event.title}
                      </Link>

                    </div>


                    {/* Remove Favorite */}
                    <button
                      type="button"
                      onClick={() => toggleFavorite(event.slug)}
                      aria-label={`حذف ${event.title} از علاقه‌مندی‌ها`}
                      className="grid size-10 shrink-0 place-items-center rounded-full text-muted transition-colors hover:bg-error/10 hover:text-error"
                    >

                      <X
                        size={20}
                        aria-hidden="true"
                      />

                    </button>

                  </li>

                ))}

              </ul>

            )}

          </section>

        )}


        {/* Profile Settings */}
        {activeTab === "settings" && (

          <section aria-labelledby="settings-heading">

            <h2
              id="settings-heading"
              className="mb-6 text-2xl font-black"
            >
              تنظیمات حساب
            </h2>


            <form
              className="rounded-card border border-border bg-surface p-6 sm:p-8"

              onSubmit={(event) => {

                event.preventDefault();

                const data = new FormData(
                  event.currentTarget,
                );

                const value = String(
                  data.get("name") ?? "",
                ).trim();

                if (
                  value &&
                  value.length <= 40
                ) {

                  updateName(value);

                }

              }}
            >


              <div className="mb-8 flex items-center gap-4">

                <span className="grid size-14 place-items-center rounded-2xl bg-secondary/10 text-secondary">

                  <UserRound
                    size={26}
                    aria-hidden="true"
                  />

                </span>

                <div>

                  <h3 className="font-bold">
                    اطلاعات پروفایل
                  </h3>

                  <p className="mt-2 text-xs text-muted">
                    مدیریت نام نمایشی حساب کاربری
                  </p>

                </div>

              </div>


              <label
                htmlFor="display-name"
                className="text-sm font-bold"
              >
                نام نمایشی
              </label>


              <input
                key={name}
                id="display-name"
                name="name"
                defaultValue={name}
                required
                maxLength={40}
                className="mt-3 min-h-12 w-full rounded-xl border border-border bg-background px-4 outline-none focus:border-primary"
              />


              <button
                type="submit"
                className="mt-5 min-h-12 rounded-full bg-primary px-6 font-bold text-primary-foreground transition-colors hover:bg-primary-hover"
              >
                ذخیره تغییرات
              </button>


              <p className="mt-4 text-xs text-muted">

                نام نمایشی فعلی: {name}

              </p>

              <p className="mt-3 text-xs text-muted">
                نام نمایشی فعلاً در همین مرورگر ذخیره می‌شود.
              </p>

            </form>

          </section>

        )}


        {/* Account Notice */}
        <p className="text-xs leading-7 text-muted">
          سفارش‌ها و رزروها در دیتابیس ذخیره می‌شوند.
          پرداخت‌ها شبیه‌سازی‌شده هستند.
          نام نمایشی و علاقه‌مندی‌ها فعلاً در مرورگر
          نگهداری می‌شوند.
        </p>

      </div>

    </div>

  );
}
