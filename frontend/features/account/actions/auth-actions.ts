
"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import {
  requestOtp,
  verifyOtp,
  SESSION_COOKIE,
} from "@/lib/auth";

import { ApiError } from "@/lib/api";


export async function requestLoginCode(phone: string) {
  try {
    const result = await requestOtp(phone);

    return {
      ok: true as const,
      challengeId: result.challengeId,
    };

  } catch (error) {
    return {
      ok: false as const,
      error:
        error instanceof ApiError && error.status === 429
          ? "برای دریافت کد جدید کمی صبر کن."
          : "دریافت کد امکان‌پذیر نیست.",
    };
  }
}


export async function verifyLoginCode(
  phone: string,
  challengeId: string,
  otp: string,
) {
  try {
    const result = await verifyOtp(
      phone,
      challengeId,
      otp,
    );

    const cookieStore = await cookies();

    cookieStore.set(
      SESSION_COOKIE,
      result.accessToken,
      {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: result.expiresIn,
      },
    );

    return { ok: true as const };

  } catch (error) {
    return {
      ok: false as const,
      error:
        error instanceof ApiError &&
        [400, 422].includes(error.status)
          ? "کد ورود اشتباه است یا منقضی شده است."
          : "ورود به حساب امکان‌پذیر نیست.",
    };
  }
}


export async function logoutAction() {
  const cookieStore = await cookies();

  cookieStore.delete(SESSION_COOKIE);

  redirect("/login");
}
