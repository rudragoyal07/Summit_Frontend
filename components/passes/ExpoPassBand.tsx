"use client";

import { ArrowRight, Building2, Check } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { buildSmartPayUrl, EXPO_PASS } from "@/data/passes";
import { passLoginHref, requireDelegateSession } from "@/lib/checkout";

export default function ExpoPassBand() {
  const router = useRouter();
  const [redirecting, setRedirecting] = useState(false);
  const { id, title, description, includes, price, originalPrice, priceUnit, ctaLabel, note, smartPayUrl } = EXPO_PASS;

  const handleSelectExpo = async () => {
    setRedirecting(true);
    // Signed-in delegates only: anyone else logs in first and returns straight to this pass.
    const session = await requireDelegateSession();
    if (!session) {
      setRedirecting(false);
      router.push(passLoginHref(id));
      return;
    }
    window.location.href = buildSmartPayUrl(smartPayUrl, session.user);
  };

  return (
    <article
      aria-labelledby="expo-pass-title"
      className="relative overflow-hidden rounded-2xl border border-white/[0.12] bg-gradient-to-br from-[#0a1333] via-[#070e25] to-[#060b1e] shadow-[0_18px_50px_-20px_rgba(0,0,0,0.8)]"
    >
      <div
        aria-hidden="true"
        className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#6ea4ff]/55 to-transparent"
      />

      <div className="relative flex w-full flex-col gap-8 p-6 sm:p-9 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
        <div className="flex min-w-0 flex-1 flex-col items-start">
          <div className="flex items-center gap-3">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-[#6ea4ff]/30 bg-[#1e74ff]/15 text-[#b3c7ff]">
              <Building2 className="size-5" />
            </span>
            <h2
              id="expo-pass-title"
              className="font-satoshi text-[24px] font-bold tracking-[-0.015em] text-white sm:text-[30px]"
            >
              {title}
            </h2>
          </div>

          <p className="mt-4 max-w-[680px] font-rubik text-[15px] leading-[1.65] text-white/68">
            {description}
          </p>

          <ul className="mt-6 grid w-full max-w-[680px] grid-cols-1 gap-3 sm:grid-cols-2">
            {includes.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2.5 rounded-xl border border-white/[0.08] bg-white/[0.03] px-3.5 py-2.5 font-rubik text-[13.5px] text-white/88"
              >
                <span className="flex size-5 shrink-0 items-center justify-center rounded-full border border-[#6ea4ff]/35 bg-[#1e74ff]/20 text-[#b3c7ff]">
                  <Check className="size-3" strokeWidth={2.75} />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex w-full shrink-0 flex-col items-start rounded-xl border border-white/[0.09] bg-white/[0.025] p-5 sm:max-w-[330px] sm:p-6 lg:w-[320px]">
          <p className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1 whitespace-nowrap tabular-nums">
            <span className="font-satoshi text-[36px] font-bold leading-none tracking-[-0.02em] text-white sm:text-[40px]">
              {price}
            </span>
            <s className="font-rubik text-[19px] text-white/38">
              <span className="sr-only">was </span>
              {originalPrice}
            </s>
            <span className="font-rubik text-[13.5px] font-normal text-white/50">{priceUnit}</span>
          </p>

          <button
            type="button"
            disabled={redirecting}
            onClick={() => void handleSelectExpo()}
            className="mt-5 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-white px-5 font-satoshi text-[15px] font-bold text-[#071133] transition-[background-color,box-shadow] duration-200 hover:bg-[#e8efff] hover:shadow-[0_10px_28px_rgba(179,199,255,0.34)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b3c7ff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#070e25] disabled:opacity-65"
          >
            <span>{redirecting ? "Redirecting to Payment..." : ctaLabel}</span>
            {!redirecting && <ArrowRight className="size-4" />}
          </button>

          <p className="mt-3.5 font-rubik text-[12.5px] leading-[1.5] text-white/50">{note}</p>
        </div>
      </div>
    </article>
  );
}
