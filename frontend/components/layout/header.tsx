
"use client";

import { useRef, useState } from "react";
import Link from "next/link";

import {
  motion,
  useScroll,
  useMotionValueEvent,
  useReducedMotion,
} from "motion/react";

import {
  Menu,
  X,
  Search,
  ArrowUpLeft,
  UserRound,
} from "lucide-react";

import { Logo } from "./logo";
import { navigationItems } from "@/config/navigation";
import { cn } from "@/lib/utils";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const reduceMotion = useReducedMotion();
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 48);
  });

  function closeMenu() {
    setIsMenuOpen(false);
  }

  return (
    <header
      className="sticky top-0 z-50 px-3 py-3 sm:px-6"
      onKeyDown={(event) => {
        if (event.key === "Escape" && isMenuOpen) {
          closeMenu();
          menuButtonRef.current?.focus();
        }
      }}
    >
      <div
        className={cn(
          "relative mx-auto w-full",
          "transition-[max-width] duration-500",
          "motion-reduce:transition-none",
          isScrolled
            ? "max-w-[1240px]"
            : "max-w-[1440px]",
        )}
      >
        {/* Main navigation */}
        <div
          className={cn(
            "relative flex min-h-16 items-center",
            "justify-between gap-3",
            "rounded-full border px-4 sm:px-6",
            "backdrop-blur-xl",
            "transition-colors duration-300",
            isScrolled
              ? "border-secondary/25 bg-background/95"
              : "border-border bg-surface/75",
          )}
        >
          <Logo />

          {/* Desktop navigation */}
          <nav
            aria-label="منوی اصلی"
            className="hidden xl:block"
          >
            <ul className="flex items-center gap-4 2xl:gap-6">
              {navigationItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={cn(
                      "group relative block py-2",
                      "whitespace-nowrap",
                      "text-sm font-medium text-muted",
                      "transition-colors",
                      "hover:text-foreground",
                    )}
                  >
                    {item.label}

                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute inset-x-0 bottom-0",
                        "h-px origin-right",
                        "scale-x-0 bg-primary",
                        "transition-transform duration-300",
                        "group-hover:scale-x-100",
                        "group-focus-visible:scale-x-100",
                        "motion-reduce:transition-none",
                      )}
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Header actions */}
          <div className="flex shrink-0 items-center gap-2">

            {/* Search */}
            <Link
              href="/#event-search"
              onClick={closeMenu}
              aria-label="جست‌وجوی رویدادها"
              title="جست‌وجوی رویدادها"
              className={cn(
                "grid size-11 shrink-0 place-items-center",
                "rounded-full border border-border",
                "bg-background/50 text-muted",
                "transition-colors",
                "hover:border-secondary/50",
                "hover:text-foreground",
              )}
            >
              <Search size={18} aria-hidden="true" />
            </Link>

            {/* Account */}
            <Link
              href="/account"
              onClick={closeMenu}
              aria-label="حساب کاربری"
              title="حساب کاربری"
              className={cn(
                "grid size-11 shrink-0 place-items-center",
                "rounded-full border border-border",
                "bg-background/50 text-muted",
                "transition-colors",
                "hover:border-primary",
                "hover:text-primary",
              )}
            >
              <UserRound
                size={20}
                aria-hidden="true"
              />
            </Link>

            {/* Desktop CTA */}
            <Link
              href="/#events"
              className={cn(
                "hidden min-h-11 items-center gap-2",
                "whitespace-nowrap rounded-full",
                "bg-primary px-4",
                "text-sm font-semibold text-primary-foreground",
                "transition-colors",
                "hover:bg-primary-hover",
                "xl:inline-flex",
              )}
            >
              کشف رویدادها

              <ArrowUpLeft
                size={17}
                aria-hidden="true"
              />
            </Link>

            {/* Mobile menu toggle */}
            <button
              ref={menuButtonRef}
              type="button"
              aria-expanded={isMenuOpen}
              aria-controls="mobile-navigation"
              aria-label={
                isMenuOpen
                  ? "بستن منو"
                  : "باز کردن منو"
              }
              onClick={() =>
                setIsMenuOpen(
                  (previous) => !previous,
                )
              }
              className={cn(
                "grid size-11 shrink-0 place-items-center",
                "rounded-full border border-border",
                "transition-colors",
                "hover:bg-surface-hover",
                "xl:hidden",
              )}
            >
              {isMenuOpen ? (
                <X size={21} aria-hidden="true" />
              ) : (
                <Menu size={21} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile navigation */}
        <div
          id="mobile-navigation"
          className="xl:hidden"
          hidden={!isMenuOpen}
        >
          {isMenuOpen && (
            <motion.nav
              aria-label="منوی موبایل"
              initial={
                reduceMotion
                  ? false
                  : { opacity: 0, y: -8 }
              }
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reduceMotion ? 0 : 0.25,
              }}
              className={cn(
                "absolute inset-x-0 top-full mt-2",
                "max-h-[calc(100dvh-100px)]",
                "overflow-y-auto",
                "rounded-3xl border border-border",
                "bg-background/95 p-4",
                "shadow-2xl backdrop-blur-xl",
              )}
            >
              {/* Mobile navigation items */}
              <ul className="space-y-1">
                {navigationItems.map((item, index) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={closeMenu}
                      className={cn(
                        "flex min-h-14 items-center",
                        "justify-between rounded-xl px-4",
                        "transition-colors",
                        "hover:bg-surface",
                      )}
                    >
                      <span className="flex items-center gap-4">
                        <span
                          aria-hidden="true"
                          className="font-brand text-xs text-secondary"
                        >
                          {String(index + 1).padStart(
                            2,
                            "0",
                          )}
                        </span>

                        <span className="font-medium">
                          {item.label}
                        </span>
                      </span>

                      <ArrowUpLeft
                        size={17}
                        aria-hidden="true"
                        className="text-muted"
                      />
                    </Link>
                  </li>
                ))}
              </ul>

              {/* Mobile account */}
              <div className="mt-4 border-t border-border pt-4">
                <Link
                  href="/account"
                  onClick={closeMenu}
                  className={cn(
                    "group flex min-h-16 items-center",
                    "justify-between gap-3 rounded-2xl",
                    "border border-secondary/20",
                    "bg-secondary/5 px-4",
                    "transition-colors",
                    "hover:border-secondary/40",
                    "hover:bg-secondary/10",
                  )}
                >
                  <span className="flex items-center gap-3">
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-secondary/15 text-secondary">
                      <UserRound
                        size={21}
                        aria-hidden="true"
                      />
                    </span>

                    <span>
                      <span className="block text-sm font-bold">
                        حساب کاربری
                      </span>

                      <span className="mt-1 block text-xs text-muted">
                        بلیت‌ها و علاقه‌مندی‌های من
                      </span>
                    </span>
                  </span>

                  <ArrowUpLeft
                    size={18}
                    aria-hidden="true"
                    className="shrink-0 text-secondary transition-colors group-hover:text-primary"
                  />
                </Link>
              </div>

              {/* Mobile CTA */}
              <Link
                href="/#events"
                onClick={closeMenu}
                className={cn(
                  "mt-4 flex min-h-12 items-center",
                  "justify-center gap-2 rounded-full",
                  "bg-primary font-semibold",
                  "text-primary-foreground",
                  "transition-colors",
                  "hover:bg-primary-hover",
                )}
              >
                کشف رویدادها

                <ArrowUpLeft
                  size={18}
                  aria-hidden="true"
                />
              </Link>
            </motion.nav>
          )}
        </div>
      </div>
    </header>
  );
}
