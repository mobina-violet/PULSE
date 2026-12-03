
"use client";

import { useState } from "react";
import { Heart, LoaderCircle } from "lucide-react";
import { useRouter } from "next/navigation";

import { setFavoriteAction } from "../actions/account-actions";
import { cn } from "@/lib/utils";


type FavoriteToggleProps = {
  slug: string;
  isFavorite: boolean;
};


export function FavoriteToggle({
  slug,
  isFavorite,
}: FavoriteToggleProps) {

  const router = useRouter();

  const [pending, setPending] =
    useState(false);

  const [error, setError] =
    useState("");


  async function handleToggle() {

    setPending(true);
    setError("");

    try {

      const result = await setFavoriteAction(
        slug,
        !isFavorite,
      );

      if (!result.ok) {
        setError(result.error);
        return;
      }

      router.refresh();

    } catch {

      setError(
        "ارتباط با سرور برقرار نشد.",
      );

    } finally {

      setPending(false);

    }
  }


  return (
    <div>

      <button
        type="button"
        disabled={pending}
        aria-pressed={isFavorite}
        aria-busy={pending}
        onClick={handleToggle}
        className={cn(
          "inline-flex min-h-12 items-center justify-center gap-2",
          "rounded-full border px-5 text-sm",
          "transition-colors duration-300 disabled:opacity-50",

          isFavorite
            ? "border-error/40 bg-error/10 text-error"
            : "border-border bg-surface text-muted hover:border-secondary",
        )}
      >

        {pending ? (

          <LoaderCircle
            size={20}
            className="motion-safe:animate-spin"
            aria-hidden="true"
          />

        ) : (

          <Heart
            size={20}
            aria-hidden="true"
            fill={
              isFavorite
                ? "currentColor"
                : "none"
            }
          />

        )}

        {pending
          ? "در حال ذخیره..."
          : isFavorite
            ? "افزوده‌شده به علاقه‌مندی‌ها"
            : "افزودن به علاقه‌مندی‌ها"}

      </button>

      {error && (
        <p
          role="alert"
          className="mt-3 text-xs text-error"
        >
          {error}
        </p>
      )}

    </div>
  );
}
