// Sponsors page intro: "[ E-SUMMIT'27 · PARTNERS ]" label, "Our Sponsors" title and intro copy (Figma 373:363–365).
import SectionLabel from "@/components/ui/SectionLabel";
import SplitText from "@/components/ui/SplitText";
import Reveal from "@/components/ui/Reveal";

export default function SponsorsHero() {
  return (
    <header className="flex w-full flex-col gap-[20px] lg:flex-row lg:items-start lg:justify-between lg:gap-[40px]">
      <div className="flex flex-col gap-[8px]">
        <SectionLabel>[ E-SUMMIT&apos;27 · PARTNERS ]</SectionLabel>
        <h1 className="font-satoshi text-[44px] font-bold leading-[normal] text-white sm:text-[56px] lg:whitespace-nowrap lg:text-[72px]">
          <SplitText text="Our Sponsors" onMount delay={0.15} />
        </h1>
      </div>
      <Reveal delay={0.45} className="w-full max-w-[460px] lg:mt-[40px] lg:w-[460px] lg:shrink-0">
      <p className="w-full max-w-[460px] font-rubik text-[16px] font-normal leading-[1.55] text-[rgba(255,255,255,0.7)] sm:text-[17px] lg:w-[460px]">
        The organisations helping us build the citadels of tomorrow. E-Summit&apos;27 would not be possible without them.
      </p>
      </Reveal>
    </header>
  );
}
