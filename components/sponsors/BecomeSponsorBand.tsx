// "Want to partner with E-Summit'27?" call-to-action band with the white "Become a sponsor" button (Figma 373:474).
import { BECOME_SPONSOR_HREF } from "@/data/sponsors";

const BAND_GRADIENT =
  "linear-gradient(170.10270972792472deg, rgba(0, 66, 168, 0.76) 14.222%, rgba(0, 97, 253, 0.76) 53.384%, rgba(125, 173, 255, 0.76) 85.774%), linear-gradient(90deg, rgb(31, 56, 158) 0%, rgb(13, 23, 69) 100%)";

export default function BecomeSponsorBand() {
  return (
    <section
      aria-label="Become a sponsor"
      className="flex w-full flex-col items-start gap-[24px] overflow-clip rounded-[6px] border border-solid border-[rgba(178,199,255,0.35)] px-[24px] py-[32px] sm:px-[48px] sm:py-[40px] lg:flex-row lg:items-center lg:justify-between min-[1440px]:h-[155px]"
      style={{ backgroundImage: BAND_GRADIENT }}
    >
      <div className="flex flex-col gap-[8px] leading-[normal]">
        <h2 className="font-satoshi text-[26px] font-bold text-white sm:text-[32px] xl:whitespace-nowrap">
          Want to partner with E-Summit&apos;27?
        </h2>
        <p className="font-satoshi text-[16px] font-normal text-[rgba(255,255,255,0.7)] xl:whitespace-nowrap">
          Put your brand in front of students, founders and investors across three days.
        </p>
      </div>
      <a
        href={BECOME_SPONSOR_HREF}
        className="inline-flex shrink-0 items-center overflow-clip whitespace-nowrap rounded-[6px] bg-white px-[24px] py-[14px] font-satoshi text-[15px] font-bold leading-[normal] text-[#0a1440] transition-[background-color,box-shadow,transform] duration-200 hover:bg-[#e8eeff] hover:shadow-[0px_0px_18.1px_0px_rgba(255,255,255,0.35)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b3c7ff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a1440]"
      >
        Become a sponsor
      </a>
    </section>
  );
}
