
"use client";

import { Heart } from "lucide-react";

import {
  useAccountStore,
  useAccountReady,
} from "../store/account-store";

import { cn } from "@/lib/utils";

type FavoriteButtonProps = {
  slug: string;
};

export function FavoriteButton({
  slug,
}: FavoriteButtonProps) {

  const ready = useAccountReady();

  const isFavorite = useAccountStore(
    (state) => state.favorites.includes(slug),
  );

  const toggleFavorite = useAccountStore(
    (state) => state.toggleFavorite,
  );

  return (
    <button
      type="button"
      disabled={!ready}
      aria-pressed={ready && isFavorite}
      onClick={() => toggleFavorite(slug)}
      className={cn(
        "inline-flex min-h-12 items-center justify-center gap-2",
        "rounded-full border px-5 text-sm",
        "transition-colors duration-300",
        ready && isFavorite
          ? "border-error/40 bg-error/10 text-error"
          : "border-border bg-surface text-muted hover:border-secondary",
      )}
    >
      <Heart
        size={20}
        aria-hidden="true"
        fill={
          ready && isFavorite
            ? "currentColor"
            : "none"
        }
      />

      {ready && isFavorite
        ? "افزوده‌شده به علاقه‌مندی‌ها"
        : "افزودن به علاقه‌مندی‌ها"}
    </button>
  );
}
