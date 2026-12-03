
"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { useFormStatus } from "react-dom";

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
  CheckCircle2,
  LoaderCircle,
} from "lucide-react";

import type { AuthUser } from "@/lib/auth";
import type { BookingDetails } from "@/lib/booking";
import type { FavoriteEvent } from "@/lib/account";

import {
  setFavoriteAction,
  updateProfileAction,
} from "../actions/account-actions";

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


type AccountDashboardProps = {
  user: AuthUser;
  tickets: readonly BookingDetails[];
  favorites: readonly FavoriteEvent[];
};


// Logout Button
function LogoutButton() {

  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="mt-5 flex min-h-12 w-full items-center gap-3 border-t border-border px-3 pt-4 text-sm text-error disabled:opacity-50"
    >

      <LogOut
        size={18}
        aria-hidden="true"
      />

      {pending
        ? "در حال خروج..."
        : "خروج از حساب"}

    </button>
  );
}


// Account Dashboard
export function AccountDashboard({
  user,
  tickets,
  favorites,
}: AccountDashboardProps) {

  const router = useRouter();

  const [activeTab, setActiveTab] =
    useState<Tab>("overview");

  const [pending, setPending] =
    useState(false);

  const [error, setError] =
    useState("");

  const [success, setSuccess] =
    useState("");


  // Backend User Information
  const name = user.name || "کاربر پالس";


  // Dashboard Statistics
  const totalSpent = tickets.reduce(
    (total, ticket) =>
      total + ticket.totalPrice,
    0,
  );


  const visibleTickets =
    activeTab === "overview"
      ? tickets.slice(0, 1)
      : tickets;


  // Change Dashboard Tab
  function changeTab(tab: Tab) {

    setActiveTab(tab);
    setError("");
    setSuccess("");

  }


  // Remove Favorite
  async function removeFavorite(slug: string) {

    setPending(true);
    setError("");
    setSuccess("");

    try {

      const result = await setFavoriteAction(
        slug,
        false,
      );

      if (!result.ok) {

        setError(result.error);
        return;

      }

      setSuccess(
        "رویداد از علاقه‌مندی‌ها حذف شد.",
      );

      router.refresh();

    } catch {

      setError(
        "ارتباط با سرور برقرار نشد.",
      );

    } finally {

      setPending(false);

    }
  }


  // Save Profile
  async function saveProfile(
    event: FormEvent<HTMLFormElement>,
  ) {

    event.preventDefault();

    setPending(true);
    setError("");
    setSuccess("");

    const data = new FormData(
      event.currentTarget,
    );

    const value = String(
      data.get("name") ?? "",
    ).trim();

    try {

      const result = await updateProfileAction(
        value,
      );

      if (!result.ok) {

        setError(result.error);
        return;

      }

      setSuccess(
        "اطلاعات پروفایل با موفقیت ذخیره شد.",
      );

      router.refresh();

    } catch {

      setError(
        "ذخیره اطلاعات امکان‌پذیر نیست.",
      );

    } finally {

      setPending(false);

    }
  }


  return (

    <div className="grid items-start gap-8 lg:grid-cols-[250px_minmax(0,1fr)]">

      {/* Dashboard Sidebar */}
      <aside className="rounded-card border border-border bg-surface p-4 lg:sticky lg:top-28">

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

          <p
            dir="ltr"
            className="mt-2 text-xs text-muted"
          >
            {user.phone}
          </p>

          <p className="mt-3 text-xs text-primary">
            حساب نمایشی احرازشده
          </p>

          <p
            lang="en"
            className="mt-2 font-brand text-xs text-muted"
          >
            PULSE MEMBER
          </p>

        </div>


        {/* Navigation */}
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
                disabled={pending}
                aria-pressed={activeTab === item.id}
                onClick={() => changeTab(item.id)}
                className={cn(
                  "flex min-h-12 items-center gap-2 rounded-xl px-3 text-start text-sm transition-colors disabled:opacity-60",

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


        <form action={logoutAction}>
          <LogoutButton />
        </form>

      </aside>


      {/* Main Content */}
      <div className="min-w-0 space-y-8">


        {/* Feedback Messages */}
        {error && (

          <p
            role="alert"
            className="rounded-xl border border-error/25 bg-error/5 p-4 text-sm text-error"
          >
            {error}
          </p>

        )}


        {success && (

          <div
            role="status"
            className="flex items-center gap-3 rounded-xl border border-primary/25 bg-primary/5 p-4 text-sm text-primary"
          >

            <CheckCircle2
              size={20}
              className="shrink-0"
              aria-hidden="true"
            />

            {success}

          </div>

        )}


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


            <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">

              {/* Bookings Count */}
              <button
                type="button"
                onClick={() => changeTab("tickets")}
                className="rounded-card border border-border bg-surface p-6 text-start hover:border-secondary"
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
                onClick={() => changeTab("favorites")}
                className="rounded-card border border-border bg-surface p-6 text-start hover:border-secondary"
              >

                <span className="mb-5 grid size-12 place-items-center rounded-xl bg-secondary/10 text-secondary">

                  <Heart
                    size={24}
                    aria-hidden="true"
                  />

                </span>

                <span className="block text-3xl font-black text-primary">

                  {favorites.length.toLocaleString("fa-IR")}

                </span>

                <span className="mt-2 block text-sm text-muted">
                  علاقه‌مندی‌ها
                </span>

              </button>


              {/* Total Amount */}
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
                    onClick={() => changeTab("tickets")}
                    className="text-xs text-secondary hover:text-primary"
                  >
                    مشاهده همه
                  </button>

                )}

            </div>


            {visibleTickets.length === 0 ? (

              <div className="rounded-card border border-dashed border-border bg-surface/40 p-10 text-center">

                <Ticket
                  size={36}
                  className="mx-auto mb-5 text-secondary"
                  aria-hidden="true"
                />

                <h3 className="text-lg font-bold">
                  هنوز سفارشی ثبت نکرده‌ای.
                </h3>

                <p className="mt-3 text-sm text-muted">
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
                    bookingId: String(ticket.bookingId),
                  });

                  return (

                    <article
                      key={ticket.bookingId}
                      className="overflow-hidden rounded-card border border-secondary/25 bg-surface"
                    >

                      <div className="bg-linear-to-br from-secondary/10 to-transparent p-5 sm:p-6">

                        <div className="flex flex-wrap items-center justify-between gap-3">

                          <span
                            lang="en"
                            className="font-brand text-xs tracking-widest text-secondary"
                          >
                            PULSE / DIGITAL TICKET
                          </span>

                          <span className="rounded-full bg-primary/10 px-3 py-1 text-xs text-primary">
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


                      <div className="border-t border-dashed border-border p-5 sm:p-6">

                        <div className="grid gap-5 sm:grid-cols-3">

                          <div>

                            <p className="text-xs text-muted">
                              شماره سفارش
                            </p>

                            <p
                              dir="ltr"
                              className="mt-2 w-fit font-brand text-sm font-bold text-secondary"
                            >

                              PULSE-{String(ticket.bookingId).padStart(6, "0")}

                            </p>

                          </div>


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


                        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5">

                          <span className="text-xs text-muted">
                            پرداخت آزمایشی
                          </span>

                          <Link
                            href={`/booking/${encodeURIComponent(ticket.sessionId)}/payment/result?${query.toString()}`}
                            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-secondary/30 bg-secondary/5 px-5 text-sm text-secondary hover:border-primary hover:text-primary"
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


            {favorites.length === 0 ? (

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

                {favorites.map((event) => (

                  <li
                    key={event.id}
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


                    <button
                      type="button"
                      disabled={pending}
                      onClick={() =>
                        removeFavorite(event.slug)
                      }
                      aria-label={`حذف ${event.title} از علاقه‌مندی‌ها`}
                      className="grid size-10 shrink-0 place-items-center rounded-full text-muted hover:bg-error/10 hover:text-error disabled:opacity-50"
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
              onSubmit={saveProfile}
              className="rounded-card border border-border bg-surface p-6 sm:p-8"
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
                    مدیریت اطلاعات حساب کاربری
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
                disabled={pending}
                className="mt-3 min-h-12 w-full rounded-xl border border-border bg-background px-4 outline-none focus:border-primary"
              />


              <label
                htmlFor="profile-phone"
                className="mt-6 block text-sm font-bold"
              >
                شماره موبایل حساب نمونه
              </label>

              <input
                id="profile-phone"
                value={user.phone}
                readOnly
                dir="ltr"
                className="mt-3 min-h-12 w-full rounded-xl border border-border bg-background px-4 text-muted"
              />


              <button
                type="submit"
                disabled={pending}
                className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full bg-primary px-6 font-bold text-primary-foreground hover:bg-primary-hover disabled:opacity-50"
              >

                {pending && (

                  <LoaderCircle
                    size={18}
                    className="motion-safe:animate-spin"
                    aria-hidden="true"
                  />

                )}

                {pending
                  ? "در حال ذخیره..."
                  : "ذخیره تغییرات"}

              </button>

            </form>

          </section>

        )}


        {/* Account Notice */}
        <p className="text-xs leading-7 text-muted">
          اطلاعات این حساب نمایشی در دیتابیس ذخیره
          می‌شوند. پرداخت‌ها شبیه‌سازی‌شده هستند
          و بلیت‌ها اعتبار ورود به رویداد واقعی ندارند.
          اطلاعات شخصی واقعی وارد نکنید.
        </p>

      </div>

    </div>

  );
}
