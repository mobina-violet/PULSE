import { HeroSection } from "@/features/home/components/hero-section";
import { EventSearch } from "@/features/home/components/event-search";
import { EventCategories } from "@/features/home/components/event-categories";
import { FeaturedEvents } from "@/features/home/components/featured-events";
import Link from "next/link";
export default function Home() {
  return (
    <main id="main-content" tabIndex={-1}>
      <HeroSection />

      <EventSearch />

      <EventCategories />

      <FeaturedEvents />

      <section
        id="about"
        aria-labelledby="about-heading"
        className="container-pulse scroll-mt-32 py-20">
        <p lang="en" className="mb-3 font-brand text-xs text-secondary">
          MORE THAN A TICKET
        </p>

        <h2 id="about-heading" className="text-3xl font-black">
          چرا پالس؟
        </h2>

        <p className="mt-4 max-w-xl leading-8 text-muted">
          پالس با هدف ساده‌تر کردن کشف و رزرو رویدادهای فرهنگی و هنری طراحی شده
          است. تجربه‌های تازه، تنها چند قدم با تو فاصله دارند.
        </p>
      </section>
      <Link
        href="/about"
        className="mt-6 inline-flex min-h-12 items-center justify-center rounded-full border border-secondary/30 px-6 text-sm font-medium text-secondary transition-colors hover:border-primary hover:text-primary">
        بیشتر درباره پالس
      </Link>
    </main>
  );
}
