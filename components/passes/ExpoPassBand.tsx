// Figma "Pass / Startup Expo" (389:884): wide exhibitor-pass band with included chips, price and apply CTA.
import Link from "next/link";
import { EXPO_PASS, passSignupHref } from "@/data/passes";

export default function ExpoPassBand() {
  const { id, label, title, description, includes, price, originalPrice, priceUnit, ctaLabel, note } = EXPO_PASS;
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
        <p className="flex flex-wrap items-baseline gap-x-2 gap-y-1 whitespace-nowrap leading-[normal]">
          <span className="font-rubik text-[34px] font-medium text-white sm:text-[36px]">{price}</span>
          <s className="font-rubik text-[20px] text-white/50">
            <span className="sr-only">was </span>
            {originalPrice}
          </s>
          <span className="font-rubik text-[14px] font-normal text-[rgba(255,255,255,0.5)]">{priceUnit}</span>
        </p>
        <Link
          href={passSignupHref(id)}
          className="flex w-full items-center justify-center rounded-[4px] bg-white py-[14px] font-rubik text-[15px] font-medium leading-[normal] text-[#0a1440] transition-[background-color,box-shadow] duration-200 hover:bg-[#e6ecff] hover:shadow-[0px_0px_18.1px_0px_rgba(179,199,255,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b3c7ff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#090f26]"
        >
          {ctaLabel}
        </Link>
        <p className="font-rubik text-[13px] font-normal leading-[normal] text-[rgba(255,255,255,0.5)]">{note}</p>
      </div>
    </article>
  );
}
