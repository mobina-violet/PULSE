
import Link from "next/link";
import { Heart } from "lucide-react";

import { getAccessToken } from "@/lib/auth";
import { getFavorites } from "@/lib/account";
import { ApiError } from "@/lib/api";

import { FavoriteToggle } from "./favorite-toggle";


type FavoriteButtonProps = {
  slug: string;
};


function LoginLink() {

  return (
    <Link
      href="/login"
      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-border bg-surface px-5 text-sm text-muted hover:border-secondary"
    >
      <Heart size={20} aria-hidden="true" />
      ورود برای افزودن به علاقه‌مندی‌ها
    </Link>
  );
}


export async function FavoriteButton({
  slug,
}: FavoriteButtonProps) {

  const token = await getAccessToken();

  if (!token) {
    return <LoginLink />;
  }

  let favorites;

  try {

    favorites = await getFavorites(token);

  } catch (error) {

    if (
      error instanceof ApiError &&
      error.status === 401
    ) {
      return <LoginLink />;
    }

    throw error;

  }

  const isFavorite = favorites.some(
    (event) => event.slug === slug,
  );

  return (
    <FavoriteToggle
      slug={slug}
      isFavorite={isFavorite}
    />
  );
}
