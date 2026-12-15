// Home sponsor strip: auto-scrolling bordered logo row with soft edge fades and understated caption.
import Marquee from "@/components/ui/Marquee";
import SponsorLogoCell from "@/components/home/SponsorLogoCell";
import { HOME_SPONSORS } from "@/data/homeSponsors";
import { getHomeSponsorLogos } from "@/lib/previousPartners";

// Enough cells to overflow the strip so the loop never shows a gap.
const MIN_CELLS = 7;

export default function SponsorStrip() {
  // Home_Spons_1, Home_Spons_2, … from public/images/sponsors; placeholder names until the first logo is added.
  const logos = getHomeSponsorLogos();
  const cells = logos.length
    ? Array.from({ length: Math.ceil(MIN_CELLS / logos.length) * logos.length }, (_, i) => ({
        key: `${logos[i % logos.length]}-${i}`,
        name: `Sponsor ${(i % logos.length) + 1}`,
        logoSrc: logos[i % logos.length],
      }))
    : HOME_SPONSORS.map((s) => ({ key: s.name, name: s.name, logoSrc: undefined }));

  return (
    <section
      aria-label="Our partners"
      className="relative flex w-full flex-col items-center gap-[20px] px-[16px] py-[40px] sm:px-[24px] sm:py-[52px]"
    >
      <div className="relative w-full max-w-[1392px] overflow-clip border-y border-solid border-white/[0.1]">
        <Marquee speed={32} pauseOnHover>
          {cells.map((c) => (
            <SponsorLogoCell key={c.key} name={c.name} logoSrc={c.logoSrc} />
          ))}
        </Marquee>
        <div aria-hidden="true" className="pointer-events-none absolute -top-px bottom-[-1px] left-0 w-[64px] bg-gradient-to-r from-[#000718] to-[rgba(0,7,24,0)] sm:w-[120px] lg:w-[200px]" />
        <div aria-hidden="true" className="pointer-events-none absolute -top-px bottom-[-1px] right-0 w-[64px] bg-gradient-to-l from-[#000718] to-[rgba(0,7,24,0)] sm:w-[120px] lg:w-[200px]" />
      </div>
      <p className="font-satoshi text-[13px] font-medium tracking-[0.06em] text-white/45">
        Backed by Industry Partners
      </p>
    </section>
  );
}
