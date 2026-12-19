import Reveal from "@/components/ui/Reveal";
import SplitText from "@/components/ui/SplitText";

export default function PassesHero() {
  return (
    <header className="flex w-full flex-col gap-5 border-b border-white/[0.12] pb-8 lg:flex-row lg:items-end lg:justify-between lg:pb-10">
      <div className="max-w-[580px]">
        <p className="font-geist-mono text-[11px] uppercase tracking-[0.2em] text-[#b3c7ff]/75">
          E-Summit&apos;27 · Passes
        </p>
        <h1 className="mt-2.5 font-satoshi text-[38px] font-bold leading-[1.06] tracking-[-0.025em] text-white sm:text-[50px] lg:text-[58px]">
          <SplitText text="Get your pass" onMount delay={0.08} />
        </h1>
      </div>

      <Reveal delay={0.2} className="max-w-[400px] lg:text-right">
        <p className="font-geist-mono text-[11px] uppercase tracking-[0.16em] text-white/55">
          29–31 January 2027 · IIT Roorkee
        </p>
        <p className="mt-2 font-rubik text-[14.5px] leading-[1.6] text-white/68">
          Three days of keynotes, workshops, competitions, and founder networking. Select the pass that fits your schedule.
        </p>
      </Reveal>
    </header>
  );
}
