
import type { Metadata } from "next";
import { Suspense } from "react";
import { redirect } from "next/navigation";

import { AccountDashboard } from "@/features/account/components/account-dashboard";

import {
  getCurrentUser,
  getAccessToken,
} from "@/lib/auth";

import { ApiError } from "@/lib/api";
import { getMyBookings } from "@/lib/booking";
import { getFavorites } from "@/lib/account";


export const metadata: Metadata = {
  title: "حساب کاربری",
  robots: {
    index: false,
    follow: false,
  },
};


async function AccountContent() {

  const user = await getCurrentUser();
  const token = await getAccessToken();

  if (!user || !token) {
    redirect("/login");
  }

  let bookings;
  let favorites;

  try {

    [bookings, favorites] = await Promise.all([
      getMyBookings(token),
      getFavorites(token),
    ]);

  } catch (error) {

    if (
      error instanceof ApiError &&
      error.status === 401
    ) {
      redirect("/login");
    }

    throw error;

  }


  return (

    <main
      id="main-content"
      tabIndex={-1}
      className="container-pulse min-h-[80svh] py-10 sm:py-14"
    >

      <header className="mb-8">

        <p
          lang="en"
          className="mb-3 font-brand text-xs tracking-widest text-secondary"
        >
          PULSE / PERSONAL SPACE
        </p>

        <h1 className="text-3xl font-black">
          حساب کاربری
        </h1>

        <p className="mt-3 text-sm text-muted">
          مدیریت بلیت‌ها و تجربه‌های موردعلاقه
        </p>

      </header>

      <AccountDashboard
        key={user.id}
        user={user}
        tickets={bookings}
        favorites={favorites}
      />

    </main>

  );
}


export default function AccountPage() {

  return (

    <Suspense
      fallback={
        <main className="container-pulse min-h-screen py-16">

          <div className="h-96 rounded-card border border-border bg-surface motion-safe:animate-pulse" />

          <p role="status" className="mt-5 text-center text-muted">
            در حال دریافت اطلاعات حساب...
          </p>

        </main>
      }
    >

      <AccountContent />

    </Suspense>

  );
}
