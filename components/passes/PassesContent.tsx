// Passes page body: requires delegate login before viewing passes, then renders hero, 3 pass tiers, Accommodation, and Startup Expo.
"use client";

import { Lock } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import AccommodationBand from "@/components/passes/AccommodationBand";
import ExpoPassBand from "@/components/passes/ExpoPassBand";
import PassCard from "@/components/passes/PassCard";
import PassesDecorArt from "@/components/passes/PassesDecorArt";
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
      <section aria-label="Passes access" className="relative flex min-h-[70svh] w-full items-center justify-center px-5 py-20">
        <div className="w-full max-w-[460px] rounded-[8px] border border-white/[0.14] bg-[rgba(5,10,31,0.85)] p-8 text-center">
          <div className="mx-auto flex size-12 items-center justify-center rounded-full border border-[#b3c7ff]/35 bg-[#1e74ff]/15 text-[#b3c7ff]">
            <Lock className="size-5" />
          </div>
          <p className="mt-4 font-geist-mono text-[11px] uppercase tracking-[0.16em] text-[#b3c7ff]">
            Delegate Access Required
          </p>
          <h1 className="mt-2 font-satoshi text-[24px] font-bold text-white">
            {authState === "checking" ? "Verifying your session..." : "Sign in to view E-Summit’27 Passes"}
          </h1>
          <p className="mt-2 font-rubik text-[14px] leading-[1.6] text-white/65">
            {authState === "checking"
              ? "Please wait a moment while we check your delegate account."
              : "Log in with your registered email or E-Summit ID to unlock pass tiers and checkout."}
          </p>
          <Link
            href={LOGIN_FOR_PASSES_HREF}
            className="mt-6 inline-flex h-[46px] w-full items-center justify-center rounded-[4px] bg-[#1e74ff] px-5 font-satoshi text-[15px] font-semibold text-white transition-colors hover:bg-[#3a86ff]"
          >
            Continue to Sign In
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section aria-label="Passes" className="relative w-full pb-[40px] pt-[36px] lg:pt-[52px]">
      <PassesDecorArt />

      <div className="relative mx-auto w-full max-w-[1440px] px-[20px] sm:px-[36px] lg:px-[80px]">
        <PassesHero />

        <div className="mt-[44px] grid w-full grid-cols-1 items-stretch gap-[24px] lg:grid-cols-3">
          {PASSES.map((pass, i) => (
            <Reveal key={pass.id} delay={0.08 + i * 0.08} y={24} className="h-full w-full">
              <PassCard pass={pass} />
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-[36px]">
          <AccommodationBand />
        </Reveal>

        <Reveal className="mt-[32px]">
          <ExpoPassBand />
        </Reveal>
      </div>
    </section>
  );
}
