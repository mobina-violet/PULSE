
import type { Metadata } from "next";
import { Suspense } from "react";

import { EventCalendar } from "@/features/calendar/components/event-calendar";
import { parseMonth } from "@/features/calendar/lib/persian-calendar";

import { getEvents } from "@/lib/api";


export const metadata: Metadata = {

  title: "تقویم رویدادها",

  description:
    "تقویم شمسی رویدادهای فرهنگی و هنری پالس؛ برنامه کنسرت‌ها، سینما و تئاتر.",

  alternates: {
    canonical: "/calendar",
  },

  robots: {
    index: false,
  },

  openGraph: {

    title: "تقویم رویدادها | PULSE",

    description:
      "برای تجربه‌های فرهنگی و هنری آینده برنامه‌ریزی کنید.",

    url: "/calendar",

    images: [
      {
        url: "/images/hero/cinema.webp",
        alt: "تقویم رویدادهای پالس",
      },
    ],

  },

};


type CalendarPageProps = {
  searchParams: Promise<{
    month?: string | string[];
    day?: string | string[];
  }>;
};


async function CalendarContent({
  searchParams,
}: CalendarPageProps) {

  const query = await searchParams;

  const month = parseMonth(query.month);

  const selectedDay =
    typeof query.day === "string" &&
    /^\d{1,2}$/.test(query.day) &&
    Number(query.day) >= 1 &&
    Number(query.day) <= 31
      ? Number(query.day)
      : undefined;

  const events = await getEvents();


  return (

    <main
      id="main-content"
      tabIndex={-1}
      className="container-pulse min-h-[80svh] pb-20 pt-10"
    >

      <header className="mb-8">

        <p
          lang="en"
          className="mb-3 font-brand text-xs tracking-widest text-secondary"
        >
          PLAN YOUR EXPERIENCE
        </p>

        <h1 className="text-3xl font-black sm:text-4xl">
          تقویم رویدادها
        </h1>

        <p className="mt-4 max-w-xl text-sm leading-8 text-muted">
          رویدادهای فرهنگی و هنری را براساس تاریخ
          بررسی کن و برای تجربه‌های بعدی برنامه‌ریزی کن.
        </p>

      </header>

      <EventCalendar
        month={month}
        selectedDay={selectedDay}
        events={events}
      />

    </main>

  );
}


export default function CalendarPage({
  searchParams,
}: CalendarPageProps) {

  return (

    <Suspense
      fallback={
        <main className="container-pulse min-h-screen py-16">

          <div className="mb-8 h-10 w-48 rounded bg-white/10 motion-safe:animate-pulse" />

          <div className="h-[500px] rounded-card border border-border bg-surface motion-safe:animate-pulse" />

          <p role="status" className="mt-5 text-center text-muted">
            در حال دریافت تقویم رویدادها...
          </p>

        </main>
      }
    >

      <CalendarContent
        searchParams={searchParams}
      />

    </Suspense>

  );
}
