
import type { Metadata } from "next";

import { EventCalendar } from "@/features/calendar/components/event-calendar";
import { parseMonth } from "@/features/calendar/lib/persian-calendar";
import { events } from "@/features/events/data/events-data";

export const metadata: Metadata = {
  title: "تقویم رویدادها",
  description:
    "تقویم شمسی رویدادهای فرهنگی و هنری پالس؛ برنامه کنسرت‌ها، سینما، تئاتر و جشنواره‌ها.",
  robots: {
    index: false,
  },
};

type CalendarPageProps = {
  searchParams: Promise<{
    month?: string | string[];
    day?: string | string[];
  }>;
};

export default async function CalendarPage({
  searchParams,
}: CalendarPageProps) {
  const query = await searchParams;

  const month = parseMonth(query.month);

  const selectedDay =
    typeof query.day === "string" &&
    /^\d{1,2}$/.test(query.day)
      ? Number(query.day)
      : undefined;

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
