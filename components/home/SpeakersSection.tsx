// Home "Speakers" region (Figma 410:2210 → 410:2262): title, "Our Recent Past Guests" heading, keynote banner + tilted cards (md+), crisp editorial layout on mobile, past-guests marquee.
import Image from "next/image";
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
        <p className="mt-5 px-5 text-center font-satoshi text-[26px] font-bold leading-[normal] text-white [text-box-edge:cap_alphabetic] [text-box-trim:trim-both] sm:text-[30px] md:mt-6 md:text-[34px] min-[1440px]:absolute min-[1440px]:left-1/2 min-[1440px]:top-[122px] min-[1440px]:mt-0 min-[1440px]:-translate-x-1/2 min-[1440px]:whitespace-nowrap min-[1440px]:px-0 min-[1440px]:text-[40px]">
          Our Recent{" "}
          <span className="bg-gradient-to-r from-[#3c63e6] via-[#8fa8ff] via-[55%] to-[#5b7cff] bg-clip-text text-transparent">Past Guests</span>
        </p>

        {/* Mobile (< md): clean, properly proportioned keynote banner + readable 2-column portrait cards (no CSS zoom hack). */}
        <div className="relative mt-7 flex flex-col items-center px-5 md:hidden">
          <div className="relative w-full max-w-[300px] sm:max-w-[340px]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-x-8 -inset-y-4 -z-10 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(30,116,255,0.22),transparent_70%)]"
            />
            <SpeakerBanner
              speaker={KEYNOTE_SPEAKER}
              className="aspect-[520/860] w-full"
            />
          </div>

          <div className="mt-6 grid w-full max-w-[440px] grid-cols-2 gap-3.5 sm:gap-5">
            {[leftSpeaker, rightSpeaker].map((speaker) => (
              <article
                key={speaker.name}
                aria-label={`${speaker.name}, ${speaker.role}`}
                className="relative aspect-[3/4] w-full overflow-hidden rounded-[10px] border border-[#99b8ff]/50 bg-gradient-to-b from-[#3d63e0] to-[#0a1238] shadow-[0_12px_32px_rgba(0,7,24,0.55)]"
              >
                <Image
                  src={speaker.photo}
                  alt={speaker.name}
                  fill
                  sizes="(max-width: 640px) 46vw, 220px"
                  className={cn(
                    "pointer-events-none select-none object-cover object-top",
                    speaker.name === "Raj Shamani" && "origin-[50%_20%] scale-[1.35]",
                  )}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-[56%] bg-gradient-to-t from-[#040a24] via-[#040a24]/75 to-transparent"
                />
                <div className="absolute inset-x-2 bottom-2.5 flex min-h-[54px] flex-col items-center justify-center rounded-[6px] border border-[#b2c7ff]/45 bg-[#030015]/60 px-2 py-2 text-center backdrop-blur-md">
                  <p className="font-cinzel text-[13px] font-bold leading-tight text-white sm:text-[15px]">
                    {speaker.name}
                  </p>
                  <p className="mt-0.5 font-satoshi text-[11px] font-medium leading-tight text-[#cfe0ff] sm:text-[12px]">
                    {speaker.role}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Laptop / Desktop (md+): original 1440px Figma stage, zoomed to fit below 1440 (unchanged). */}
        <div
          className={cn(
            "relative hidden",
            "md:mx-auto md:mt-8 md:block md:h-[960px] md:w-[1440px] md:px-0 md:[zoom:0.5333] lg:[zoom:0.7111] xl:[zoom:0.8889]",
            "min-[1440px]:absolute min-[1440px]:left-0 min-[1440px]:top-[130px] min-[1440px]:mt-0 min-[1440px]:h-[1180px] min-[1440px]:[zoom:1]",
          )}
        >
          {[leftSpeaker, rightSpeaker].map((speaker, i) => (
            <SpeakerCard
              key={speaker.name}
              speaker={speaker}
              delay={BANNER_REVEAL_SECONDS + 0.25 * i}
              className={cn("md:absolute", CARD_POSITIONS[i])}
            />
          ))}

          <SpeakerBanner
            speaker={KEYNOTE_SPEAKER}
            className="md:absolute md:left-[460px] md:top-[74px] md:h-[860px] md:w-[520px]"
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
      <PastGuestsStrip className="mt-10 md:mt-6 min-[1440px]:absolute min-[1440px]:left-0 min-[1440px]:top-[1134px] min-[1440px]:mt-0" />
    </section>
  );
}
