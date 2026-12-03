import { z } from "zod";

export const DEMO_PHONE = "09000000000";


// Phone Validation
export const phoneSchema = z.object({

  phone: z.string().regex(
    /^09000000000$/,
    "از شماره آزمایشی استفاده کن.",
  ),

});


// OTP Validation
export const otpSchema = z.object({

  otp: z.string().regex(
    /^[0-9]{6}$/,
    "کد ورود باید شش رقمی باشد.",
  ),

});


// Form Types
export type PhoneFormValues =
  z.output<typeof phoneSchema>;

export type OtpFormValues =
  z.output<typeof otpSchema>;