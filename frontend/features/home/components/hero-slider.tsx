

"use client";

import { useState } from "react";
import Image from "next/image";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";

import {
  ArrowLeft,
  ArrowRight,
} from "lucide-react";

import type { HeroSlide } from "../data/hero-data";
import { cn } from "@/lib/utils";

type HeroSliderProps = {
  slides: readonly HeroSlide[];
};

export function HeroSlider({ slides }: HeroSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  const reduceMotion = useReducedMotion();

  const slide = slides[activeIndex];

  if (!slide) return null;

  function nextSlide() {
    setActiveIndex(
      (previous) => (previous + 1) % slides.length,
    );
  }

  function previousSlide() {
    setActiveIndex(
      (previous) =>
        (previous - 1 + slides.length) % slides.length,
    );
  }

  return (
    <div
      role="group"
      aria-label="تجربه‌های منتخب پالس"
      className="relative min-w-0"
    >
      {/* Background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 rounded-[3rem] bg-secondary/15 blur-[65px]"
      />

      {/* Main slider */}
      <div className="relative isolate aspect-[4/3] overflow-hidden rounded-[2rem] border border-secondary/20 bg-surface sm:aspect-[16/10] lg:aspect-[5/4]">

        <AnimatePresence initial={false}>
          <motion.div
            key={slide.id}
            aria-hidden="true"
            initial={{
              opacity: reduceMotion ? 1 : 0,
              scale: reduceMotion ? 1 : 1.05,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
            exit={{ opacity: 0 }}
            transition={{
              duration: reduceMotion ? 0 : 0.6,
            }}
            className="absolute inset-0"
          >
            <Image
              src={slide.image}
              alt=""
              fill
              sizes="(max-width: 1023px) 100vw, (max-width: 1440px) 50vw, 680px"
              fetchPriority={
                activeIndex === 0 ? "high" : "auto"
              }
              loading="eager"
              className="object-cover"
            />
          </motion.div>
        </AnimatePresence>

        {/* Gradient overlay */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-linear-to-t from-background via-background/35 to-transparent"
        />

        {/* Top labels */}
        <div className="absolute inset-x-5 top-5 flex items-center justify-between">
          <span className="rounded-full border border-white/15 bg-background/40 px-4 py-1.5 text-xs backdrop-blur-md">
            {slide.category}
          </span>

          <span
            dir="ltr"
            className="font-brand text-[10px] tracking-widest text-white/80"
          >
            PULSE / {String(activeIndex + 1).padStart(2, "0")}
          </span>
        </div>

        {/* Slide content */}
        <div
          aria-live="polite"
          className="absolute inset-x-5 bottom-6 sm:inset-x-8 sm:bottom-8"
        >
          <p
            dir="ltr"
            lang="en"
            className="mb-2 text-right font-brand text-xs tracking-widest text-primary"
          >
            {slide.label}
          </p>

          <p className="text-3xl font-black sm:text-5xl">
            {slide.title}
          </p>

          <p className="mt-2 text-sm text-foreground/80">
            {slide.description}
          </p>
        </div>
      </div>

      {/* Slider controls */}
      <div className="relative mt-5 flex flex-wrap items-center justify-between gap-3">

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={previousSlide}
            aria-label="اسلاید قبلی"
            disabled={slides.length < 2}
            className="grid size-11 place-items-center rounded-full border border-border bg-surface transition-colors hover:border-secondary disabled:opacity-50"
          >
            <ArrowRight size={19} aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={nextSlide}
            aria-label="اسلاید بعدی"
            disabled={slides.length < 2}
            className="grid size-11 place-items-center rounded-full bg-primary text-primary-foreground transition-colors hover:bg-primary-hover disabled:opacity-50"
          >
            <ArrowLeft size={19} aria-hidden="true" />
          </button>
        </div>

        {/* Indicators */}
        <div className="flex flex-wrap items-center">
          {slides.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`نمایش اسلاید ${index + 1}`}
              aria-pressed={activeIndex === index}
              className="flex h-11 min-w-7 items-center justify-center px-1"
            >
              <span
                aria-hidden="true"
                className={cn(
                  "h-1.5 rounded-full",
                  "transition-all duration-300",
                  "motion-reduce:transition-none",
                  activeIndex === index
                    ? "w-8 bg-primary"
                    : "w-3 bg-muted/40",
                )}
              />
            </button>
          ))}
        </div>

        <span
          dir="ltr"
          className="font-brand text-sm text-muted"
        >
          {String(activeIndex + 1).padStart(2, "0")}
          {" / "}
          {String(slides.length).padStart(2, "0")}
        </span>
      </div>
    </div>
  );
}
