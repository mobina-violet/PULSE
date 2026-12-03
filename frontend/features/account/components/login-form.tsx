
"use client";

import type { z } from "zod";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  Smartphone,
  ShieldCheck,
  ArrowUpLeft,
} from "lucide-react";

import {
  phoneSchema,
  otpSchema,
  DEMO_PHONE,
  type PhoneFormValues,
  type OtpFormValues,
} from "../schemas/auth-schema";

import {
  requestLoginCode,
  verifyLoginCode,
} from "../actions/auth-actions";

import { useAccountStore } from "../store/account-store";


// Input Styles
const inputClass =
  "mt-3 min-h-14 w-full rounded-xl border border-border bg-background px-4 text-center text-lg tracking-widest outline-none focus:border-primary";


// Button Styles
const buttonClass =
  "mt-6 flex min-h-14 w-full items-center justify-center gap-2 rounded-full bg-primary font-bold text-primary-foreground transition-colors hover:bg-primary-hover disabled:opacity-50";


export function LoginForm() {

  const router = useRouter();


  // Authentication States
  const [step, setStep] =
    useState<"phone" | "otp">("phone");

  const [phone, setPhone] =
    useState<string>(DEMO_PHONE);

  const [challengeId, setChallengeId] =
    useState("");

  const [error, setError] =
    useState("");


  // Zustand
  const login = useAccountStore(
    (state) => state.login,
  );


  // Phone Form
  const phoneForm = useForm<
    z.input<typeof phoneSchema>,
    unknown,
    PhoneFormValues
  >({
    resolver: zodResolver(phoneSchema),

    defaultValues: {
      phone: DEMO_PHONE,
    },
  });


  // OTP Form
  const otpForm = useForm<
    z.input<typeof otpSchema>,
    unknown,
    OtpFormValues
  >({
    resolver: zodResolver(otpSchema),

    defaultValues: {
      otp: "",
    },
  });


  // Request OTP Code
  async function requestCode(
    values: PhoneFormValues,
  ) {

    setError("");

    try {

      const result = await requestLoginCode(
        values.phone,
      );

      if (!result.ok) {
        setError(result.error);
        return;
      }

      setPhone(values.phone);

      setChallengeId(result.challengeId);

      otpForm.reset();

      setStep("otp");

    } catch {

      setError(
        "ارتباط با سرور برقرار نشد. دوباره تلاش کن.",
      );

    }
  }


  // Verify OTP Code
  async function verifyCode(
    values: OtpFormValues,
  ) {

    setError("");

    try {

      const result = await verifyLoginCode(
        phone,
        challengeId,
        values.otp,
      );

      if (!result.ok) {

        setError(result.error);

        return;

      }

      // Temporary compatibility with existing UI
      login();

      router.replace("/account");

      router.refresh();

    } catch {

      setError(
        "ورود به حساب امکان‌پذیر نیست. دوباره تلاش کن.",
      );

    }
  }


  const phoneError =
    phoneForm.formState.errors.phone?.message;

  const otpError =
    otpForm.formState.errors.otp?.message;


  return (

    <section
      aria-labelledby="login-heading"
      className="rounded-card border border-secondary/25 bg-surface p-6 sm:p-8"
    >

      {/* Login Header */}
      <div className="mb-8">

        <span className="mb-5 grid size-14 place-items-center rounded-2xl bg-primary/10 text-primary">

          {step === "phone" ? (

            <Smartphone
              size={28}
              aria-hidden="true"
            />

          ) : (

            <ShieldCheck
              size={28}
              aria-hidden="true"
            />

          )}

        </span>


        <h1
          id="login-heading"
          className="text-2xl font-black"
        >

          {step === "phone"
            ? "ورود به پالس"
            : "تأیید کد ورود"}

        </h1>


        <p className="mt-3 text-sm leading-7 text-muted">

          {step === "phone"
            ? "وارد حساب کاربری خود شو."
            : "کد شش رقمی را وارد کن."}

        </p>

      </div>


      {/* Demo Authentication Notice */}
      <div className="mb-6 rounded-xl border border-secondary/20 bg-secondary/5 p-4 text-xs leading-7 text-secondary">

        {step === "phone" ? (

          <>

            ورود نمایشی؛ از شماره نمونه استفاده کن.

            <span
              className="block"
              dir="ltr"
            >
              {DEMO_PHONE}
            </span>

          </>

        ) : (

          "کد ورود در ترمینال Python نمایش داده شده است و دو دقیقه اعتبار دارد."

        )}

      </div>


      {/* API Error */}
      {error && (

        <p
          role="alert"
          className="mb-4 rounded-xl border border-error/25 bg-error/5 p-3 text-sm leading-6 text-error"
        >
          {error}
        </p>

      )}


      {/* Phone Form */}
      {step === "phone" ? (

        <form
          noValidate
          onSubmit={phoneForm.handleSubmit(
            requestCode,
          )}
        >

          <label
            htmlFor="phone"
            className="text-sm font-bold"
          >
            شماره موبایل
          </label>


          <input
            id="phone"
            type="tel"
            dir="ltr"
            inputMode="numeric"
            autoComplete="tel"
            maxLength={11}
            aria-invalid={Boolean(phoneError)}
            aria-describedby={
              phoneError
                ? "phone-error"
                : undefined
            }
            disabled={
              phoneForm.formState.isSubmitting
            }
            className={inputClass}
            {...phoneForm.register("phone")}
          />


          {phoneError && (

            <p
              id="phone-error"
              role="alert"
              className="mt-3 text-xs text-error"
            >
              {phoneError}
            </p>

          )}


          <button
            type="submit"
            disabled={
              phoneForm.formState.isSubmitting
            }
            className={buttonClass}
          >

            {phoneForm.formState.isSubmitting
              ? "در حال دریافت کد..."
              : "دریافت کد ورود"}

            <ArrowUpLeft
              size={18}
              aria-hidden="true"
            />

          </button>

        </form>

      ) : (

        /* OTP Verification Form */
        <form
          noValidate
          onSubmit={otpForm.handleSubmit(
            verifyCode,
          )}
        >

          <label
            htmlFor="otp"
            className="text-sm font-bold"
          >
            کد تأیید
          </label>


          <p className="mt-2 text-xs text-muted">

            شماره موبایل:

            <span
              dir="ltr"
              className="ms-2 font-medium text-secondary"
            >
              {phone}
            </span>

          </p>


          <input
            id="otp"
            type="text"
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={6}
            dir="ltr"
            placeholder="000000"
            aria-invalid={Boolean(otpError)}
            aria-describedby={
              otpError
                ? "otp-error"
                : undefined
            }
            disabled={
              otpForm.formState.isSubmitting
            }
            className={inputClass}
            {...otpForm.register("otp")}
          />


          {otpError && (

            <p
              id="otp-error"
              role="alert"
              className="mt-3 text-xs text-error"
            >
              {otpError}
            </p>

          )}


          <button
            type="submit"
            disabled={
              otpForm.formState.isSubmitting
            }
            className={buttonClass}
          >

            {otpForm.formState.isSubmitting
              ? "در حال بررسی..."
              : "ورود به حساب کاربری"}

          </button>


          {/* Back to Phone Step */}
          <button
            type="button"
            disabled={
              otpForm.formState.isSubmitting
            }
            onClick={() => {

              setError("");

              setChallengeId("");

              otpForm.reset();

              setStep("phone");

            }}
            className="mt-5 w-full text-center text-sm text-muted hover:text-primary disabled:opacity-50"
          >

            بازگشت به مرحله قبل

          </button>

        </form>

      )}

    </section>

  );
}
