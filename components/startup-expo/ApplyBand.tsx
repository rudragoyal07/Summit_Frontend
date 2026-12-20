// Startup Expo closing CTA band aligned to architectural obsidian editorial system.
import Link from "next/link";
import { ROUTES } from "@/lib/routes";

export default function ApplyBand() {
  return (
    <section aria-labelledby="expo-apply-title" className="px-[24px] sm:px-[32px] lg:px-[48px] xl:px-[80px]">
      <div className="flex flex-col items-start justify-between gap-[24px] overflow-clip rounded-[4px] border border-solid border-white/[0.15] bg-[#040a1d] px-[24px] py-[32px] sm:px-[44px] sm:py-[40px] lg:flex-row lg:items-center">
        <div className="flex min-w-0 flex-col items-start gap-[8px] leading-[normal]">
          <p className="font-geist-mono text-[11px] uppercase tracking-[0.18em] text-[#b3c7ff]">
            Startup Expo · 29–31 Jan 2027
          </p>
          <h2 id="expo-apply-title" className="font-satoshi text-[26px] font-bold text-white sm:text-[32px]">
            Exhibit at Startup Expo&nbsp;&rsquo;27
          </h2>
          <p className="font-rubik text-[15px] font-normal leading-relaxed text-white/65">
            Bring your team to IIT Roorkee on 29&ndash;31 January. Claim a 3-day showcase stall and pitch directly to 50+ investors.
          </p>
        </div>
        <div className="flex w-full shrink-0 flex-col gap-2.5 sm:w-auto sm:flex-row">
          <Link
            href={ROUTES.passes}
            className="flex h-[44px] w-full items-center justify-center whitespace-nowrap rounded-[3px] bg-white px-[24px] font-satoshi text-[14.5px] font-semibold leading-[normal] text-[#040c24] transition-colors duration-200 hover:bg-[#dfe8ff] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b3c7ff] sm:w-auto"
          >
            Get Exhibitor Pass
          </Link>
          <Link
            href={ROUTES.signup}
            className="flex h-[44px] w-full items-center justify-center whitespace-nowrap rounded-[3px] border border-white/[0.2] bg-transparent px-[22px] font-satoshi text-[14.5px] font-medium leading-[normal] text-white transition-colors duration-200 hover:border-[#b3c7ff]/60 hover:bg-white/[0.04] sm:w-auto"
          >
            Register Startup
          </Link>
        </div>
      </div>
    </section>
  );
}
