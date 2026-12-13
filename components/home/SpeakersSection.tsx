// Home "Speakers" region (Figma 410:2210 → 410:2262): title, "Our Recent Past Guests" heading, keynote banner + tilted cards, past-guests marquee.
import type { CSSProperties } from "react";
import SpeakerBanner, { BANNER_REVEAL_SECONDS } from "@/components/home/SpeakerBanner";
import SpeakerCard from "@/components/home/SpeakerCard";
import PastGuestsStrip from "@/components/home/PastGuestsStrip";
import { KEYNOTE_SPEAKER, SIDE_SPEAKERS, SPEAKER_SPARKLES } from "@/data/speakers";
import { cn } from "@/lib/cn";
import SplitText from "@/components/ui/SplitText";

/** Figma positions of the two rotated card boxes inside the 1440-wide speakers area. */
const CARD_POSITIONS = ["md:left-[150px] md:top-[346.55px]", "md:left-[906.8px] md:top-[335.55px]"];

export default function SpeakersSection() {
  const [leftSpeaker, rightSpeaker] = SIDE_SPEAKERS;
  return (
    <section id="speakers" aria-labelledby="speakers-title" className="relative mt-[40px] w-full scroll-mt-[100px] overflow-x-clip lg:mt-[64px] min-[1440px]:h-[1465px]">
      <div className="relative mx-auto w-full max-w-[1440px] min-[1440px]:h-full">
        <h2
          id="speakers-title"
          className="whitespace-nowrap px-5 font-satoshi text-[40px] font-bold leading-[normal] text-white md:px-10 md:text-[48px] min-[1440px]:absolute min-[1440px]:left-[80px] min-[1440px]:top-0 min-[1440px]:px-0 min-[1440px]:text-[56px]"
        >
          <SplitText text="Speakers" />
        </h2>

        {/* Figma y 2357 overlaps the top of the speakers area (y 2365) — kept as designed. */}
        <p className="mt-6 px-5 text-center font-satoshi text-[28px] font-bold leading-[normal] text-white [text-box-edge:cap_alphabetic] [text-box-trim:trim-both] md:text-[34px] min-[1440px]:absolute min-[1440px]:left-1/2 min-[1440px]:top-[122px] min-[1440px]:mt-0 min-[1440px]:-translate-x-1/2 min-[1440px]:whitespace-nowrap min-[1440px]:px-0 min-[1440px]:text-[40px]">
          Our Recent{" "}
          <span className="bg-gradient-to-r from-[#3c63e6] via-[#8fa8ff] via-[55%] to-[#5b7cff] bg-clip-text text-transparent">Past Guests</span>
        </p>

        {/* Speakers area 410:2212. Mobile: banner, then the two cards in a row. md+: the 1440px Figma stage, zoomed to fit below 1440. */}
        <div
          className={cn(
            "relative mt-10 flex flex-col items-center px-4",
            "md:mx-auto md:mt-8 md:block md:h-[960px] md:w-[1440px] md:px-0 md:[zoom:0.5333] lg:[zoom:0.7111] xl:[zoom:0.8889]",
            "min-[1440px]:absolute min-[1440px]:left-0 min-[1440px]:top-[130px] min-[1440px]:mt-0 min-[1440px]:h-[1180px] min-[1440px]:[zoom:1]",
          )}
        >
          <div className="order-2 mt-6 flex w-full justify-center gap-2 sm:gap-6 md:contents">
            {[leftSpeaker, rightSpeaker].map((speaker, i) => (
              <SpeakerCard
                key={i}
                speaker={speaker}
                delay={BANNER_REVEAL_SECONDS + 0.25 * i}
                className={cn("shrink-0 [zoom:0.4] min-[400px]:[zoom:0.42] sm:[zoom:0.6] md:absolute md:[zoom:1]", CARD_POSITIONS[i])}
              />
            ))}
          </div>

          <SpeakerBanner
            speaker={KEYNOTE_SPEAKER}
            className="order-1 aspect-[520/860] w-full max-w-[520px] md:absolute md:left-[460px] md:top-[74px] md:h-[860px] md:w-[520px] md:max-w-none"
          />

          {SPEAKER_SPARKLES.map((s, i) => (
            <span
              key={i}
              aria-hidden="true"
              className="pointer-events-none absolute hidden sparkle-rise md:block"
              style={{
                left: s.x, top: s.y, width: s.size, height: s.size,
                animationDelay: `-${(i * 7) % 13}s`,
                "--float-duration": `${11 + (i % 5)}s`,
                "--twinkle-duration": `${3 + (i % 4)}s`,
              } as CSSProperties}
            >
              <span className="block size-full rounded-full bg-[#d9e6ff] shadow-[0_0_10px_2px_rgba(153,191,255,0.9)] motion-safe:animate-twinkle" />
            </span>
          ))}
        </div>
      </div>

      {/* Past guests strip 410:2262 at section y 1134 (page y 3369), full-bleed. */}
      <PastGuestsStrip className="mt-12 md:mt-6 min-[1440px]:absolute min-[1440px]:left-0 min-[1440px]:top-[1134px] min-[1440px]:mt-0" />
    </section>
  );
}
