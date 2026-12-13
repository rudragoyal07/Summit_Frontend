// Figma "Hero" (389:654): passes page label, title and intro copy.
import SplitText from "@/components/ui/SplitText";
import Reveal from "@/components/ui/Reveal";

export default function PassesHero() {
  return (
    <div className="mx-auto flex w-full max-w-[560px] flex-col items-center gap-[12px] px-[20px] text-center sm:gap-[16px] sm:px-0">
      <p className="whitespace-nowrap font-satoshi text-[13px] font-medium uppercase tracking-[0.18em] text-[#b3c7ff]/80">E-Summit&apos;27 Passes</p>
      <h1 className="font-satoshi text-[44px] font-bold leading-[normal] text-white sm:text-[56px] lg:text-[64px]"><SplitText text="Get your pass" onMount delay={0.15} /></h1>
      <Reveal delay={0.45} className="w-full">
      <p className="w-full font-rubik text-[15px] font-normal leading-[1.55] text-[rgba(255,255,255,0.7)] sm:text-[17px]">
        Three days of talks, workshops, competitions and networking at IIT Roorkee, 29–31 January 2027. Pick the pass that fits you.
      </p>
      </Reveal>
    </div>
  );
}
