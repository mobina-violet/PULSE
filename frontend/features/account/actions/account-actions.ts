
"use server";

import { revalidatePath } from "next/cache";

import { getAccessToken } from "@/lib/auth";
import { ApiError } from "@/lib/api";

import {
  setFavorite,
  updateProfile,
} from "@/lib/account";


// Favorite Server Action
export async function setFavoriteAction(
  slug: string,
  isFavorite: boolean,
) {

  const token = await getAccessToken();

  if (!token) {
    return {
      ok: false as const,
      error: "ابتدا وارد حساب کاربری شو.",
    };
  }

  if (
    typeof slug !== "string" ||
    !slug.trim() ||
    slug.length > 150 ||
    typeof isFavorite !== "boolean"
  ) {
    return {
      ok: false as const,
      error: "درخواست نامعتبر است.",
    };
  }

  try {

    const result = await setFavorite(
      slug,
      isFavorite,
      token,
    );

    revalidatePath("/account");

    revalidatePath(
      `/events/${encodeURIComponent(slug)}`,
    );

    return {
      ok: true as const,
      isFavorite: result.isFavorite,
    };

  } catch (error) {

    return {
      ok: false as const,

      error:
        error instanceof ApiError &&
        error.status === 401
          ? "نشست شما منقضی شده است. دوباره وارد شوید."
          : "تغییر علاقه‌مندی انجام نشد.",
    };

  }
}


// Profile Server Action
export async function updateProfileAction(
  name: string,
) {

  const token = await getAccessToken();

  if (!token) {
    return {
      ok: false as const,
      error: "ابتدا وارد حساب کاربری شو.",
    };
  }

  if (
    typeof name !== "string" ||
    !name.trim() ||
    name.trim().length > 40
  ) {
    return {
      ok: false as const,
      error: "نام باید بین ۱ تا ۴۰ کاراکتر باشد.",
    };
  }

  try {

    const user = await updateProfile(
      name.trim(),
      token,
    );

    revalidatePath("/account");

    return {
      ok: true as const,
      user,
    };

  } catch (error) {

    return {
      ok: false as const,

      error:
        error instanceof ApiError &&
        error.status === 401
          ? "نشست شما منقضی شده است. دوباره وارد شوید."
          : "ذخیره اطلاعات پروفایل انجام نشد.",
    };

  }
}
