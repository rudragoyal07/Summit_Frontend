// Startup Expo hero (Figma 396:873–396:875 + art 386:1989): title, intro, CTAs and the faded spire artwork.
import Image from "next/image";
import styles from "./ExpoStory.module.css";
import motion from "@/components/ui/SceneMotion.module.css";
import Link from "next/link";
import Button from "@/components/ui/Button";
import { ROUTES } from "@/lib/routes";
import SplitText from "@/components/ui/SplitText";
import Reveal from "@/components/ui/Reveal";

/** Figma frame 386:1989 (734×517): artwork and lights share a soft edge mask. Inner positions are % of the frame. */
function HeroArt() {
  return (
    <div className="relative aspect-[734/517] w-full [clip-path:inset(-20px_0_-20px_-40px)]" aria-hidden="true">
      {/* image 118992: x-10, 759×508 */}
      <div className={`${motion.expo} absolute left-[-1.362%] top-0 h-[98.259%] w-[103.406%] overflow-hidden`}>
        <div className={`absolute inset-0 ${motion.flight}`}>
          <Image
            src="/images/startup-expo/hero-expo-spire.webp"
            alt=""
            fill
            priority
            sizes="(min-width: 1024px) 52vw, 100vw"
            className="object-cover object-top"
          />
          <svg className={motion.overlay} viewBox="0 0 730 505.92" preserveAspectRatio="xMidYMin slice">
            <defs>
              {/* Keep the traveling light behind the foreground spire. */}
              <clipPath id="expo-flight-path">
                <path d="M0 185H281L345 506H0Z M355 185H730V506H384Z" />
              </clipPath>
              <radialGradient id="expo-halo">
                <stop stopColor="#fff9cd" />
                <stop offset=".3" stopColor="#ffb56c" stopOpacity=".62" />
                <stop offset="1" stopColor="#ff91a9" stopOpacity="0" />
              </radialGradient>
            </defs>
            <g clipPath="url(#expo-flight-path)" strokeWidth="2.4">
              <path className={motion.trace} color="#ffd9ee" pathLength="100" d="M32 505 Q223 422 326 365 Q406 311 409 221" />
              <path className={motion.trace} color="#ff99da" pathLength="100" d="M235 506 Q338 444 403 275" style={{ animationDelay: "-2.3s" }} />
              <path className={motion.trace} color="#d9edff" pathLength="100" d="M313 506 Q396 414 427 325" style={{ animationDelay: "-1.1s" }} />
            </g>
            <circle className={motion.glint} cx="361" cy="146" r="32" fill="url(#expo-halo)" color="#ff9e85" />
            <circle className={motion.glint} cx="469" cy="217" r="4" fill="#ffc1a8" color="#ff4f71" style={{ animationDelay: "-2s" }} />
            <circle className={motion.glint} cx="513" cy="100" r="2" fill="#a5e4ff" color="#59acff" />
          </svg>
        </div>
      </div>
    </div>
  );
}

export default function ExpoHero() {
  return (
    <section aria-labelledby="expo-hero-title" className="relative flex flex-col lg:block">
      {/* Art: in flow below lg (under the text); absolute at lg+ (Figma x706 y98 → 6px above the content root). */}
      <div className={`${styles.art} order-last mt-[32px] w-full lg:absolute lg:right-0 lg:top-[-6px] lg:mt-0 lg:w-[51%] min-[1440px]:left-[706px] min-[1440px]:right-auto min-[1440px]:w-[734px]`}>
        <HeroArt />
      </div>

      <div className="relative px-[24px] pt-[40px] sm:px-[32px] lg:px-[48px] lg:pt-[84px] xl:px-[80px]">
        <p className="mb-3 font-geist-mono text-xs uppercase tracking-[0.13em] text-[#b3c7ff] sm:text-sm">
          29&ndash;31 January 2027 &middot; IIT Roorkee
        </p>
        <h1
          id="expo-hero-title"
          className="whitespace-nowrap font-satoshi text-[clamp(40px,12vw,52px)] font-bold leading-[normal] text-white sm:text-[72px] lg:text-[clamp(64px,6.1vw,88px)]"
        >
          <SplitText text="Startup Expo" onMount delay={0.15} />
        </h1>
        <Reveal delay={0.45}>
        <p className="mt-[8px] max-w-[620px] font-rubik text-[16px] font-normal leading-[1.55] text-[rgba(255,255,255,0.75)] sm:text-[18px] lg:mt-px lg:max-w-[500px] xl:max-w-[560px] min-[1440px]:max-w-[620px]">
          For three days, founders turn IIT Roorkee into a live showcase of their work. Try the products,
          pitch to investors or meet hiring teams at the{" "}
          <Link href={ROUTES.internshipFair} className="text-[#c3d7ff] underline decoration-[#89b5ff]/60 underline-offset-4 hover:text-white">
            Internship &amp; Job Fair
          </Link>.
        </p>
        </Reveal>
        <Reveal delay={0.6} className="mt-[32px] grid gap-3 min-[375px]:grid-cols-2 sm:flex sm:items-start">
          <Button variant="primary" size="sm" href={ROUTES.signup} className="h-[46px] w-full sm:w-[198px]">
            Apply for a stall
          </Button>
          <Link
            href={ROUTES.passes}
            className="inline-flex h-[46px] shrink-0 items-center justify-center overflow-clip whitespace-nowrap rounded-[4px] border border-solid border-[rgba(255,255,255,0.35)] bg-[rgba(255,255,255,0.04)] px-3 py-[13px] font-rubik text-sm sm:px-[24px] sm:text-[15px] font-medium leading-[normal] text-white transition-[background-color,border-color,transform] duration-200 hover:border-[rgba(255,255,255,0.6)] hover:bg-[rgba(255,255,255,0.1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b3c7ff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#000718] active:scale-[0.98]"
          >
            Get a visitor pass
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
