// Signup page body: background, left panel and the 3-step form card (state-driven steps inside the single /signup route).
"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { useCallback, useRef, useState, type FormEvent } from "react";
import SignupBackground from "@/components/signup/SignupBackground";
import SignupLeftPanel from "@/components/signup/SignupLeftPanel";
import SignupStepOne from "@/components/signup/SignupStepOne";
import SignupStepThree from "@/components/signup/SignupStepThree";
import SignupStepTwo from "@/components/signup/SignupStepTwo";
import SignupSuccess from "@/components/signup/SignupSuccess";
import StepIndicator from "@/components/signup/StepIndicator";
import { SIGNUP_COPY, SIGNUP_FIRST_FIELD, SIGNUP_INITIAL_VALUES, SIGNUP_STEPS, signupFieldId } from "@/data/signup";
import { cn } from "@/lib/cn";
import { ROUTES } from "@/lib/routes";
import {
  STEP_VALIDATORS,
  validateEmail,
  validateOtp,
  type SignupErrors,
  type SignupField,
  type SignupStep,
  type SignupValues,
} from "@/lib/signupValidation";

/** Final submit. TODO(backend): replace the log with the real "create account" API call (and surface its errors). */
async function onSubmit(values: SignupValues): Promise<void> {
  console.info("[signup] submit", { ...values, password: "[redacted]", confirmPassword: "[redacted]" });
}

const PRIMARY_BTN =
  "inline-flex items-center justify-center overflow-clip whitespace-nowrap rounded-[6px] bg-[#1e74ff] px-[20px] py-[10px] font-satoshi text-[16px] font-medium leading-[normal] text-white transition-[background-color,box-shadow,transform] duration-200 hover:bg-[#3a86ff] hover:shadow-[0px_0px_18.1px_0px_rgba(31,92,255,0.46)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b3c7ff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050a1f] disabled:pointer-events-none disabled:opacity-60";

const BACK_BTN =
  "flex min-w-px flex-1 items-center justify-center overflow-clip rounded-[4px] border border-solid border-[rgba(255,255,255,0.3)] bg-[rgba(255,255,255,0.03)] px-[20px] py-[15px] font-rubik text-[15px] font-medium leading-[normal] text-white transition-colors duration-200 hover:border-[rgba(255,255,255,0.5)] hover:bg-[rgba(255,255,255,0.08)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b3c7ff]";

export default function SignupContent() {
  const reduceMotion = useReducedMotion();
  const [step, setStep] = useState<SignupStep>(1);
  const [values, setValues] = useState<SignupValues>(SIGNUP_INITIAL_VALUES);
  const [errors, setErrors] = useState<SignupErrors>({});
  const [otpSent, setOtpSent] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  /** Set when the user navigates, so focus moves to the new step once its content has mounted. */
  const pendingFocus = useRef<string | null>(null);

  const setField = useCallback(<K extends SignupField>(field: K, value: SignupValues[K]) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => (prev[field] ? { ...prev, [field]: undefined } : prev));
    if (field === "email") {
      setOtpSent(false);
      setOtpVerified(false);
    }
    if (field === "otp") setOtpVerified(false);
  }, []);

  const focusPending = useCallback(() => {
    const el = pendingFocus.current ? document.getElementById(pendingFocus.current) : null;
    if (!el) return;
    pendingFocus.current = null;
    el.focus();
  }, []);

  const goTo = (next: SignupStep) => {
    pendingFocus.current = SIGNUP_FIRST_FIELD[next];
    setErrors({});
    setStep(next);
  };

  const handleSendOtp = () => {
    const emailError = validateEmail(values.email);
    if (emailError) {
      setErrors((prev) => ({ ...prev, email: emailError }));
      document.getElementById(signupFieldId("email"))?.focus();
      return;
    }
    // TODO(backend): request a 6-digit OTP for values.email.
    setOtpSent(true);
    document.getElementById(signupFieldId("otp"))?.focus();
  };

  const handleVerifyOtp = () => {
    const otpError = validateOtp(values.otp);
    if (otpError) {
      setErrors((prev) => ({ ...prev, otp: otpError }));
      document.getElementById(signupFieldId("otp"))?.focus();
      return;
    }
    // TODO(backend): verify values.otp for values.email.
    setOtpVerified(true);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;
    const stepErrors = STEP_VALIDATORS[step](values);
    const invalid = Object.keys(stepErrors) as SignupField[];
    if (invalid.length > 0) {
      setErrors(stepErrors);
      document.getElementById(signupFieldId(invalid[0]))?.focus();
      return;
    }
    if (step === 1) {
      setOtpVerified(true); // TODO(backend): only advance once the OTP is verified server-side.
      goTo(2);
      return;
    }
    if (step === 2) {
      goTo(3);
      return;
    }
    setSubmitting(true);
    try {
      await onSubmit(values);
      pendingFocus.current = "signup-success-heading";
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  };

  const meta = SIGNUP_STEPS[step];
  const motionProps = {
    variants: reduceMotion
      ? { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } }
      : { initial: { opacity: 0, x: 24 }, animate: { opacity: 1, x: 0 }, exit: { opacity: 0, x: -24 } },
    initial: "initial",
    animate: "animate",
    exit: "exit",
    transition: reduceMotion ? { duration: 0 } : { duration: 0.22, ease: [0.22, 1, 0.36, 1] as const },
    // Move focus once the entering step is on screen (the exiting step's completion is ignored).
    onAnimationComplete: (definition: unknown) => {
      if (definition === "animate") focusPending();
    },
  };

  return (
    <section aria-label="Sign up" className="relative w-full overflow-clip">
      <SignupBackground />
      <div
        className={cn(
          "relative mx-auto flex min-h-[100svh] w-full max-w-[1440px] flex-col gap-[32px] px-[16px] pb-[48px] pt-[108px] sm:px-[32px] sm:pt-[124px] lg:flex-row lg:items-center lg:justify-between lg:gap-[40px] lg:px-[40px] lg:pb-[56px] lg:pt-[136px] xl:px-[80px] min-[1440px]:items-start min-[1440px]:pb-0 min-[1440px]:pt-0",
          meta.frameHeightClass,
        )}
      >
        <SignupLeftPanel step={step} />

        <div
          className={cn(
            "mx-auto flex w-full max-w-[560px] flex-col items-start gap-[22px] overflow-clip rounded-[6px] border border-solid border-[rgba(255,255,255,0.16)] bg-[rgba(5,10,31,0.72)] p-[20px] backdrop-blur-[12px] sm:p-[36px] lg:mx-0 lg:w-[560px] lg:shrink-0 min-[1440px]:transition-[margin] min-[1440px]:duration-300 motion-reduce:transition-none",
            meta.cardOffsetClass,
          )}
        >
          <StepIndicator step={step} complete={submitted} />

          <AnimatePresence mode="wait" initial={false}>
            {submitted ? (
              <motion.div key="success" className="w-full" {...motionProps}>
                <SignupSuccess name={values.fullName} />
              </motion.div>
            ) : (
              <motion.form
                key={step}
                noValidate
                aria-labelledby="signup-step-heading"
                onSubmit={handleSubmit}
                className="flex w-full flex-col items-start gap-[22px]"
                {...motionProps}
              >
                <div className="flex flex-col items-start gap-[6px]">
                  <h2 id="signup-step-heading" className={cn("text-[26px] leading-[normal] text-white sm:text-[30px]", meta.headingFontClass)}>
                    {meta.heading}
                  </h2>
                  <p className="font-rubik text-[14px] font-normal leading-[normal] text-[rgba(255,255,255,0.65)] sm:text-[15px]">{meta.subheading}</p>
                </div>

                {step === 1 && (
                  <SignupStepOne
                    values={values}
                    errors={errors}
                    setField={setField}
                    otpSent={otpSent}
                    otpVerified={otpVerified}
                    onSendOtp={handleSendOtp}
                    onVerifyOtp={handleVerifyOtp}
                  />
                )}
                {step === 2 && <SignupStepTwo values={values} errors={errors} setField={setField} />}
                {step === 3 && <SignupStepThree values={values} errors={errors} setField={setField} />}

                {step === 1 ? (
                  <button type="submit" className={cn(PRIMARY_BTN, "h-[44px] w-full")}>
                    {meta.submitLabel}
                  </button>
                ) : (
                  <div className="flex w-full items-stretch gap-[12px]">
                    <button type="button" onClick={() => goTo((step - 1) as SignupStep)} className={BACK_BTN}>
                      {SIGNUP_COPY.backLabel}
                    </button>
                    <button type="submit" disabled={submitting} className={cn(PRIMARY_BTN, "min-w-px flex-1 sm:w-[240px] sm:flex-none")}>
                      {meta.submitLabel}
                    </button>
                  </div>
                )}

                {meta.showLoginLink && (
                  <p className="flex w-full flex-wrap items-start justify-center gap-[6px] font-rubik text-[14px] leading-[normal]">
                    <span className="font-normal text-[rgba(255,255,255,0.6)]">{SIGNUP_COPY.loginPrompt}</span>
                    <Link
                      href={ROUTES.login}
                      className="rounded-[2px] font-medium text-[#b3c7ff] underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b3c7ff]"
                    >
                      {SIGNUP_COPY.loginLabel}
                    </Link>
                  </p>
                )}
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
