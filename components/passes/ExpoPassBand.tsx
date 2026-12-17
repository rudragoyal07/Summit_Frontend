// Figma "Pass / Startup Expo" (389:884): wide exhibitor-pass band with included chips, crossed-out price, and SmartPay checkout gated behind a validated delegate login.
"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { buildSmartPayUrl, EXPO_PASS } from "@/data/passes";
import { passLoginHref, requireDelegateSession } from "@/lib/checkout";

export default function ExpoPassBand() {
  const router = useRouter();
  const [redirecting, setRedirecting] = useState(false);
  const { id, label, title, description, includes, price, originalPrice, priceUnit, ctaLabel, note, smartPayUrl } = EXPO_PASS;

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
      className="flex w-full flex-col items-start gap-[28px] overflow-clip rounded-[6px] border border-solid border-[rgba(255,255,255,0.12)] bg-[#090f26] px-[20px] py-[28px] sm:px-[40px] sm:py-[36px] lg:flex-row lg:items-center lg:gap-[48px]"
    >
      <div className="flex w-full min-w-0 flex-1 flex-col items-start gap-[12px]">
        <p className="font-geist-mono text-[11px] font-medium leading-[normal] tracking-[0.88px] text-[rgba(178,199,255,0.85)] whitespace-nowrap">{label}</p>
        <h2 id="expo-pass-title" className="font-rubik text-[26px] font-medium leading-[normal] text-white sm:text-[32px]">
          {title}
        </h2>
        <p className="w-full font-rubik text-[15px] font-normal leading-[1.55] text-[rgba(255,255,255,0.7)]">{description}</p>
        <ul className="flex w-full flex-wrap items-start gap-[8px]">
          {includes.map((item) => (
            <li
              key={item}
              className="rounded-[4px] border border-solid border-[rgba(255,255,255,0.14)] bg-[rgba(255,255,255,0.05)] px-[12px] py-[6px] font-rubik text-[13px] font-normal leading-[normal] text-[rgba(255,255,255,0.85)] whitespace-nowrap"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="flex w-full shrink-0 flex-col items-start gap-[14px] sm:max-w-[300px] lg:w-[300px]">
        <p className="flex flex-wrap items-baseline gap-x-[10px] leading-[normal] whitespace-nowrap">
          <span className="font-rubik text-[40px] font-medium text-white">{price}</span>
          {originalPrice && (
            <s className="font-rubik text-[20px] font-normal text-white/35">
              <span className="sr-only">was </span>
              {originalPrice}
            </s>
          )}
          <span className="font-rubik text-[14px] font-normal text-[rgba(255,255,255,0.5)]">{priceUnit}</span>
        </p>
        <button
          type="button"
          disabled={redirecting}
          onClick={() => void handleSelectExpo()}
          className="flex w-full items-center justify-center rounded-[4px] bg-white py-[14px] font-rubik text-[15px] font-medium leading-[normal] text-[#0a1440] transition-[background-color,box-shadow] duration-200 hover:bg-[#e6ecff] hover:shadow-[0px_0px_18.1px_0px_rgba(179,199,255,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b3c7ff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#090f26] disabled:opacity-65"
        >
          {redirecting ? "Redirecting to Payment..." : ctaLabel}
        </button>
        <p className="font-rubik text-[13px] font-normal leading-[normal] text-[rgba(255,255,255,0.5)]">{note}</p>
      </div>
    </article>
  );
}
