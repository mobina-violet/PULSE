
import Link from "next/link";
import { ArrowUpLeft } from "lucide-react";

export default function Home() {
  return (
    <main id="main-content" tabIndex={-1}>

      {/* Hero Section */}
      <section
        aria-labelledby="hero-heading"
        className="
          container-pulse
          flex min-h-[75svh] flex-col
          justify-center py-16
        "
      >
        <p className="mb-6 font-brand text-sm text-secondary">
          FEEL THE MOMENT — 01
        </p>

        <h1
          id="hero-heading"
          className="
            max-w-3xl text-4xl font-black
            leading-tight sm:text-6xl lg:text-7xl
          "
        >
          زندگی را فقط تماشا نکن؛

          <span className="mt-3 block text-primary">
            تجربه‌اش کن.
          </span>
        </h1>

        <p className="mt-6 max-w-xl leading-8 text-muted">
          کنسرت‌ها، سینما، تئاتر و رویدادهای
          فرهنگی و هنری موردعلاقه‌ات را در
          پالس کشف کن.
        </p>

        <Link
          href="#events"
          className="
            mt-8 inline-flex min-h-14 w-fit
            items-center gap-3 rounded-full
            bg-primary px-8 font-semibold
            text-primary-foreground
            transition-colors hover:bg-primary-hover
          "
        >
          کشف رویدادها
          <ArrowUpLeft size={20} aria-hidden="true" />
        </Link>
      </section>

      {/* Smart Search */}
      <section
        id="event-search"
        aria-labelledby="search-heading"
        className="container-pulse scroll-mt-32 py-12"
      >
        <div className="glass rounded-card p-8">
          <h2
            id="search-heading"
            className="text-2xl font-bold"
          >
            دنبال چه تجربه‌ای هستی؟
          </h2>

          <p className="mt-3 text-muted">
            جست‌وجو براساس شهر، تاریخ و نوع رویداد
            در این بخش قرار خواهد گرفت.
          </p>
        </div>
      </section>

      {/* Categories */}
      <section
        id="categories"
        aria-labelledby="categories-heading"
        className="container-pulse scroll-mt-32 py-16"
      >
        <h2
          id="categories-heading"
          className="mb-8 text-3xl font-bold"
        >
          دسته‌بندی رویدادها
        </h2>

        <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {["کنسرت", "سینما", "تئاتر", "جشنواره"].map(
            (category) => (
              <li
                key={category}
                className="
                  rounded-card border border-border
                  bg-surface p-8 text-center
                "
              >
                {category}
              </li>
            ),
          )}
        </ul>
      </section>

      {/* Featured Events */}
      <section
        id="events"
        aria-labelledby="events-heading"
        className="container-pulse scroll-mt-32 py-16"
      >
        <h2
          id="events-heading"
          className="text-3xl font-bold"
        >
          رویدادهای منتخب هفته
        </h2>

        <p className="mt-4 text-muted">
          محل نمایش رویدادهای منتخب در نسخه آینده.
        </p>
      </section>

      {/* About */}
      <section
        id="about"
        aria-labelledby="about-heading"
        className="container-pulse scroll-mt-32 py-20"
      >
        <h2
          id="about-heading"
          className="text-3xl font-bold"
        >
          چرا پالس؟
        </h2>

        <p className="mt-4 max-w-xl leading-8 text-muted">
          پالس با هدف ساده‌تر کردن کشف و رزرو
          رویدادهای فرهنگی و هنری طراحی شده است.
        </p>
      </section>

    </main>
  );
}
