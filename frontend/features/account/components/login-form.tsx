
"use client";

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
  DEMO_OTP,
  type PhoneFormValues,
  type OtpFormValues,
} from "../schemas/auth-schema";

import { useAccountStore } from "../store/account-store";

const inputClass =
  "mt-3 min-h-14 w-full rounded-xl border border-border bg-background px-4 text-center text-lg tracking-widest outline-none focus:border-primary";

const buttonClass =
  "mt-6 flex min-h-14 w-full items-center justify-center gap-2 rounded-full bg-primary font-bold text-primary-foreground transition-colors hover:bg-primary-hover";

export function LoginForm() {
  const router = useRouter();

  const [step, setStep] = useState<"phone" | "otp">(
    "phone",
  );

  const login = useAccountStore(
    (state) => state.login,
  );

  const phoneForm = useForm<PhoneFormValues>({
    resolver: zodResolver(phoneSchema),
    defaultValues: {
      phone: DEMO_PHONE,
    },
  });

  const otpForm = useForm<OtpFormValues>({
    resolver: zodResolver(otpSchema),
    defaultValues: {
      otp: "",
    },
  });

  function requestCode() {
    setStep("otp");
  }

  function verifyCode() {
    login();
    router.replace("/account");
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
      <div className="mb-8">

        <span className="mb-5 grid size-14 place-items-center rounded-2xl bg-primary/10 text-primary">
          {step === "phone" ? (
            <Smartphone size={28} aria-hidden="true" />
          ) : (
            <ShieldCheck size={28} aria-hidden="true" />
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
            ? "وارد حساب آزمایشی خود شو."
            : "کد شش رقمی آزمایشی را وارد کن."}
        </p>

      </div>

      <div className="mb-6 rounded-xl border border-secondary/20 bg-secondary/5 p-4 text-xs leading-7 text-secondary">
        حساب نمایشی است؛ اطلاعات شخصی وارد نکن.
        <span className="block">
          شماره نمونه: {DEMO_PHONE}
        </span>

        {step === "otp" && (
          <span className="block">
            کد آزمایشی: {DEMO_OTP}
          </span>
        )}
      </div>

      {step === "phone" ? (
        <form
          noValidate
          onSubmit={phoneForm.handleSubmit(requestCode)}
        >
          <label
            htmlFor="phone"
            className="text-sm font-bold"
          >
            شماره موبایل آزمایشی
          </label>

          <input
            id="phone"
            type="tel"
            dir="ltr"
            inputMode="numeric"
            maxLength={11}
            aria-invalid={Boolean(phoneError)}
            aria-describedby={
              phoneError ? "phone-error" : undefined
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
            className={buttonClass}
          >
            دریافت کد آزمایشی
            <ArrowUpLeft size={18} aria-hidden="true" />
          </button>
        </form>
      ) : (
        <form
          noValidate
          onSubmit={otpForm.handleSubmit(verifyCode)}
        >
          <label
            htmlFor="otp"
            className="text-sm font-bold"
          >
            کد تأیید
          </label>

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
              otpError ? "otp-error" : undefined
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
            className={buttonClass}
          >
            ورود به حساب کاربری
          </button>

          <button
            type="button"
            onClick={() => {
              otpForm.reset();
              setStep("phone");
            }}
            className="mt-5 w-full text-center text-sm text-muted hover:text-primary"
          >
            بازگشت به مرحله قبل
          </button>
        </form>
      )}

    </section>
  );
}
