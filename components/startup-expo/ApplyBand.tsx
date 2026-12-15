// Startup Expo "Apply band" (Figma 396:1140): gradient call-to-action strip linking to stall applications.
import Link from "next/link";
import { ROUTES } from "@/lib/routes";

export default function ApplyBand() {
  return (
    <section aria-labelledby="expo-apply-title" className="px-[24px] sm:px-[32px] lg:px-[48px] xl:px-[80px]">
      <div className="flex flex-col items-start gap-[24px] overflow-clip rounded-[6px] border border-solid border-[rgba(178,199,255,0.35)] bg-gradient-to-r from-[#1f389e] to-[#0d1745] px-[24px] py-[32px] sm:px-[48px] sm:py-[40px] lg:flex-row lg:items-center lg:justify-between">
        <div className="flex min-w-0 flex-col items-start gap-[8px] leading-[normal]">
          <h2 id="expo-apply-title" className="font-rubik text-[26px] font-medium text-white sm:text-[32px]">
            Exhibit at Startup Expo&nbsp;&rsquo;27
          </h2>
          <p className="font-rubik text-[16px] font-normal leading-relaxed text-[rgba(255,255,255,0.7)]">
            Bring your team to IIT Roorkee on 29&ndash;31 January. Have your pitch deck ready for investor review.
          </p>
        </div>
        <Link
          href={ROUTES.signup}
          className="flex w-full shrink-0 items-center justify-center overflow-clip sm:w-auto whitespace-nowrap rounded-[4px] bg-white px-[24px] py-[14px] font-rubik text-[15px] font-medium leading-[normal] text-[#0a1440] transition-[background-color,box-shadow,transform] duration-200 hover:bg-[#e6edff] hover:shadow-[0px_0px_18.1px_0px_rgba(178,199,255,0.45)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#1f389e]"
        >
          Apply for a stall
        </Link>
      </div>
    </section>
  );
}
