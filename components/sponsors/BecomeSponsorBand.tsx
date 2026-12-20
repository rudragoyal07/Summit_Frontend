// Partner CTA band in matching architectural editorial style.
import { BECOME_SPONSOR_HREF } from "@/data/sponsors";

export default function BecomeSponsorBand() {
  return (
    <section
      aria-label="Become a sponsor"
      className="flex w-full flex-col items-start gap-[24px] overflow-clip rounded-[4px] border border-solid border-white/[0.15] bg-[#040a1d] px-[24px] py-[32px] sm:px-[44px] sm:py-[38px] lg:flex-row lg:items-center lg:justify-between"
    >
      <div className="flex flex-col gap-[8px] leading-[normal]">
        <p className="font-geist-mono text-[11px] uppercase tracking-[0.18em] text-[#b3c7ff]">
          Partnerships · E-Summit&apos;27
        </p>
        <h2 className="font-satoshi text-[26px] font-bold text-white sm:text-[32px] xl:whitespace-nowrap">
          Want to partner with E-Summit&apos;27?
        </h2>
        <p className="font-rubik text-[15px] font-normal text-white/65 xl:whitespace-nowrap">
          Put your brand in front of 15,000+ students, founders, and active investors across three days at IIT Roorkee.
        </p>
      </div>
      <a
        href={BECOME_SPONSOR_HREF}
        className="inline-flex h-[44px] shrink-0 items-center justify-center whitespace-nowrap rounded-[3px] bg-white px-[24px] font-satoshi text-[14.5px] font-semibold leading-[normal] text-[#040c24] transition-colors duration-200 hover:bg-[#dfe8ff] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b3c7ff]"
      >
        Become a Sponsor
      </a>
    </section>
  );
}
