
import Link from "next/link";
import {
  ArrowDown,
  ArrowUpLeft,
  Sparkles,
  Compass,
} from "lucide-react";

import { HeroSlider } from "./hero-slider";
import { heroSlides } from "../data/hero-data";

export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate overflow-hidden"
    >
      {/* Background effects */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -end-24 size-[450px] rounded-full bg-secondary/10 blur-[150px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 start-0 size-72 rounded-full bg-primary/5 blur-[120px]"
      />

      <div className="container-pulse relative pb-10 pt-12 sm:pt-16 lg:pb-16 lg:pt-20">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">

          {/* Hero content */}
          <div className="relative min-w-0">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-secondary/25 bg-secondary/10 px-4 py-2 text-xs text-secondary">
              <Sparkles size={15} aria-hidden="true" />
              <span>آغاز یک تجربه متفاوت</span>
            </div>

            <h1
              id="hero-heading"
              className="text-[clamp(2.25rem,4.4vw,4.5rem)] font-black leading-[1.4] tracking-tight"
            >
              زندگی را فقط

              <span className="block">
                تماشا نکن؛
              </span>

              <span className="block text-primary">
                تجربه‌اش کن.
              </span>
            </h1>

            <p className="mt-6 max-w-lg text-sm leading-8 text-muted sm:text-base sm:leading-9">
              از اولین نت موسیقی تا آخرین پرده نمایش،
              لحظه‌هایی را کشف کن که فراموش نمی‌شوند.
              پالس، فضایی برای{" "}
              <strong className="font-semibold text-foreground">
                کشف و رزرو کنسرت، سینما و تئاتر
              </strong>{" "}
              و سایر رویدادهای فرهنگی و هنری است.
            </p>

            {/* CTA buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/events"
                className="group inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-primary px-6 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary-hover sm:px-8"
              >
                کشف رویدادها

                <ArrowUpLeft
                  size={20}
                  aria-hidden="true"
                  className="transition-transform duration-300 motion-safe:group-hover:-translate-x-1 motion-safe:group-hover:-translate-y-1 motion-reduce:transition-none"
                />
              </Link>

              <Link
                href="#categories"
                className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full border border-border bg-surface/50 px-6 text-sm font-medium transition-colors hover:border-secondary/50"
              >
                <Compass
                  size={18}
                  aria-hidden="true"
                  className="text-secondary"
                />

                دسته‌بندی‌ها
              </Link>
            </div>

            {/* Brand signature */}
            <div className="mt-10 flex items-center gap-3 border-t border-border pt-5">
              <span
                aria-hidden="true"
                className="size-2 rounded-full bg-primary"
              />

              <p
                dir="ltr"
                lang="en"
                className="font-brand text-xs tracking-[0.2em] text-muted"
              >
                FEEL THE MOMENT.
              </p>
            </div>
          </div>

          {/* Interactive slider */}
          <HeroSlider slides={heroSlides} />
        </div>

        {/* Scroll indicator */}
        <div className="mt-12 flex items-center justify-between border-t border-border pt-5">
          <Link
            href="#event-search"
            className="group inline-flex items-center gap-2 text-xs text-muted transition-colors hover:text-primary"
          >
            <span className="grid size-9 place-items-center rounded-full border border-border">
              <ArrowDown size={15} aria-hidden="true" />
            </span>

            شروع ماجراجویی
          </Link>

          <span
            dir="ltr"
            aria-hidden="true"
            className="font-brand text-xs tracking-widest text-secondary"
          >
            01 — EXPLORE
          </span>
        </div>
      </div>
    </section>
  );
}
