
"use client";

import Link from "next/link";
import {
  AlertCircle,
  RefreshCcw,
  ArrowRight,
} from "lucide-react";


type ErrorPageProps = {
  error: Error & {
    digest?: string;
  };

  reset: () => void;
};


export default function ErrorPage({
  reset,
}: ErrorPageProps) {

  return (

    <main
      id="main-content"
      className="container-pulse flex min-h-[75svh] items-center justify-center py-16"
    >

      <section className="w-full max-w-lg rounded-card border border-border bg-surface p-8 text-center sm:p-12">

        <span className="mx-auto mb-6 grid size-20 place-items-center rounded-full bg-error/10 text-error">

          <AlertCircle
            size={40}
            aria-hidden="true"
          />

        </span>

        <p
          lang="en"
          className="mb-4 font-brand text-xs tracking-widest text-secondary"
        >
          PULSE / SOMETHING WENT WRONG
        </p>

        <h1 className="text-2xl font-black">
          مشکلی پیش آمده است.
        </h1>

        <p className="mt-4 text-sm leading-8 text-muted">
          در حال حاضر امکان دریافت اطلاعات وجود ندارد.
          لطفاً دوباره تلاش کن.
        </p>

        <button
          type="button"
          onClick={reset}
          className="mt-8 flex min-h-14 w-full items-center justify-center gap-3 rounded-full bg-primary font-bold text-primary-foreground hover:bg-primary-hover"
        >

          <RefreshCcw
            size={20}
            aria-hidden="true"
          />

          تلاش مجدد

        </button>

        <Link
          href="/"
          className="mt-5 inline-flex items-center gap-2 text-sm text-muted hover:text-primary"
        >

          <ArrowRight
            size={18}
            aria-hidden="true"
          />

          بازگشت به صفحه اصلی

        </Link>

      </section>

    </main>

  );
}
