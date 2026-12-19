// Passes page body: requires delegate login before viewing passes, then renders hero, 3 pass tiers (Premium centered), and Startup Expo.
"use client";

import { ArrowRight, Lock } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import ExpoPassBand from "@/components/passes/ExpoPassBand";
import PassCard from "@/components/passes/PassCard";
import PassesHero from "@/components/passes/PassesHero";
import Reveal from "@/components/ui/Reveal";
import { PASSES } from "@/data/passes";
import { getStoredSession } from "@/lib/api";
import { requireDelegateSession } from "@/lib/checkout";
import { ROUTES } from "@/lib/routes";

const LOGIN_FOR_PASSES_HREF = `${ROUTES.login}?next=${encodeURIComponent(ROUTES.passes)}`;

export default function PassesContent() {
  const router = useRouter();
  const [authState, setAuthState] = useState<"checking" | "authorized" | "redirecting">("checking");

  useEffect(() => {
    let active = true;

    const stored = getStoredSession();
    if (!stored?.token) {
      setAuthState("redirecting");
      router.replace(LOGIN_FOR_PASSES_HREF);
      return;
    }

    void requireDelegateSession().then((session) => {
      if (!active) return;
      if (!session) {
        setAuthState("redirecting");
        router.replace(LOGIN_FOR_PASSES_HREF);
        return;
      }
      setAuthState("authorized");
    });

    return () => {
      active = false;
    };
  }, [router]);

  if (authState !== "authorized") {
    return (
      <section aria-label="Passes access" className="relative flex min-h-[72svh] w-full items-center justify-center px-5 py-20">
        <div className="relative w-full max-w-[460px] overflow-hidden rounded-2xl border border-white/[0.13] bg-[#070e26] p-8 text-center shadow-[0_24px_70px_-20px_rgba(0,0,0,0.85)] sm:p-9">
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#6ea4ff]/65 to-transparent"
          />
          <div className="mx-auto flex size-13 items-center justify-center rounded-2xl border border-[#6ea4ff]/35 bg-[#1e74ff]/15 text-[#b3c7ff]">
            <Lock className="size-5" />
          </div>
          <p className="mt-5 font-geist-mono text-[11px] uppercase tracking-[0.16em] text-[#b3c7ff]">
            Delegate Access Required
          </p>
          <h1 className="mt-2 font-satoshi text-[24px] font-bold text-white sm:text-[26px]">
            {authState === "checking" ? "Verifying your session..." : "Sign in to view E-Summit’27 Passes"}
          </h1>
          <p className="mt-2.5 font-rubik text-[14px] leading-[1.65] text-white/65">
            {authState === "checking"
              ? "Please wait a moment while we check your delegate account."
              : "Log in with your registered email or E-Summit ID to unlock pass tiers and instant checkout."}
          </p>
          <Link
            href={LOGIN_FOR_PASSES_HREF}
            className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#1e74ff] px-5 font-satoshi text-[15px] font-semibold text-white transition-colors hover:bg-[#3a86ff]"
          >
            Continue to Sign In
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section aria-label="Passes" className="relative w-full pb-20 pt-10 lg:pt-14">
      <div className="relative mx-auto w-full max-w-[1320px] px-5 sm:px-8 xl:px-12">
        <PassesHero />

        <div className="mt-12 grid w-full grid-cols-1 items-stretch gap-6 lg:mt-16 lg:grid-cols-3 lg:gap-5 xl:gap-7">
          {PASSES.map((pass, i) => (
            <Reveal key={pass.id} delay={0.06 + i * 0.07} y={20} className="h-full w-full">
              <PassCard pass={pass} />
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.12} className="mt-10 lg:mt-12">
          <ExpoPassBand />
        </Reveal>
      </div>
    </section>
  );
}
