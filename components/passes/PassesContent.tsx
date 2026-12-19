"use client";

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
      <section aria-label="Passes access" className="relative flex min-h-[70svh] w-full items-center justify-center px-5 py-20">
        <div className="w-full max-w-[440px] rounded-[4px] border border-white/[0.14] bg-[#040a1d] p-8 sm:p-9">
          <p className="font-geist-mono text-[10.5px] uppercase tracking-[0.18em] text-[#b3c7ff]/80">
            Delegate Access Required
          </p>
          <h1 className="mt-2.5 font-satoshi text-[24px] font-bold text-white">
            {authState === "checking" ? "Verifying your session..." : "Sign in to view Passes"}
          </h1>
          <p className="mt-2 font-rubik text-[14px] leading-[1.6] text-white/62">
            {authState === "checking"
              ? "Checking your delegate account."
              : "Log in with your registered email or E-Summit ID to view pass tiers and proceed to checkout."}
          </p>
          <Link
            href={LOGIN_FOR_PASSES_HREF}
            className="mt-6 inline-flex h-11 w-full items-center justify-center rounded-[3px] bg-white px-5 font-satoshi text-[14.5px] font-semibold text-[#040c24] transition-colors hover:bg-[#dfe8ff]"
          >
            Continue to Sign In
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section aria-label="Passes" className="relative w-full pb-20 pt-10 lg:pt-14">
      <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8 xl:px-10">
        <PassesHero />

        {/* Unified 3-column architectural pricing table */}
        <Reveal delay={0.08} y={16} className="mt-10 lg:mt-12">
          <div className="grid w-full grid-cols-1 divide-y divide-white/[0.12] overflow-hidden rounded-[4px] border border-white/[0.14] lg:grid-cols-3 lg:divide-x lg:divide-y-0">
            {PASSES.map((pass, i) => (
              <PassCard key={pass.id} pass={pass} index={i} />
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.14} y={16} className="mt-8 lg:mt-10">
          <ExpoPassBand />
        </Reveal>
      </div>
    </section>
  );
}
