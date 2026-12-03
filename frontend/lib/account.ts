
import "server-only";

import { apiRequest } from "@/lib/api";
import type { AuthUser } from "@/lib/auth";


export type FavoriteEvent = {
  id: number;
  slug: string;
  title: string;
};


export type FavoriteState = {
  slug: string;
  isFavorite: boolean;
};


// Get Favorites
export function getFavorites(token: string) {

  return apiRequest<FavoriteEvent[]>(
    "/api/v1/account/favorites",
    { token },
  );
}


// Update Favorite
export function setFavorite(
  slug: string,
  isFavorite: boolean,
  token: string,
) {

  return apiRequest<FavoriteState>(
    `/api/v1/account/favorites/${encodeURIComponent(slug)}`,
    {
      method: "POST",
      body: { isFavorite },
      token,
    },
  );
}


// Update Profile
export function updateProfile(
  name: string,
  token: string,
) {

  return apiRequest<AuthUser>(
    "/api/v1/account/profile",
    {
      method: "POST",
      body: { name },
      token,
    },
  );
}
