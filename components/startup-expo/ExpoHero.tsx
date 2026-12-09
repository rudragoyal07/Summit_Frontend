// Startup Expo hero (Figma 396:873–396:875 + art 386:1989): title, intro, CTAs and the faded spire artwork.
import Image from "next/image";
import Link from "next/link";
import Button from "@/components/ui/Button";
import { ROUTES } from "@/lib/routes";
import SplitText from "@/components/ui/SplitText";
import Reveal from "@/components/ui/Reveal";

/** Figma frame 386:1989 (734×517): artwork plus three #000718 edge fades. Inner positions are % of the frame. */
function HeroArt() {
  return (
    <div className="relative aspect-[734/517] w-full [clip-path:inset(-20px_0_-20px_-40px)]" aria-hidden="true">
      {/* image 118992: x-10, 759×508 */}
      <div className="absolute left-[-1.362%] top-0 h-[98.259%] w-[103.406%] overflow-hidden">
        <Image
          src="/images/startup-expo/hero-expo-spire.webp"
          alt=""
          fill
          priority
          sizes="(min-width: 1024px) 52vw, 100vw"
          className="object-cover object-top"
        />
      </div>
      {/* Rectangle 6871: left fade (x-20, 199 wide) */}
      <div className="absolute left-[-2.725%] top-0 h-full w-[27.112%] bg-gradient-to-r from-[#000718] to-[rgba(0,7,24,0)]" />
      {/* Rectangle 6872: top fade (76 tall) */}
      <div className="absolute left-0 top-0 h-[14.700%] w-full bg-gradient-to-b from-[#000718] to-[rgba(0,7,24,0)]" />
      {/* Rectangle 6873: bottom fade (y415, 93 tall, x-20, 754 wide) */}
      <div className="absolute left-[-2.725%] top-[80.271%] h-[17.988%] w-[102.725%] bg-gradient-to-t from-[#000718] to-[rgba(0,7,24,0)]" />
    </div>
  );
}

export default function ExpoHero() {
  return (
    <section aria-labelledby="expo-hero-title" className="relative flex flex-col lg:block">
      {/* Art: in flow below lg (under the text); absolute at lg+ (Figma x706 y98 → 6px above the content root). */}
      <div className="order-last mt-[32px] w-full lg:absolute lg:right-0 lg:top-[-6px] lg:mt-0 lg:w-[51%] min-[1440px]:left-[706px] min-[1440px]:right-auto min-[1440px]:w-[734px]">
        <HeroArt />
      </div>

      <div className="relative px-[24px] pt-[40px] sm:px-[32px] lg:px-[48px] lg:pt-[116px] xl:px-[80px]">
        <h1
          id="expo-hero-title"
          className="whitespace-nowrap font-satoshi text-[52px] font-bold leading-[normal] text-white sm:text-[72px] lg:text-[88px]"
        >
          <SplitText text="Startup Expo" onMount delay={0.15} />
        </h1>
        <Reveal delay={0.45}>
        <p className="mt-[8px] max-w-[620px] font-rubik text-[16px] font-normal leading-[1.55] text-[rgba(255,255,255,0.75)] sm:text-[18px] lg:mt-px lg:max-w-[500px] xl:max-w-[560px] min-[1440px]:max-w-[620px]">
          Three days where India&apos;s most promising startups meet the investors, founders and talent who can take them
          further. Walk the floor, pitch, hire, and get hired.
        </p>
        </Reveal>
        <Reveal delay={0.6} className="mt-[32px] flex flex-wrap items-start gap-[12px]">
          <Button variant="primary" size="sm" href={ROUTES.signup} className="h-[46px] w-[198px]">
            Apply for Stall
          </Button>
          <Link
            href={ROUTES.passes}
            className="inline-flex h-[46px] shrink-0 items-center overflow-clip whitespace-nowrap rounded-[4px] border border-solid border-[rgba(255,255,255,0.35)] bg-[rgba(255,255,255,0.04)] px-[24px] py-[13px] font-rubik text-[15px] font-medium leading-[normal] text-white transition-[background-color,border-color,transform] duration-200 hover:border-[rgba(255,255,255,0.6)] hover:bg-[rgba(255,255,255,0.1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b3c7ff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#000718] active:scale-[0.98]"
          >
            Get a visitor pass
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
