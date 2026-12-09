// Workshops hero: mono label, "Workshops" title and intro paragraph (Figma 385:389–385:391).
import SectionLabel from "@/components/ui/SectionLabel";
import SplitText from "@/components/ui/SplitText";
import Reveal from "@/components/ui/Reveal";

export default function WorkshopsHero() {
  return (
    <header className="w-full">
      <SectionLabel className="h-[16px]">[ HANDS-ON · 3 DAYS ]</SectionLabel>
      <div className="mt-[8px] flex flex-col gap-[16px] lg:flex-row lg:items-start lg:justify-between lg:gap-[40px] min-[1440px]:h-[97px]">
        <h1
          id="workshops-title"
          className="font-satoshi text-[48px] font-bold leading-[normal] text-white sm:text-[60px] lg:text-[72px] lg:whitespace-nowrap"
        >
          <SplitText text="Workshops" onMount delay={0.15} />
        </h1>
        <Reveal delay={0.45} className="w-full max-w-[460px] lg:mt-[22px] lg:shrink-0">
        <p className="w-full max-w-[460px] font-rubik text-[15px] font-normal leading-[1.55] text-[rgba(255,255,255,0.7)] sm:text-[17px]">
          Learn directly from founders, operators and investors. Small rooms, real problems, and something you can take home.
        </p>
        </Reveal>
      </div>
    </header>
  );
}
