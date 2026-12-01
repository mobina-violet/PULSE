
import Link from "next/link";
import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
};

const bars = [10, 18, 30, 20, 12];

export function Logo({ className }: LogoProps) {
  return (
    <Link
      href="/"
      dir="ltr"
      aria-label="پالس، صفحه اصلی"
      className={cn(
        "group inline-flex shrink-0 items-center gap-2",
        "text-foreground",
        className,
      )}
    >
      <svg
        viewBox="0 0 34 36"
        className="h-7 w-7 sm:h-8 sm:w-8"
        fill="none"
        aria-hidden="true"
      >
        {bars.map((height, index) => (
          <rect
            key={index}
            x={2 + index * 6}
            y={(36 - height) / 2}
            width={4}
            height={height}
            rx={2}
            className={cn(
              "origin-center transition-transform duration-300",
              "group-hover:scale-y-110",
              "motion-reduce:transition-none",
              "motion-reduce:transform-none",
              index === 2
                ? "fill-primary"
                : "fill-secondary",
            )}
          />
        ))}
      </svg>

      <span
        className="
          font-[Arial,sans-serif]
          text-xl font-extrabold italic
          leading-none tracking-tight
          sm:text-2xl
        "
      >
        PULSE
      </span>
    </Link>
  );
}
