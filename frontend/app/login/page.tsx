
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { LoginForm } from "@/features/account/components/login-form";

export const metadata: Metadata = {
  title: "ورود به حساب کاربری",
  robots: {
    index: false,
    follow: false,
  },
};

export default function LoginPage() {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="container-pulse grid min-h-[80svh] items-center gap-10 py-10 lg:grid-cols-2 lg:py-16"
    >
      <div className="mx-auto w-full max-w-md">

        <Link
          href="/"
          className="mb-6 inline-block text-sm text-muted hover:text-primary"
        >
          بازگشت به صفحه اصلی
        </Link>

        <LoginForm />

      </div>

      <aside className="hidden overflow-hidden rounded-card border border-border lg:block">

        <div className="relative aspect-[5/4]">
          <Image
            src="/images/hero/concert.webp"
            alt=""
            fill
            sizes="50vw"
            className="object-cover"
          />
        </div>

        <div className="bg-surface p-8">

          <p
            lang="en"
            className="font-brand text-xs tracking-widest text-secondary"
          >
            YOUR NEXT EXPERIENCE
          </p>

          <p className="mt-4 text-2xl font-black">
            تجربه‌های تازه، منتظر تو هستند.
          </p>

          <p className="mt-4 text-sm leading-8 text-muted">
            بلیت‌ها، رویدادهای موردعلاقه و تجربه‌های
            آینده‌ات را در یک جا مدیریت کن.
          </p>

        </div>

      </aside>

    </main>
  );
}
