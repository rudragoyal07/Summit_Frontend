"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { trackEvent } from "@/lib/analytics";
import { buildSmartPayUrl, EXPO_PASS } from "@/data/passes";
import { passLoginHref, requireDelegateSession } from "@/lib/checkout";

export default function ExpoPassBand() {
  const router = useRouter();
  const [redirecting, setRedirecting] = useState(false);
  const { id, title, description, includes, price, originalPrice, priceUnit, ctaLabel, note, smartPayUrl } = EXPO_PASS;

  const handleSelectExpo = async () => {
    setRedirecting(true);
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
      className="grid w-full grid-cols-1 overflow-hidden rounded-[4px] border border-white/[0.13] bg-[#040a1d] lg:grid-cols-12"
    >
      <div className="p-6 sm:p-8 lg:col-span-8 lg:p-9">
        <h2
          id="expo-pass-title"
          className="font-satoshi text-[24px] font-bold tracking-[-0.015em] text-white sm:text-[28px]"
        >
          {title}
        </h2>
        <p className="mt-3 max-w-[640px] font-rubik text-[14.5px] leading-[1.65] text-white/65">
          {description}
        </p>

        <ul className="mt-6 grid grid-cols-1 gap-x-6 gap-y-2.5 border-t border-white/[0.1] pt-5 sm:grid-cols-2">
          {includes.map((item) => (
            <li key={item} className="flex items-start gap-2.5 font-rubik text-[13.5px] text-white/88">
              <span aria-hidden="true" className="font-geist-mono text-[12px] text-[#b3c7ff]">
                ✓
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-col justify-between border-t border-white/[0.1] bg-[#060e28] p-6 sm:p-8 lg:col-span-4 lg:border-l lg:border-t-0 lg:p-9">
        <div>
          <p className="font-geist-mono text-[10px] uppercase tracking-[0.18em] text-white/45">
            Exhibitor Fee
          </p>
          <p className="mt-3 flex flex-wrap items-baseline gap-x-2.5 gap-y-1 whitespace-nowrap tabular-nums">
            <span className="font-satoshi text-[36px] font-bold leading-none tracking-[-0.02em] text-white sm:text-[40px]">
              {price}
            </span>
            <s className="font-rubik text-[17px] text-white/35">
              <span className="sr-only">was </span>
              {originalPrice}
            </s>
            <span className="font-rubik text-[13px] text-white/48">{priceUnit}</span>
          </p>
        </div>

        <div className="mt-6">
          <button
            type="button"
            disabled={redirecting}
            onClick={() => void handleSelectExpo()}
            className="flex h-11 w-full items-center justify-center rounded-[3px] bg-white px-5 font-satoshi text-[14.5px] font-semibold text-[#040c24] transition-colors duration-150 hover:bg-[#dfe8ff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b3c7ff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#060e28] disabled:opacity-60"
          >
            {redirecting ? "Redirecting to Payment..." : ctaLabel}
          </button>
          <p className="mt-3 font-rubik text-[12px] leading-[1.5] text-white/45">{note}</p>
        </div>
      </div>
    </article>
  );
}
