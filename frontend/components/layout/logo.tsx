
import Link from "next/link";
import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
};

export function Logo({ className }: LogoProps) {
  return (
    <Link
      href="/"
      aria-label="پالس، صفحه اصلی"
      dir="ltr"
      className={cn(
        "inline-flex shrink-0 items-center",
        "font-brand text-3xl font-bold",
        "leading-none tracking-tighter",
        "transition-opacity hover:opacity-80",
        className,
      )}
    >
      PULSE
      <span className="text-primary">.</span>
    </Link>
  );
}
