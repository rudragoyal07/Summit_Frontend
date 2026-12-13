// Dedicated Login page body wired to lib/api.ts with smooth transition to /dashboard.
"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { type FormEvent, useState } from "react";
import LoginSky from "./LoginSky";
import SignupBackground from "@/components/signup/SignupBackground";
import SectionLabel from "@/components/ui/SectionLabel";
import { loginUser } from "@/lib/api";
import { ROUTES } from "@/lib/routes";
import { SUMMIT_DATES_LABEL } from "@/data/siteConfig";

export default function LoginContent() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    if (!email.trim() || !password.trim()) {
      setError("Please enter your email and password.");
      return;
    }
    setSubmitting(true);
    const res = await loginUser(email.trim(), password);
    setSubmitting(false);
    if (!res.ok) {
      setError(res.error ?? "Unable to sign in. Please try again.");
      return;
    }
    router.push(ROUTES.dashboard);
  };

  return (
    <section aria-label="Sign in" className="relative flex min-h-[100svh] w-full items-center justify-center overflow-clip px-4 pb-16 pt-28">
      <SignupBackground>
        <LoginSky />
      </SignupBackground>

      <div className="relative z-10 grid w-full max-w-[1040px] grid-cols-1 items-center gap-10 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <SectionLabel>[ ATTENDEE PORTAL · {SUMMIT_DATES_LABEL} ]</SectionLabel>
          <h1 className="mt-4 font-satoshi text-[38px] font-bold leading-[1.08] text-white sm:text-[50px]">
            Sign in to E-Summit&apos;27
          </h1>
          <p className="mt-4 max-w-[440px] font-rubik text-[15.5px] leading-[1.68] text-white/70">
            Access your digital QR pass, view competition and workshop registrations, and track your on-campus accommodation allocation at IIT Roorkee.
          </p>
        </div>

        <div className="lg:col-span-6">
          <div className="rounded-[6px] border border-white/[0.14] bg-[rgba(5,10,31,0.82)] p-7 backdrop-blur-xl sm:p-9">
            <h2 className="font-satoshi text-[24px] font-bold text-white">Delegate Login</h2>
            <p className="mt-1 font-rubik text-[14px] text-white/60">
              Use the email you registered with for E-Summit&apos;27.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
              <div>
                <label htmlFor="login-email" className="mb-1.5 block font-geist-mono text-[11px] uppercase tracking-wider text-[#b3c7ff]">
                  Email Address
                </label>
                <input
                  id="login-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@iitr.ac.in"
                  className="w-full rounded-[4px] border border-white/15 bg-white/[0.04] px-3.5 py-3 font-satoshi text-[14.5px] text-white outline-none placeholder:text-white/40 focus:border-[#b3c7ff]"
                />
              </div>

              <div>
                <label htmlFor="login-password" className="mb-1.5 block font-geist-mono text-[11px] uppercase tracking-wider text-[#b3c7ff]">
                  Password
                </label>
                <input
                  id="login-password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full rounded-[4px] border border-white/15 bg-white/[0.04] px-3.5 py-3 font-satoshi text-[14.5px] text-white outline-none placeholder:text-white/40 focus:border-[#b3c7ff]"
                />
              </div>

              {error && (
                <p role="alert" className="rounded-[4px] border border-rose-400/35 bg-rose-500/10 px-3.5 py-2.5 font-rubik text-[13px] text-rose-200">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="mt-2 inline-flex h-[48px] w-full items-center justify-center gap-2 rounded-[4px] bg-[#1e74ff] font-satoshi text-[15px] font-semibold text-white transition-colors hover:bg-[#3a86ff] disabled:opacity-60"
              >
                {submitting ? "Signing in..." : "Enter Attendee Portal"}
                <ArrowRight className="size-4" />
              </button>
            </form>

            <p className="mt-6 text-center font-rubik text-[14px] text-white/60">
              New to E-Summit&apos;27?{" "}
              <Link href={ROUTES.signup} className="font-medium text-[#b3c7ff] hover:underline">
                Create an account
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
