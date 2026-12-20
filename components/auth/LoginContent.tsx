// Dedicated Login page body wired to live /user/login and /user/forgot-password/* endpoints (resumes pass checkout via ?pass=), preserving Rudra's LoginSky artwork.
"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CheckCircle2, KeyRound, X } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { type FormEvent, useEffect, useState } from "react";
import LoginSky from "./LoginSky";
import SignupBackground from "@/components/signup/SignupBackground";
import SectionLabel from "@/components/ui/SectionLabel";
import {
  forgotPasswordReset,
  forgotPasswordSendOtp,
  forgotPasswordVerifyOtp,
  loginUser,
} from "@/lib/api";
import { type CheckoutPass, getCheckoutPass, hasPaidPass, passPaymentUrl } from "@/lib/checkout";
import { ROUTES } from "@/lib/routes";
import { trackEvent } from "@/lib/analytics";
import { SUMMIT_DATES_LABEL } from "@/data/siteConfig";

type ResetStep = "email" | "otp" | "password" | "done";

export default function LoginContent() {
  const router = useRouter();
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  // Pass the delegate picked before being asked to sign in (`/login?pass=premium`) or target page (`/login?next=/passes`).
  const [pendingPass, setPendingPass] = useState<CheckoutPass | null>(null);
  const [nextPath, setNextPath] = useState<string | null>(null);
  const [redirectingToPayment, setRedirectingToPayment] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setPendingPass(getCheckoutPass(params.get("pass")));
    const rawNext = params.get("next");
    if (rawNext && rawNext.startsWith("/") && !rawNext.startsWith("//")) {
      setNextPath(rawNext);
    }
  }, []);

  // Forgot-password OTP modal state
  const [resetOpen, setResetOpen] = useState(false);
  const [resetStep, setResetStep] = useState<ResetStep>("email");
  const [resetEmail, setResetEmail] = useState("");
  const [resetOtp, setResetOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");
  const [resetBusy, setResetBusy] = useState(false);
  const [resetError, setResetError] = useState("");

  const openResetModal = () => {
    setResetEmail(identifier.includes("@") ? identifier.trim() : "");
    setResetOtp("");
    setNewPassword("");
    setConfirmNewPassword("");
    setResetError("");
    setResetStep("email");
    setResetOpen(true);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    if (!identifier.trim() || !password.trim()) {
      setError("Please enter your email or E-Summit ID and password.");
      return;
    }
    setSubmitting(true);
    const res = await loginUser(identifier.trim(), password);
    setSubmitting(false);
    if (!res.ok) {
      trackEvent("login_attempt", { category: "funnel", label: "failed" });
      setError(res.error ?? "Unable to sign in. Please check your credentials.");
      return;
    }
    if (pendingPass && res.data) {
      // Already holds a pass: show it in the portal instead of starting a second payment.
      if (hasPaidPass(res.data)) {
        router.push(ROUTES.dashboard);
        return;
      }
      const paymentUrl = passPaymentUrl(pendingPass, res.data);
      if (paymentUrl) {
        setRedirectingToPayment(true);
        window.location.href = paymentUrl;
        return;
      }
      router.push(ROUTES.passes);
      return;
    }
    router.push(nextPath ?? ROUTES.dashboard);
  };

  const handleSendResetOtp = async (e: FormEvent) => {
    e.preventDefault();
    setResetError("");
    if (!resetEmail.trim() || !resetEmail.includes("@")) {
      setResetError("Enter the email address registered with your account.");
      return;
    }
    setResetBusy(true);
    const res = await forgotPasswordSendOtp(resetEmail.trim());
    setResetBusy(false);
    if (!res.ok) {
      setResetError(res.error ?? "Could not send verification code.");
      return;
    }
    setResetStep("otp");
  };

  const handleVerifyResetOtp = async (e: FormEvent) => {
    e.preventDefault();
    setResetError("");
    if (resetOtp.trim().length < 4) {
      setResetError("Enter the verification code sent to your email.");
      return;
    }
    setResetBusy(true);
    const res = await forgotPasswordVerifyOtp(resetEmail.trim(), resetOtp.trim());
    setResetBusy(false);
    if (!res.ok) {
      setResetError(res.error ?? "Invalid or expired OTP.");
      return;
    }
    setResetStep("password");
  };

  const handleResetPassword = async (e: FormEvent) => {
    e.preventDefault();
    setResetError("");
    if (newPassword.length < 6) {
      setResetError("Password must be at least 6 characters.");
      return;
    }
    if (newPassword !== confirmNewPassword) {
      setResetError("Passwords do not match.");
      return;
    }
    setResetBusy(true);
    const res = await forgotPasswordReset(resetEmail.trim(), resetOtp.trim(), newPassword);
    setResetBusy(false);
    if (!res.ok) {
      setResetError(res.error ?? "Could not update password.");
      return;
    }
    setIdentifier(resetEmail.trim());
    setPassword("");
    setResetStep("done");
  };

  return (
    <section
      aria-label="Sign in"
      className="relative flex min-h-[100svh] w-full items-center justify-center overflow-clip px-4 pb-16 pt-28"
    >
      <SignupBackground>
        <LoginSky />
      </SignupBackground>

      <div className="relative z-10 grid w-full max-w-[1040px] grid-cols-1 items-center gap-10 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <SectionLabel>ATTENDEE PORTAL · {SUMMIT_DATES_LABEL}</SectionLabel>
          <h1 className="mt-4 font-satoshi text-[38px] font-bold leading-[1.08] text-white sm:text-[50px]">
            Sign in to E-Summit&apos;27
          </h1>
          <p className="mt-4 max-w-[440px] font-rubik text-[15.5px] leading-[1.68] text-white/70">
            Access your digital QR pass and view your competition and workshop registrations.
          </p>
        </div>

        <div className="lg:col-span-6">
          <div className="rounded-[6px] border border-white/[0.14] bg-[rgba(5,10,31,0.82)] p-7 backdrop-blur-xl sm:p-9">
            {pendingPass ? (
              <div className="mb-5 flex items-center justify-between gap-3 rounded-[4px] border border-[#b3c7ff]/30 bg-[#1e74ff]/15 px-3.5 py-2.5">
                <div className="min-w-0">
                  <p className="font-geist-mono text-[10.5px] uppercase tracking-[0.14em] text-[#b3c7ff]">Login required to get your pass</p>
                  <p className="mt-0.5 truncate font-satoshi text-[14.5px] font-semibold text-white">
                    {pendingPass.name} · {pendingPass.price}
                  </p>
                </div>
                <Link href={ROUTES.passes} className="shrink-0 font-rubik text-[12.5px] text-white underline underline-offset-2">
                  Change
                </Link>
              </div>
            ) : nextPath === ROUTES.passes ? (
              <div className="mb-5 rounded-[4px] border border-[#b3c7ff]/30 bg-[#1e74ff]/15 px-3.5 py-2.5">
                <p className="font-geist-mono text-[10.5px] uppercase tracking-[0.14em] text-[#b3c7ff]">Login required</p>
                <p className="mt-0.5 font-satoshi text-[14.5px] font-semibold text-white">
                  Sign in to view E-Summit&apos;27 Passes &amp; Pricing
                </p>
              </div>
            ) : null}
            <h2 className="font-satoshi text-[24px] font-bold text-white">Delegate Login</h2>
            <p className="mt-1 font-rubik text-[14px] text-white/60">
              {pendingPass
                ? "Sign in with your registered email or E-Summit ID. You'll go straight to secure payment."
                : nextPath === ROUTES.passes
                  ? "Sign in with your registered email or E-Summit ID to unlock passes."
                  : "Sign in with your registered email address or E-Summit ID."}
            </p>

            <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
              <div>
                <label
                  htmlFor="login-identifier"
                  className="mb-1.5 block font-geist-mono text-[11px] uppercase tracking-wider text-[#b3c7ff]"
                >
                  Email or E-Summit ID
                </label>
                <input
                  id="login-identifier"
                  type="text"
                  autoComplete="username"
                  required
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder="you@iitr.ac.in or ES27..."
                  className="w-full rounded-[4px] border border-white/15 bg-white/[0.04] px-3.5 py-3 font-satoshi text-[14.5px] text-white outline-none placeholder:text-white/40 focus:border-[#b3c7ff]"
                />
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between gap-2">
                  <label
                    htmlFor="login-password"
                    className="block font-geist-mono text-[11px] uppercase tracking-wider text-[#b3c7ff]"
                  >
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={openResetModal}
                    className="font-rubik text-[12.5px] text-[#b3c7ff]/85 transition-colors hover:text-white"
                  >
                    Forgot password?
                  </button>
                </div>
                <input
                  id="login-password"
                  type="password"
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full rounded-[4px] border border-white/15 bg-white/[0.04] px-3.5 py-3 font-satoshi text-[14.5px] text-white outline-none placeholder:text-white/40 focus:border-[#b3c7ff]"
                />
              </div>

              {error && (
                <p
                  role="alert"
                  className="rounded-[4px] border border-rose-400/35 bg-rose-500/10 px-3.5 py-2.5 font-rubik text-[13px] text-rose-200"
                >
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting || redirectingToPayment}
                className="mt-2 inline-flex h-[48px] w-full items-center justify-center gap-2 rounded-[4px] bg-white font-satoshi text-[15px] font-semibold text-[#040c24] transition-colors hover:bg-[#dfe8ff] disabled:opacity-60"
              >
                {redirectingToPayment
                  ? "Taking you to secure payment..."
                  : submitting
                    ? "Signing in..."
                    : pendingPass
                      ? "Sign in & continue to payment"
                      : nextPath === ROUTES.passes
                        ? "Sign in & view passes"
                        : "Open Dashboard"}
                <ArrowRight className="size-4" />
              </button>
            </form>

            <p className="mt-6 text-center font-rubik text-[14px] text-white/60">
              New to E-Summit&apos;27?{" "}
              <Link
                href={pendingPass ? `${ROUTES.signup}?pass=${pendingPass.id}` : nextPath ? `${ROUTES.signup}?next=${encodeURIComponent(nextPath)}` : ROUTES.signup}
                className="font-medium text-[#b3c7ff] hover:underline"
              >
                Create an account
              </Link>
            </p>
          </div>
        </div>
      </div>

      {/* Forgot Password 3-Step OTP Modal */}
      <AnimatePresence>
        {resetOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Reset password"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setResetOpen(false)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#000512]/80 px-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, y: 14, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[440px] rounded-[6px] border border-white/20 bg-[#060d24] p-6 shadow-[0_24px_80px_rgba(0,0,0,0.85)] sm:p-7"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-2.5">
                  <span className="flex size-8 items-center justify-center rounded-[4px] bg-[#1e74ff]/20 text-[#b3c7ff]">
                    <KeyRound className="size-4" />
                  </span>
                  <div>
                    <p className="font-geist-mono text-[10px] uppercase tracking-[0.16em] text-[#b3c7ff]">
                      ACCOUNT RECOVERY
                    </p>
                    <h3 className="font-satoshi text-[20px] font-bold text-white">Reset Password</h3>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setResetOpen(false)}
                  aria-label="Close modal"
                  className="flex size-8 items-center justify-center rounded-[4px] border border-white/15 text-white/70 hover:bg-white/10"
                >
                  <X className="size-4" />
                </button>
              </div>

              {resetStep === "email" && (
                <form onSubmit={handleSendResetOtp} className="mt-5 flex flex-col gap-3.5">
                  <p className="font-rubik text-[13.5px] leading-[1.6] text-white/70">
                    Enter your registered email address and we&apos;ll send a 6-digit verification code.
                  </p>
                  <input
                    type="email"
                    required
                    value={resetEmail}
                    onChange={(e) => setResetEmail(e.target.value)}
                    placeholder="you@iitr.ac.in"
                    className="w-full rounded-[4px] border border-white/15 bg-white/[0.04] px-3.5 py-2.5 font-satoshi text-[14px] text-white outline-none focus:border-[#b3c7ff]"
                  />
                  {resetError && (
                    <p role="alert" className="rounded-[4px] border border-rose-400/35 bg-rose-500/10 px-3 py-2 font-rubik text-[12.5px] text-rose-200">
                      {resetError}
                    </p>
                  )}
                  <button
                    type="submit"
                    disabled={resetBusy}
                    className="mt-1 inline-flex h-[44px] w-full items-center justify-center rounded-[4px] bg-[#1e74ff] font-satoshi text-[14.5px] font-semibold text-white hover:bg-[#3a86ff] disabled:opacity-60"
                  >
                    {resetBusy ? "Sending OTP..." : "Send Verification Code"}
                  </button>
                </form>
              )}

              {resetStep === "otp" && (
                <form onSubmit={handleVerifyResetOtp} className="mt-5 flex flex-col gap-3.5">
                  <p className="font-rubik text-[13.5px] leading-[1.6] text-white/70">
                    Enter the verification code sent to <strong className="text-white">{resetEmail}</strong>.
                  </p>
                  <input
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    required
                    value={resetOtp}
                    onChange={(e) => setResetOtp(e.target.value.replace(/\D/g, ""))}
                    placeholder="6-digit OTP"
                    className="w-full rounded-[4px] border border-white/15 bg-white/[0.04] px-3.5 py-2.5 font-geist-mono text-[15px] tracking-[0.22em] text-white outline-none focus:border-[#b3c7ff]"
                  />
                  {resetError && (
                    <p role="alert" className="rounded-[4px] border border-rose-400/35 bg-rose-500/10 px-3 py-2 font-rubik text-[12.5px] text-rose-200">
                      {resetError}
                    </p>
                  )}
                  <div className="flex gap-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        setResetError("");
                        setResetStep("email");
                      }}
                      className="h-[44px] rounded-[4px] border border-white/20 px-4 font-satoshi text-[13.5px] font-medium text-white/80 hover:bg-white/[0.06]"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      disabled={resetBusy}
                      className="inline-flex h-[44px] flex-1 items-center justify-center rounded-[4px] bg-[#1e74ff] font-satoshi text-[14.5px] font-semibold text-white hover:bg-[#3a86ff] disabled:opacity-60"
                    >
                      {resetBusy ? "Verifying..." : "Verify Code"}
                    </button>
                  </div>
                </form>
              )}

              {resetStep === "password" && (
                <form onSubmit={handleResetPassword} className="mt-5 flex flex-col gap-3.5">
                  <p className="font-rubik text-[13.5px] leading-[1.6] text-white/70">
                    Choose a new password for <strong className="text-white">{resetEmail}</strong>.
                  </p>
                  <input
                    type="password"
                    required
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="New password (min 6 chars)"
                    className="w-full rounded-[4px] border border-white/15 bg-white/[0.04] px-3.5 py-2.5 font-satoshi text-[14px] text-white outline-none focus:border-[#b3c7ff]"
                  />
                  <input
                    type="password"
                    required
                    value={confirmNewPassword}
                    onChange={(e) => setConfirmNewPassword(e.target.value)}
                    placeholder="Confirm new password"
                    className="w-full rounded-[4px] border border-white/15 bg-white/[0.04] px-3.5 py-2.5 font-satoshi text-[14px] text-white outline-none focus:border-[#b3c7ff]"
                  />
                  {resetError && (
                    <p role="alert" className="rounded-[4px] border border-rose-400/35 bg-rose-500/10 px-3 py-2 font-rubik text-[12.5px] text-rose-200">
                      {resetError}
                    </p>
                  )}
                  <button
                    type="submit"
                    disabled={resetBusy}
                    className="mt-1 inline-flex h-[44px] w-full items-center justify-center rounded-[4px] bg-[#1e74ff] font-satoshi text-[14.5px] font-semibold text-white hover:bg-[#3a86ff] disabled:opacity-60"
                  >
                    {resetBusy ? "Updating..." : "Set New Password"}
                  </button>
                </form>
              )}

              {resetStep === "done" && (
                <div className="mt-6 flex flex-col items-center py-4 text-center">
                  <CheckCircle2 className="size-10 text-[#b3c7ff]" />
                  <h4 className="mt-3 font-satoshi text-[20px] font-bold text-white">Password Updated</h4>
                  <p className="mt-1.5 font-rubik text-[13.5px] text-white/70">
                    Your password has been reset. You can now sign in with your new credentials.
                  </p>
                  <button
                    type="button"
                    onClick={() => setResetOpen(false)}
                    className="mt-5 rounded-[4px] bg-[#1e74ff] px-6 py-2.5 font-satoshi text-[14px] font-semibold text-white hover:bg-[#3a86ff]"
                  >
                    Back to Sign In
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
