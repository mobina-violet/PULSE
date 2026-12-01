
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Ticket } from "lucide-react";

import { events } from "@/features/events/data/events-data";

export const metadata: Metadata = {
  title: "انتخاب صندلی",
  robots: {
    index: false,
    follow: false,
  },
};

type BookingPageProps = {
  params: Promise<{
    sessionId: string;
  }>;
};

export default async function BookingPage({
  params,
}: BookingPageProps) {

  const { sessionId } = await params;

  const event = events.find((item) =>
    item.sessions.some(
      (session) => session.id === sessionId,
    ),
  );

  if (!event) {
    notFound();
  }

  const session = event.sessions.find(
    (item) => item.id === sessionId,
  );

  if (!session) {
    notFound();
  }

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="container-pulse min-h-[75svh] py-16"
    >
      <div className="glass mx-auto max-w-xl rounded-card p-6 text-center sm:p-10">

        <span className="mx-auto mb-6 grid size-16 place-items-center rounded-2xl bg-primary/10 text-primary">
          <Ticket size={32} aria-hidden="true" />
        </span>

        <h1 className="text-3xl font-black">
          انتخاب صندلی
        </h1>

        <p className="mt-4 text-xl font-bold text-primary">
          {event.title}
        </p>

        <p className="mt-3 text-muted">
          سانس انتخاب‌شده: {session.time}
        </p>

        <p className="mt-3 text-muted">
          شناسه سانس: {session.id}
        </p>

        {!session.available ? (
          <p className="mt-6 font-medium text-error">
            ظرفیت این سانس تکمیل شده است.
          </p>
        ) : (
          <p className="mt-6 text-sm leading-8 text-muted">
            نقشه تعاملی سالن و امکان انتخاب صندلی
            در مرحله بعد به این صفحه اضافه خواهد شد.
          </p>
        )}

        <Link
          href={`/events/${event.slug}`}
          className="mt-8 inline-flex rounded-full border border-secondary/30 px-6 py-3 text-sm hover:border-primary"
        >
          بازگشت به جزئیات رویداد
        </Link>

      </div>
    </main>
  );
}
