
import type { Metadata } from "next";

import Image from "next/image";
import Link from "next/link";

import {
  Compass,
  Ticket,
  Heart,
  CalendarDays,
  ArrowUpLeft,
} from "lucide-react";

export const metadata: Metadata = {
  title: "درباره پالس",
  description:
    "با پالس، پلتفرم کشف و برنامه‌ریزی تجربه‌های فرهنگی و هنری آشنا شوید.",
};

const values = [
  {
    title: "کشف تجربه‌های تازه",
    description:
      "رویدادهای متناسب با علایق خود را در دسته‌بندی‌های مختلف پیدا کن.",
    icon: Compass,
  },
  {
    title: "مسیر رزرو ساده",
    description:
      "از انتخاب رویداد و سانس تا انتخاب صندلی، در یک مسیر منسجم.",
    icon: Ticket,
  },
  {
    title: "تجربه شخصی",
    description:
      "علاقه‌مندی‌ها و بلیت‌های خود را در فضای شخصی‌ات مدیریت کن.",
    icon: Heart,
  },
  {
    title: "برنامه‌ریزی بهتر",
    description:
      "با تقویم رویدادها، برای تجربه‌های فرهنگی و هنری برنامه‌ریزی کن.",
    icon: CalendarDays,
  },
];

export default function AboutPage() {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="container-pulse pb-24 pt-10"
    >

      {/* About heading */}
      <header className="mb-10">

        <p
          lang="en"
          className="mb-3 font-brand text-xs tracking-widest text-secondary"
        >
          OUR STORY / PULSE
        </p>

        <h1 className="text-3xl font-black sm:text-5xl">
          درباره پالس
        </h1>

      </header>

      {/* Cinematic cover */}
      <div className="relative aspect-[16/10] overflow-hidden rounded-card border border-border sm:aspect-[21/9]">

        <Image
          src="/images/hero/concert.webp"
          alt="فضای اجرای زنده موسیقی"
          fill
          sizes="(max-width: 1440px) 100vw, 1440px"
          fetchPriority="high"
          className="object-cover"
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-linear-to-t from-background/50 to-transparent"
        />

      </div>

      {/* Brand story */}
      <section
        aria-labelledby="story-heading"
        className="grid gap-8 border-b border-border py-12 lg:grid-cols-2 lg:py-20"
      >
        <div>

          <p
            lang="en"
            className="mb-4 font-brand text-xs tracking-widest text-secondary"
          >
            MORE THAN A TICKET
          </p>

          <h2
            id="story-heading"
            className="text-3xl font-black leading-relaxed sm:text-4xl"
          >
            زندگی، مجموعه‌ای از
            <span className="block text-primary">
              تجربه‌هاست.
            </span>
          </h2>

        </div>

        <div className="space-y-5 leading-9 text-muted">

          <p>
            پالس با هدف ساده‌تر کردن کشف رویدادهای
            فرهنگی و هنری طراحی شده است؛ فضایی که
            در آن موسیقی، سینما، تئاتر و دیگر تجربه‌های
            فرهنگی در کنار یکدیگر قرار می‌گیرند.
          </p>

          <p>
            باور داریم ارزش یک رویداد فقط به بلیت آن
            محدود نمی‌شود. آنچه اهمیت دارد، تجربه‌ای
            است که با خود به همراه می‌آوریم.
          </p>

        </div>
      </section>

      {/* Brand values */}
      <section
        aria-labelledby="values-heading"
        className="py-12 sm:py-20"
      >

        <p
          lang="en"
          className="mb-3 font-brand text-xs tracking-widest text-secondary"
        >
          THE PULSE EXPERIENCE
        </p>

        <h2
          id="values-heading"
          className="mb-8 text-3xl font-black"
        >
          تجربه پالس
        </h2>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

          {values.map((value) => {
            const Icon = value.icon;

            return (
              <article
                key={value.title}
                className="group rounded-card border border-border bg-surface p-6 transition-colors hover:border-secondary"
              >

                <span className="mb-6 grid size-14 place-items-center rounded-2xl bg-secondary/10 text-secondary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">

                  <Icon
                    size={27}
                    aria-hidden="true"
                  />

                </span>

                <h3 className="text-lg font-bold">
                  {value.title}
                </h3>

                <p className="mt-4 text-sm leading-8 text-muted">
                  {value.description}
                </p>

              </article>
            );
          })}

        </div>
      </section>

      {/* Final CTA */}
      <section
        aria-labelledby="about-cta-heading"
        className="relative isolate overflow-hidden rounded-[2rem] border border-secondary/30 bg-surface px-6 py-12 text-center sm:py-20"
      >

        <div
          aria-hidden="true"
          className="pointer-events-none absolute start-1/4 top-0 -z-10 size-72 rounded-full bg-secondary/15 blur-[120px]"
        />

        <p
          lang="en"
          className="mb-5 font-brand text-sm tracking-widest text-secondary"
        >
          FEEL THE MOMENT.
        </p>

        <h2
          id="about-cta-heading"
          className="text-2xl font-black sm:text-4xl"
        >
          تجربه بعدی تو از اینجا شروع می‌شود.
        </h2>

        <Link
          href="/events"
          className="mt-8 inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-primary px-8 font-bold text-primary-foreground transition-colors hover:bg-primary-hover"
        >
          کشف رویدادها

          <ArrowUpLeft
            size={20}
            aria-hidden="true"
          />
        </Link>

      </section>

    </main>
  );
}
