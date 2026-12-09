// Passes page body (Figma 389:632, y 104 → footer): hero, pass cards, Startup Expo band, help strip, side artwork.
import ExpoPassBand from "@/components/passes/ExpoPassBand";
import PassCard from "@/components/passes/PassCard";
import PassesDecorArt from "@/components/passes/PassesDecorArt";
import PassesHelpStrip from "@/components/passes/PassesHelpStrip";
import PassesHero from "@/components/passes/PassesHero";
import { PASSES } from "@/data/passes";
import Reveal from "@/components/ui/Reveal";

export default function PassesContent() {
  return (
    <section aria-label="Passes" className="relative w-full pt-[40px] lg:pt-[56px] min-[1440px]:h-[1461px] min-[1440px]:pt-[66px]">
      <PassesDecorArt />

      <div className="relative mx-auto w-full max-w-[1440px] px-[16px] sm:px-[32px] min-[1440px]:px-[80px]">
        <PassesHero />

        <div className="mx-auto mt-[40px] grid w-full max-w-[410px] grid-cols-1 items-start gap-[24px] lg:mt-[48px] lg:max-w-none lg:grid-cols-2 xl:grid-cols-3 min-[1440px]:mx-0 min-[1440px]:mt-[54px] min-[1440px]:w-[1278px] min-[1440px]:grid-cols-[repeat(3,410px)]">
          {PASSES.map((pass, i) => (
            <Reveal
              key={pass.id}
              delay={0.35 + i * 0.12}
              y={44}
              className={i === PASSES.length - 1 ? "w-full lg:col-span-2 lg:mx-auto lg:max-w-[calc(50%-12px)] xl:col-span-1 xl:max-w-none" : "w-full"}
            >
              <PassCard pass={pass} />
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-[32px] min-[1440px]:mt-[38px]">
          <ExpoPassBand />
        </Reveal>

        <Reveal className="mt-[40px] min-[1440px]:mt-[56px]">
          <PassesHelpStrip />
        </Reveal>
      </div>
    </section>
  );
}
