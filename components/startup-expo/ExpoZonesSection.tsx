// Four themed Startup Expo floor zones in a clean 2x2 architectural grid.
import Reveal from "@/components/ui/Reveal";
import SectionLabel from "@/components/ui/SectionLabel";
import SplitText from "@/components/ui/SplitText";
import { expoZones } from "@/data/startupExpo";

export default function ExpoZonesSection() {
  return (
    <section aria-labelledby="expo-zones-heading" className="px-[24px] sm:px-[32px] lg:px-[48px] xl:px-[80px]">
      <div className="flex items-center gap-4">
        <SectionLabel>[ INNOVATION FLOOR ARCHITECTURE ]</SectionLabel>
        <span aria-hidden="true" className="h-px flex-1 bg-white/[0.12]" />
      </div>

      <h2 id="expo-zones-heading" className="mt-4 font-satoshi text-[32px] font-bold text-white sm:text-[44px]">
        <SplitText text="Four Exhibition Zones" />
      </h2>
      <p className="mt-2 max-w-[620px] font-rubik text-[15px] leading-[1.6] text-white/65">
        Curated stalls across IIT Roorkee&apos;s Expo Grounds—organized by sector so founders, investors, and students can navigate directly to their area of focus.
      </p>

      <div className="mt-8 grid grid-cols-1 overflow-hidden rounded-[6px] border border-white/[0.12] bg-[#060d24] md:grid-cols-2">
        {expoZones.map((zone, idx) => (
          <Reveal
            key={zone.code}
            delay={idx * 0.06}
            className="flex flex-col justify-between gap-6 border-b border-white/[0.12] p-6 sm:p-8 md:odd:border-r md:[&:nth-last-child(-n+2)]:border-b-0 [&:last-child]:border-b-0"
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="font-geist-mono text-[11px] uppercase tracking-[0.16em] text-[#b3c7ff]">
                  {zone.code}
                </span>
                <span className="font-geist-mono text-[11px] text-white/55">{zone.stalls}</span>
              </div>
              <h3 className="mt-3 font-satoshi text-[24px] font-bold text-white">{zone.name}</h3>
              <p className="mt-2 font-rubik text-[14.5px] leading-[1.65] text-white/70">{zone.description}</p>
            </div>

            <p className="border-t border-white/[0.1] pt-3.5 font-geist-mono text-[11px] uppercase tracking-[0.14em] text-[#b3c7ff]/90">
              {zone.highlight}
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
