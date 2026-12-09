// Home sponsor strip (Figma 410:2176): auto-scrolling bordered logo row with edge fades + partners caption.
import Marquee from "@/components/ui/Marquee";
import SectionLabel from "@/components/ui/SectionLabel";
import SponsorLogoCell from "@/components/home/SponsorLogoCell";
import { HOME_SPONSORS } from "@/data/homeSponsors";

export default function SponsorStrip() {
  return (
    <section
      aria-label="Our partners"
      className="relative flex w-full flex-col items-center gap-[24px] px-[16px] py-[40px] sm:px-[24px] sm:py-[56px] min-[1440px]:h-[226px]"
    >
      <div className="relative w-full max-w-[1392px] overflow-clip border-y border-solid border-[rgba(255,255,255,0.1)]">
        <Marquee speed={30} pauseOnHover>
          {HOME_SPONSORS.map((name) => (
            <SponsorLogoCell key={name} name={name} />
          ))}
        </Marquee>
        <div aria-hidden="true" className="pointer-events-none absolute -top-px bottom-[-1px] left-0 w-[64px] bg-gradient-to-r from-[#000718] to-[rgba(0,7,24,0)] sm:w-[120px] lg:w-[200px]" />
        <div aria-hidden="true" className="pointer-events-none absolute -top-px bottom-[-1px] right-0 w-[64px] bg-gradient-to-l from-[#000718] to-[rgba(0,7,24,0)] sm:w-[120px] lg:w-[200px]" />
      </div>
      <SectionLabel>[ FORTIFIED BY OUR PARTNERS ]</SectionLabel>
    </section>
  );
}
