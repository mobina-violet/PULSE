
import { z } from "zod";

export const DEMO_PHONE = "09000000000";
export const DEMO_OTP = "123456";

export const phoneSchema = z.object({
  phone: z
    .string()
    .refine(
      (value) => value === DEMO_PHONE,
      "از شماره آزمایشی نمایش داده‌شده استفاده کن.",
    ),
});

export const otpSchema = z.object({
  otp: z
    .string()
    .refine(
      (value) => value === DEMO_OTP,
      "کد تأیید آزمایشی صحیح نیست.",
    ),
});

export type PhoneFormValues = z.infer<
  typeof phoneSchema
>;

export type OtpFormValues = z.infer<
  typeof otpSchema
>;
