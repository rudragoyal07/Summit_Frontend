import { CalendarDays, MapPin } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SplitText from "@/components/ui/SplitText";

export default function PassesHero() {
  return (
    <div className="relative mx-auto flex w-full max-w-[680px] flex-col items-center text-center">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-14 left-1/2 h-[220px] w-[min(640px,95vw)] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(30,116,255,0.22)_0%,rgba(8,18,52,0)_72%)]"
      />

      <Reveal delay={0.05}>
        <div className="inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1 rounded-full border border-white/[0.12] bg-[#09122e] px-4 py-1.5 font-geist-mono text-[11px] uppercase tracking-[0.14em] text-[#b3c7ff]">
          <span className="inline-flex items-center gap-1.5">
            <CalendarDays className="size-3.5 text-[#6ea4ff]" />
            29–31 Jan 2027
          </span>
          <span className="text-white/25">·</span>
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="size-3.5 text-[#6ea4ff]" />
            IIT Roorkee
          </span>
        </div>
      </Reveal>

      <h1 className="mt-5 font-satoshi text-[42px] font-bold leading-[1.06] tracking-[-0.025em] text-white sm:text-[56px] lg:text-[64px]">
        <SplitText text="Get your pass" onMount delay={0.12} />
      </h1>

      <Reveal delay={0.35} className="w-full">
        <p className="mx-auto mt-4 max-w-[540px] font-rubik text-[15px] font-normal leading-[1.65] text-white/68 sm:text-[17px]">
          Three days of keynotes, curated workshops, flagship competitions, and founder networking at E-Summit&apos;27. Choose the pass built for your summit experience.
        </p>
      </Reveal>
    </div>
  );
}
