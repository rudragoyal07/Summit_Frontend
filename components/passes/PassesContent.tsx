// Passes page body: hero, 3 pass tier cards, On-Campus Accommodation band, Startup Expo Exhibitor band.
// Group passes / group discounts are completely removed.
import AccommodationBand from "@/components/passes/AccommodationBand";
import ExpoPassBand from "@/components/passes/ExpoPassBand";
import PassCard from "@/components/passes/PassCard";
import PassesDecorArt from "@/components/passes/PassesDecorArt";
import PassesHero from "@/components/passes/PassesHero";
import Reveal from "@/components/ui/Reveal";
import { PASSES } from "@/data/passes";

export default function PassesContent() {
  return (
    <section aria-label="Passes" className="relative w-full pb-[40px] pt-[36px] lg:pt-[52px]">
      <PassesDecorArt />

      <div className="relative mx-auto w-full max-w-[1440px] px-[20px] sm:px-[36px] lg:px-[80px]">
        <PassesHero />

        <div className="mt-[44px] grid w-full grid-cols-1 items-stretch gap-[24px] lg:grid-cols-3">
          {PASSES.map((pass, i) => (
            <Reveal key={pass.id} delay={0.18 + i * 0.1} y={36} className="h-full w-full">
              <PassCard pass={pass} />
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-[36px]">
          <AccommodationBand />
        </Reveal>

        <Reveal className="mt-[32px]">
          <ExpoPassBand />
        </Reveal>
      </div>
    </section>
  );
}
