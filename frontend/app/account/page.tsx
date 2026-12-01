
import type { Metadata } from "next";

import { AccountDashboard } from "@/features/account/components/account-dashboard";
import { events } from "@/features/events/data/events-data";

export const metadata: Metadata = {
  title: "حساب کاربری",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AccountPage() {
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
        events={events.map(({ slug, title }) => ({
          slug,
          title,
        }))}
      />

    </main>
  );
}
