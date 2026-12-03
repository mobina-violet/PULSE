
import Link from "next/link";
import { Compass, ArrowUpLeft } from "lucide-react";


export default function NotFound() {

  return (

    <main
      id="main-content"
      className="container-pulse flex min-h-[75svh] items-center justify-center py-16"
    >

      <section className="relative w-full max-w-xl overflow-hidden rounded-card border border-secondary/25 bg-surface p-10 text-center">

        <Compass
          size={44}
          className="mx-auto mb-6 text-secondary"
          aria-hidden="true"
        />

        <p
          dir="ltr"
          className="font-brand text-[clamp(5rem,15vw,9rem)] font-black leading-none text-primary"
        >
          404
        </p>

        <h1 className="mt-6 text-2xl font-black">
          به نظر می‌رسد مسیر را گم کرده‌ای!
        </h1>

        <p className="mt-4 text-sm leading-8 text-muted">
          صفحه موردنظر پیدا نشد؛ اما هنوز
          تجربه‌های زیادی برای کشف کردن وجود دارند.
        </p>

        <Link
          href="/events"
          className="mt-8 inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-primary px-8 font-bold text-primary-foreground hover:bg-primary-hover"
        >

          کشف رویدادها

          <ArrowUpLeft
            size={20}
            aria-hidden="true"
          />

        </Link>

        <Link
          href="/"
          className="mt-5 block text-sm text-muted hover:text-primary"
        >
          بازگشت به خانه
        </Link>

      </section>

    </main>

  );
}
