
import "server-only";

import { cookies } from "next/headers";

import { apiRequest, ApiError } from "@/lib/api";

export const SESSION_COOKIE = "pulse_session";

export type AuthUser = {
  id: number;
  phone: string;
  name: string | null;
};

export type OtpResponse = {
  challengeId: string;
  expiresIn: number;
};

export type TokenResponse = {
  accessToken: string;
  tokenType: "bearer";
  expiresIn: number;
  user: AuthUser;
};

export function requestOtp(phone: string) {
  return apiRequest<OtpResponse>(
    "/api/v1/auth/request-otp",
    {
      method: "POST",
      body: { phone },
    },
  );
}

export function verifyOtp(
  phone: string,
  challengeId: string,
  otp: string,
) {
  return apiRequest<TokenResponse>(
    "/api/v1/auth/verify-otp",
    {
      method: "POST",
      body: { phone, challengeId, otp },
    },
  );
}

export async function getAccessToken() {
  const cookieStore = await cookies();

  return cookieStore.get(SESSION_COOKIE)?.value;
}

export async function getCurrentUser() {
  const token = await getAccessToken();

  if (!token) return null;

  try {
    return await apiRequest<AuthUser>(
      "/api/v1/auth/me",
      { token },
    );
  } catch (error) {
    if (
      error instanceof ApiError &&
      error.status === 401
    ) {
      return null;
    }

    throw error;
  }
}
