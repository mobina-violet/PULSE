
import Link from "next/link";
import { ArrowUpLeft } from "lucide-react";

import { Logo } from "./logo";

const footerGroups = [
  {
    title: "کشف رویدادها",
    links: [
      {
        label: "کنسرت",
        href: "/events?category=concert",
      },
      {
        label: "سینما",
        href: "/events?category=cinema",
      },
      {
        label: "تئاتر",
        href: "/events?category=theater",
      },
      {
        label: "جشنواره‌ها",
        href: "/events?category=festival",
      },
      {
        label: "نمایشگاه‌ها",
        href: "/events?category=exhibition",
      },
    ],
  },
  {
    title: "پالس",
    links: [
      {
        label: "صفحه اصلی",
        href: "/",
      },
      {
        label: "تمام رویدادها",
        href: "/events",
      },
      {
        label: "تقویم رویدادها",
        href: "/calendar",
      },
      {
        label: "درباره ما",
        href: "/about",
      },
    ],
  },
  {
    title: "حساب کاربری",
    links: [
      {
        label: "ورود به حساب",
        href: "/login",
      },
      {
        label: "داشبورد من",
        href: "/account",
      },
    ],
  },
];

export function Footer() {
  return (
    <footer className="overflow-hidden border-t border-border bg-surface/30">

      <div className="container-pulse pt-14">

        {/* Footer content */}
        <div className="grid gap-10 sm:grid-cols-2 xl:grid-cols-[1.4fr_1fr_1fr_1fr]">

          {/* Brand information */}
          <div>

            <Logo />

            <p className="mt-6 max-w-xs text-sm leading-8 text-muted">
              پالس، فضایی برای کشف رویدادها،
              برنامه‌ریزی تجربه‌ها و ساختن لحظه‌هایی
              که ارزش به خاطر سپردن دارند.
            </p>

            <Link
              href="/events"
              className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-primary-hover"
            >
              تجربه بعدی را کشف کن

              <ArrowUpLeft
                size={17}
                aria-hidden="true"
              />
            </Link>

          </div>

          {/* Footer navigation */}
          {footerGroups.map((group) => (
            <nav
              key={group.title}
              aria-label={group.title}
            >

              <h2 className="mb-5 text-sm font-bold">
                {group.title}
              </h2>

              <ul className="space-y-4">

                {group.links.map((link) => (
                  <li key={link.href}>

                    <Link
                      href={link.href}
                      className="text-sm text-muted transition-colors hover:text-primary"
                    >
                      {link.label}
                    </Link>

                  </li>
                ))}

              </ul>

            </nav>
          ))}

        </div>

        {/* Editorial brand typography */}
        <div
          aria-hidden="true"
          dir="ltr"
          className="pointer-events-none mt-12 select-none overflow-hidden text-center font-brand text-[clamp(3.5rem,15vw,13rem)] font-black leading-none tracking-tighter text-transparent sm:mt-16"
          style={{
            WebkitTextStroke:
              "1px var(--border)",
          }}
        >
          PULSE
        </div>

        {/* Footer bottom */}
        <div className="flex flex-col gap-4 border-t border-border py-6 sm:flex-row sm:items-center sm:justify-between">

          <p
            dir="ltr"
            className="font-brand text-xs text-muted"
          >
            © {new Date().getFullYear()} PULSE
          </p>

          <p className="text-xs text-muted">
            رویدادها نمونه هستند و پرداخت‌ها شبیه‌سازی می‌شوند.
          </p>

          <p
            lang="en"
            className="font-brand text-xs tracking-widest text-secondary"
          >
            FEEL THE MOMENT.
          </p>

        </div>

      </div>

    </footer>
  );
}
