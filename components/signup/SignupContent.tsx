// Signup page body: wired to live Django backend (/user/register/, /user/verify-otp/, /user/complete-registration/).
"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import SignupBackground from "@/components/signup/SignupBackground";
import SignupLeftPanel from "@/components/signup/SignupLeftPanel";
import SignupStepOne from "@/components/signup/SignupStepOne";
import SignupStepThree from "@/components/signup/SignupStepThree";
import SignupStepTwo from "@/components/signup/SignupStepTwo";
import SignupSuccess from "@/components/signup/SignupSuccess";
import StepIndicator from "@/components/signup/StepIndicator";
import { SIGNUP_COPY, SIGNUP_FIRST_FIELD, SIGNUP_INITIAL_VALUES, SIGNUP_STEPS, signupFieldId } from "@/data/signup";
import { registerUser, sendEmailOtp, verifyEmailOtp } from "@/lib/api";
import { getCheckoutPass } from "@/lib/checkout";
import { cn } from "@/lib/cn";
import { ROUTES } from "@/lib/routes";
import { trackEvent } from "@/lib/analytics";
import {
  STEP_VALIDATORS,
  validateEmail,
  validateOtp,
  type SignupErrors,
  type SignupField,
  type SignupStep,
  type SignupValues,
} from "@/lib/signupValidation";

const PRIMARY_BTN =
  "inline-flex items-center justify-center overflow-clip whitespace-nowrap rounded-[3px] bg-white px-[22px] py-[11px] font-satoshi text-[15px] font-semibold leading-[normal] text-[#040c24] transition-colors duration-200 hover:bg-[#dfe8ff] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b3c7ff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#040a1d] disabled:pointer-events-none disabled:opacity-55";

const BACK_BTN =
  "flex min-w-px flex-1 items-center justify-center overflow-clip rounded-[4px] border border-solid border-[rgba(255,255,255,0.3)] bg-[rgba(255,255,255,0.03)] px-[20px] py-[15px] font-rubik text-[15px] font-medium leading-[normal] text-white transition-colors duration-200 hover:border-[rgba(255,255,255,0.5)] hover:bg-[rgba(255,255,255,0.08)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b3c7ff]";

export default function SignupContent() {
  const reduceMotion = useReducedMotion();
  const [step, setStep] = useState<SignupStep>(1);
  const [values, setValues] = useState<SignupValues>(SIGNUP_INITIAL_VALUES);
  const [errors, setErrors] = useState<SignupErrors>({});
  const [formError, setFormError] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otpCooldown, setOtpCooldown] = useState(0);
  const [otpNotice, setOtpNotice] = useState("");
  const [otpVerified, setOtpVerified] = useState(false);
  const [sendingOtp, setSendingOtp] = useState(false);
  const [verifyingOtp, setVerifyingOtp] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [issuedId, setIssuedId] = useState<string | undefined>(undefined);
  const [selectedPass, setSelectedPass] = useState<string | null>(null);
  const pendingFocus = useRef<string | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const p = params.get("pass");
    const coupon = params.get("coupon");
    if (p) setSelectedPass(p);
    if (coupon) {
      setValues((prev) => ({ ...prev, referralCode: coupon.trim().toUpperCase() }));
    }
  }, []);

  useEffect(() => {
    if (otpCooldown <= 0) return;
    const t = window.setTimeout(() => setOtpCooldown((c) => Math.max(0, c - 1)), 1000);
    return () => window.clearTimeout(t);
  }, [otpCooldown]);

  const setField = useCallback(<K extends SignupField>(field: K, value: SignupValues[K]) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => (prev[field] ? { ...prev, [field]: undefined } : prev));
    setFormError("");
    if (field === "email") {
      setOtpSent(false);
      setOtpCooldown(0);
      setOtpVerified(false);
      setOtpNotice("");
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
    setFormError("");
    setStep(next);
    trackEvent("signup_step", { category: "funnel", label: `step_${next}` });
  };

  const handleSendOtp = async () => {
    const emailError = validateEmail(values.email);
    if (emailError) {
      setErrors((prev) => ({ ...prev, email: emailError }));
      document.getElementById(signupFieldId("email"))?.focus();
      return;
    }
    setSendingOtp(true);
    setFormError("");
    setOtpNotice("");
    const res = await sendEmailOtp(values.email);
    setSendingOtp(false);
    if (!res.ok) {
      setErrors((prev) => ({ ...prev, email: res.error ?? "Failed to send OTP. Please try again." }));
      return;
    }
    setOtpSent(true);
    trackEvent("signup_step", { category: "funnel", label: "otp_sent" });
    setOtpCooldown(60);
    setOtpNotice("6-digit code sent! Check your Inbox and Spam/Promotions folder (valid for 10 minutes).");
    document.getElementById(signupFieldId("otp"))?.focus();
  };

  const handleVerifyOtp = async (): Promise<boolean> => {
    const otpError = validateOtp(values.otp);
    if (otpError) {
      setErrors((prev) => ({ ...prev, otp: otpError }));
      document.getElementById(signupFieldId("otp"))?.focus();
      return false;
    }
    setVerifyingOtp(true);
    setFormError("");
    const res = await verifyEmailOtp(values.email, values.otp);
    setVerifyingOtp(false);
    if (!res.ok) {
      setErrors((prev) => ({ ...prev, otp: res.error ?? "Invalid or expired OTP." }));
      return false;
    }
    setOtpVerified(true);
    trackEvent("signup_step", { category: "funnel", label: "otp_verified" });
    setOtpNotice("Email verified.");
    return true;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting || verifyingOtp) return;
    setFormError("");
    const stepErrors = STEP_VALIDATORS[step](values);
    const invalid = Object.keys(stepErrors) as SignupField[];
    if (invalid.length > 0) {
      setErrors(stepErrors);
      document.getElementById(signupFieldId(invalid[0]))?.focus();
      return;
    }
    if (step === 1) {
      if (!otpVerified) {
        const verified = await handleVerifyOtp();
        if (!verified) return;
      }
      goTo(2);
      return;
    }
    if (step === 2) {
      goTo(3);
      return;
    }
    setSubmitting(true);
    try {
      const res = await registerUser({ ...values, passTier: selectedPass ?? undefined });
      if (!res.ok || !res.data) {
        setFormError(res.error ?? "Could not complete registration. Please check your details and try again.");
        return;
      }
      setIssuedId(res.data.user.esummitId);
      pendingFocus.current = "signup-success-heading";
      setSubmitted(true);
      trackEvent("signup_step", { category: "funnel", label: "completed", meta: { role: values.role } });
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
            "mx-auto flex w-full max-w-[560px] flex-col items-start gap-[22px] overflow-clip rounded-[4px] border border-solid border-white/[0.15] bg-[#040a1d]/95 p-[22px] backdrop-blur-[12px] sm:p-[36px] lg:mx-0 lg:w-[560px] lg:shrink-0 min-[1440px]:transition-[margin] min-[1440px]:duration-300 motion-reduce:transition-none",
            meta.cardOffsetClass,
          )}
        >
          {selectedPass && !submitted && (
            <div className="flex w-full items-center justify-between rounded-[4px] border border-[#b3c7ff]/30 bg-[#1e74ff]/15 px-3.5 py-2 font-geist-mono text-[11px] uppercase tracking-wider text-[#b3c7ff]">
              <span>Selected Pass: {selectedPass.replace("-", " ")}</span>
              <Link href={ROUTES.passes} className="text-white underline">
                Change
              </Link>
            </div>
          )}

          <StepIndicator step={step} complete={submitted} />

          <AnimatePresence mode="wait" initial={false}>
            {submitted ? (
              <motion.div key="success" className="w-full" {...motionProps}>
                <SignupSuccess name={values.fullName} esummitId={issuedId} passId={selectedPass} />
                <div className="mt-5">
                  <Link
                    href={ROUTES.dashboard}
                    className="inline-flex h-[46px] w-full items-center justify-center gap-2 rounded-[4px] bg-white font-satoshi text-[15px] font-semibold text-[#040c24] transition-colors hover:bg-[#dfe8ff]"
                  >
                    Open Your Dashboard
                    <ArrowRight className="size-4" />
                  </Link>
                </div>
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
                  <p className="font-rubik text-[14px] font-normal leading-[normal] text-[rgba(255,255,255,0.65)] sm:text-[15px]">
                    {meta.subheading}
                  </p>
                </div>

                {step === 1 && (
                  <SignupStepOne
                    values={values}
                    errors={errors}
                    setField={setField}
                    otpSent={otpSent}
                    otpCooldown={otpCooldown}
                    otpVerified={otpVerified}
                    sendingOtp={sendingOtp}
                    verifyingOtp={verifyingOtp}
                    otpNotice={otpNotice}
                    onSendOtp={handleSendOtp}
                    onVerifyOtp={handleVerifyOtp}
                  />
                )}
                {step === 2 && <SignupStepTwo values={values} errors={errors} setField={setField} />}
                {step === 3 && <SignupStepThree values={values} errors={errors} setField={setField} />}

                {formError && (
                  <p role="alert" className="w-full rounded-[4px] border border-rose-400/35 bg-rose-500/10 px-3.5 py-2.5 font-rubik text-[13px] text-rose-200">
                    {formError}
                  </p>
                )}

                {step === 1 ? (
                  <button type="submit" disabled={verifyingOtp} className={cn(PRIMARY_BTN, "h-[44px] w-full")}>
                    {verifyingOtp ? "Verifying..." : meta.submitLabel}
                  </button>
                ) : (
                  <div className="flex w-full items-stretch gap-[12px]">
                    <button type="button" onClick={() => goTo((step - 1) as SignupStep)} className={BACK_BTN}>
                      {SIGNUP_COPY.backLabel}
                    </button>
                    <button type="submit" disabled={submitting} className={cn(PRIMARY_BTN, "min-w-px flex-1 sm:w-[240px] sm:flex-none")}>
                      {submitting ? "Creating..." : meta.submitLabel}
                    </button>
                  </div>
                )}

                {meta.showLoginLink && (
                  <p className="flex w-full flex-wrap items-start justify-center gap-[6px] font-rubik text-[14px] leading-[normal]">
                    <span className="font-normal text-[rgba(255,255,255,0.6)]">{SIGNUP_COPY.loginPrompt}</span>
                    <Link
                      href={getCheckoutPass(selectedPass) ? `${ROUTES.login}?pass=${selectedPass}` : ROUTES.login}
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
