
import type { Metadata } from "next";
import { Suspense } from "react";

import { getEvents, getHealth } from "@/lib/api";

export const metadata: Metadata = {
  title: "API Connection Test",
  robots: {
    index: false,
    follow: false,
  },
};

async function ApiTestContent() {
  try {
    const [health, events] = await Promise.all([
      getHealth(),
      getEvents(),
    ]);

    return (
      <main className="container-pulse min-h-screen py-16">
        <p className="font-brand text-xs text-secondary">
          PULSE / SYSTEM STATUS
        </p>

        <h1 className="mt-4 text-4xl font-black">
          وضعیت ارتباط با بک‌اند
        </h1>

        <div className="mt-8 rounded-card border border-primary/30 bg-surface p-6">
          <p className="font-bold text-primary">
            ارتباط با FastAPI برقرار است
          </p>

          <p className="mt-3 text-muted">
            Backend status: {health.status}
          </p>

          <p className="mt-2 text-muted">
            تعداد رویدادها:{" "}
            {events.length.toLocaleString("fa-IR")}
          </p>
        </div>

        <h2 className="mb-5 mt-10 text-2xl font-bold">
          رویدادهای دریافت‌شده از Python
        </h2>

        <section className="grid gap-5 md:grid-cols-3">
          {events.map((event) => (
            <article
              key={event.id}
              className="rounded-card border border-border bg-surface p-6"
            >
              <p className="text-xs text-secondary">
                {event.category}
              </p>

              <h3 className="mt-3 text-xl font-bold">
                {event.title}
              </h3>

              <p className="mt-3 text-sm text-muted">
                {event.venue}
              </p>

              <p className="mt-4 font-bold text-primary">
                {event.price.toLocaleString("fa-IR")}{" "}
                تومان
              </p>
            </article>
          ))}
        </section>

        <pre
          dir="ltr"
          className="mt-10 overflow-auto rounded-card border border-border bg-surface p-5 text-xs"
        >
          {JSON.stringify(events, null, 2)}
        </pre>
      </main>
    );
  } catch (error) {
    console.error("PULSE API connection failed", error);

    return (
      <main className="container-pulse min-h-screen py-16">
        <h1 className="text-3xl font-black">
          خطا در ارتباط با بک‌اند
        </h1>

        <p className="mt-4 text-red-400">
          دریافت اطلاعات از FastAPI ناموفق بود.
        </p>
      </main>
    );
  }
}

export default function ApiTestPage() {
  return (
    <Suspense
      fallback={
        <main className="container-pulse min-h-screen py-16">
          <p className="animate-pulse text-primary">
            در حال دریافت اطلاعات از بک‌اند...
          </p>
        </main>
      }
    >
      <ApiTestContent />
    </Suspense>
  );
}
