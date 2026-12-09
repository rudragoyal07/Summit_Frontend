// Sponsors page body (Figma 373:317, y 104–2068): hero, title sponsors, logo tiers and the become-a-sponsor band.
import BecomeSponsorBand from "@/components/sponsors/BecomeSponsorBand";
import SponsorTierSection from "@/components/sponsors/SponsorTierSection";
import SponsorsHero from "@/components/sponsors/SponsorsHero";
import TitleSponsorBlock from "@/components/sponsors/TitleSponsorBlock";
import { SPONSOR_TIERS, TITLE_SPONSORS } from "@/data/sponsors";
import Reveal from "@/components/ui/Reveal";

export default function SponsorsContent() {
  return (
    <div className="relative mx-auto flex w-full max-w-[1440px] flex-col px-[20px] pt-[40px] sm:px-[40px] md:pt-[80px] lg:px-[80px] lg:pt-[142px] min-[1440px]:h-[1964px]">
      <SponsorsHero />

      <SponsorTierSection label="[ TITLE SPONSORS ]" className="mt-[56px] lg:mt-[88px]">
        <div className="grid w-full grid-cols-1 gap-[24px] lg:grid-cols-2">
          {TITLE_SPONSORS.map((sponsor, i) => (
            <Reveal key={sponsor.name} delay={i * 0.12} y={40}>
              <TitleSponsorBlock {...sponsor} />
            </Reveal>
          ))}
        </div>
      </SponsorTierSection>

      {SPONSOR_TIERS.map((tier, i) => (
        <SponsorTierSection
          key={tier.id}
          label={tier.label}
          sponsors={tier.sponsors}
          className={i === 0 ? "mt-[72px] lg:mt-[144px]" : "mt-[56px] lg:mt-[72px]"}
        />
      ))}

      <Reveal className="mt-[56px] lg:mt-[72px]">
        <BecomeSponsorBand />
      </Reveal>
    </div>
  );
}
