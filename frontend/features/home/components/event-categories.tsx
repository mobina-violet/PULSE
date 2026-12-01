
import Link from "next/link";

import {
  Music2,
  Clapperboard,
  Drama,
  Sparkles,
  ImageIcon,
  ArrowUpLeft,
} from "lucide-react";

import { eventCategories } from "@/config/event-filters";

const categoryIcons = {
  concert: Music2,
  cinema: Clapperboard,
  theater: Drama,
  festival: Sparkles,
  exhibition: ImageIcon,
};

export function EventCategories() {
  return (
    <section
      id="categories"
      aria-labelledby="categories-heading"
      className="container-pulse scroll-mt-32 py-12 sm:py-20"
    >
      {/* Section heading */}
      <div className="mb-8">
        <p
          lang="en"
          className="mb-3 font-brand text-xs tracking-widest text-secondary"
        >
          EXPLORE YOUR WORLD — 02
        </p>

        <h2
          id="categories-heading"
          className="text-3xl font-black sm:text-4xl"
        >
          امروز چه حال‌وهوایی داری؟
        </h2>

        <p className="mt-4 text-sm leading-8 text-muted">
          از هیجان موسیقی تا دنیای سینما،
          تجربه موردعلاقه‌ات را انتخاب کن.
        </p>
      </div>

      {/* Category cards */}
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 lg:gap-4">
        {eventCategories.map((category) => {
          if (!category.value) return null;

          const Icon = categoryIcons[category.value];

          return (
            <li key={category.value}>
              <Link
                href={`/events?category=${category.value}`}
                className="group relative isolate flex min-h-36 flex-col justify-between overflow-hidden rounded-card border border-border bg-surface p-5 transition-colors duration-300 hover:border-primary hover:bg-primary hover:text-primary-foreground focus-visible:bg-primary focus-visible:text-primary-foreground motion-reduce:transition-none sm:min-h-44"
              >
                {/* Decorative effect */}
                <div
                  aria-hidden="true"
                  className="absolute -end-10 -top-10 -z-10 size-32 rounded-full bg-secondary/10 blur-2xl group-hover:bg-white/20"
                />

                <div className="flex items-start justify-between">
                  <Icon
                    size={32}
                    aria-hidden="true"
                    className="text-secondary transition-colors group-hover:text-primary-foreground group-focus-visible:text-primary-foreground"
                  />

                  <ArrowUpLeft
                    size={17}
                    aria-hidden="true"
                    className="opacity-50 transition-all duration-300 motion-safe:group-hover:-translate-x-1 motion-safe:group-hover:-translate-y-1 group-hover:opacity-100 motion-reduce:transition-none"
                  />
                </div>

                <div>
                  <span className="block text-lg font-bold">
                    {category.label}
                  </span>

                  <span
                    lang="en"
                    className="mt-1 block font-brand text-[10px] uppercase opacity-70"
                  >
                    {category.value}
                  </span>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
