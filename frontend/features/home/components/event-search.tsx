
import Form from "next/form";
import {
  Search,
  MapPin,
  CalendarDays,
  LayoutGrid,
  Sparkles,
} from "lucide-react";

import {
  eventCategories,
  cities,
} from "@/config/event-filters";

const fieldClassName = `
  w-full min-w-0 bg-transparent
  text-sm text-foreground
  placeholder:text-muted
  outline-none
`;

export function EventSearch() {
  return (
    <section
      id="event-search"
      aria-labelledby="search-heading"
      className="container-pulse relative scroll-mt-32 py-12"
    >
      <div className="mb-6 flex items-center gap-2 text-secondary">
        <Sparkles size={17} aria-hidden="true" />

        <span className="font-brand text-xs tracking-widest">
          FIND YOUR EXPERIENCE
        </span>
      </div>

      <h2
        id="search-heading"
        className="mb-3 text-2xl font-bold sm:text-3xl"
      >
        دنبال چه تجربه‌ای هستی؟
      </h2>

      <p className="mb-8 text-sm text-muted">
        رویداد موردعلاقه‌ات را براساس شهر،
        زمان و دسته‌بندی پیدا کن.
      </p>

      <Form
        action="/events"
        role="search"
        aria-label="جست‌وجوی رویدادها"
        className="
          glass grid grid-cols-1 items-stretch
          gap-3 rounded-[2rem] p-3
          sm:grid-cols-2
          xl:grid-cols-[1.4fr_1fr_1fr_1fr_auto]
        "
      >
        {/* Search query */}
        <label
          className="
            flex min-w-0 items-center gap-3
            rounded-2xl bg-background/40 p-4
            focus-within:ring-1
            focus-within:ring-secondary
          "
        >
          <Search
            size={21}
            className="shrink-0 text-secondary"
            aria-hidden="true"
          />

          <span className="min-w-0 flex-1">
            <span className="mb-1 block text-xs font-medium">
              نام رویداد
            </span>

            <input
              type="search"
              name="q"
              placeholder="مثلاً نبض شب"
              className={fieldClassName}
            />
          </span>
        </label>

        {/* Category */}
        <label
          className="
            flex min-w-0 items-center gap-3
            rounded-2xl bg-background/40 p-4
            focus-within:ring-1
            focus-within:ring-secondary
          "
        >
          <LayoutGrid
            size={21}
            className="shrink-0 text-secondary"
            aria-hidden="true"
          />

          <span className="min-w-0 flex-1">
            <span className="mb-1 block text-xs font-medium">
              نوع رویداد
            </span>

            <select
              name="category"
              className={fieldClassName}
            >
              {eventCategories.map((category) => (
                <option
                  key={category.value}
                  value={category.value}
                  className="bg-surface"
                >
                  {category.label}
                </option>
              ))}
            </select>
          </span>
        </label>

        {/* City */}
        <label
          className="
            flex min-w-0 items-center gap-3
            rounded-2xl bg-background/40 p-4
            focus-within:ring-1
            focus-within:ring-secondary
          "
        >
          <MapPin
            size={21}
            className="shrink-0 text-secondary"
            aria-hidden="true"
          />

          <span className="min-w-0 flex-1">
            <span className="mb-1 block text-xs font-medium">
              انتخاب شهر
            </span>

            <select
              name="city"
              className={fieldClassName}
            >
              {cities.map((city) => (
                <option
                  key={city.value}
                  value={city.value}
                  className="bg-surface"
                >
                  {city.label}
                </option>
              ))}
            </select>
          </span>
        </label>

        {/* Date */}
        <label
          className="
            flex min-w-0 items-center gap-3
            rounded-2xl bg-background/40 p-4
            focus-within:ring-1
            focus-within:ring-secondary
          "
        >
          <CalendarDays
            size={21}
            className="shrink-0 text-secondary"
            aria-hidden="true"
          />

          <span className="min-w-0 flex-1">
            <span className="mb-1 block text-xs font-medium">
              تاریخ (میلادی)
            </span>

            <input
              type="date"
              name="date"
              dir="ltr"
              className={fieldClassName}
            />
          </span>
        </label>

        {/* Submit */}
        <button
          type="submit"
          className="
            flex min-h-14 items-center
            justify-center gap-2 rounded-2xl
            bg-primary px-6 font-bold
            text-primary-foreground
            transition-colors hover:bg-primary-hover
            sm:col-span-2 xl:col-span-1
          "
        >
          <Search size={22} aria-hidden="true" />

          <span className="xl:sr-only">
            جست‌وجو
          </span>
        </button>
      </Form>
    </section>
  );
}
