// Full-bleed home hero (Figma 410:2141): twilight-ruins artwork, "e-summit'27" title art, Cinzel tagline, live countdown, Login + Get Tickets.
// Load: slow cinematic zoom-out, title and tagline focus in, countdown rises. Scroll: cinematic depth — the artwork lags behind
// (parallax) with a slow push-in while night rises softly from below; the title, tagline and countdown drift apart and fade.
"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Countdown from "@/components/home/Countdown";
import Button from "@/components/ui/Button";
import CtaButton from "@/components/ui/CtaButton";
import { ROUTES } from "@/lib/routes";
import { EASE_OUT_EXPO } from "@/components/ui/Reveal";

/** Night rising from below: transparent at the top, the page colour at the bottom (moves up as you scroll). */
const NIGHT_RISE = "linear-gradient(180deg, rgba(0, 7, 24, 0) 0%, rgba(0, 7, 24, 0.55) 35%, rgba(0, 7, 24, 0.92) 70%, #000718 100%)";
/** Soft edge vignette that deepens with scroll, keeping attention on the centre. */
const VIGNETTE = "radial-gradient(ellipse 85% 75% at 50% 42%, rgba(0, 7, 24, 0) 45%, rgba(0, 7, 24, 0.85) 100%)";

/** Artwork geometry: object-cover below 1440; at ≥1440 the Figma placement (1724 wide, centre +145/+140.5 of the full-bleed hero), widened to always cover. */
const ART_CLASS =
  "pointer-events-none absolute inset-0 h-full w-full select-none object-cover object-[62%_50%] min-[1440px]:inset-auto min-[1440px]:left-[calc(50%+145px)] min-[1440px]:top-[calc(50%+140.5px)] min-[1440px]:h-auto min-[1440px]:w-[max(1724px,calc(100%+290px))] min-[1440px]:max-w-none min-[1440px]:-translate-x-1/2 min-[1440px]:-translate-y-1/2";

export default function Hero() {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  // Hero sits at the page top: progress = page scroll ÷ hero height. Read straight from scroll (no spring), so it never lags.
  const { scrollY } = useScroll();
  const p = useTransform(scrollY, (y) => {
    const h = sectionRef.current?.offsetHeight ?? 1;
    return Math.min(Math.max(y / h, 0), 1);
  });
  const still = reduce === true;

  // Artwork: moves down at ~45% of scroll speed (so the page glides over it) with a slow push-in.
  const artY = useTransform(p, [0, 1], ["0%", still ? "0%" : "45%"]);
  const artScale = useTransform(p, [0, 1], [1, still ? 1 : 1.14]);
  // Night starts fully below the hero and climbs steadily: the image dissolves from the bottom up while its top stays vivid.
  const nightY = useTransform(p, [0, 1], ["100%", "5%"]);
  // Edges deepen gently once the scroll is well under way.
  const vignetteOpacity = useTransform(p, [0.1, 0.9], [0, 0.6]);
  // Foreground layers drift up at different speeds (depth), shrink a touch and fade.
  const titleY = useTransform(p, [0, 1], [0, still ? 0 : -260]);
  const titleScale = useTransform(p, [0, 0.7], [1, still ? 1 : 0.9]);
  const taglineY = useTransform(p, [0, 1], [0, still ? 0 : -190]);
  const countdownY = useTransform(p, [0, 1], [0, still ? 0 : -110]);
  const titleOpacity = useTransform(p, [0.05, 0.5], [1, 0]);
  const taglineOpacity = useTransform(p, [0.08, 0.48], [1, 0]);
  const countdownOpacity = useTransform(p, [0.1, 0.42], [1, 0]);

  const enter = (delay: number, from: Record<string, number | string>) =>
    still
      ? {}
      : {
          initial: { opacity: 0, ...from },
          animate: { opacity: 1, y: 0, scale: 1, filter: "blur(0px)", transitionEnd: { filter: "none" } },
          transition: { duration: 1.4, ease: EASE_OUT_EXPO, delay },
        };

  return (
    <section ref={sectionRef} aria-label="E-Summit'27" className="relative w-full min-[1440px]:h-[1005px]">
      <div className="relative flex h-[680px] w-full flex-col items-center overflow-clip px-[20px] pt-[138px] sm:h-[820px] sm:pt-[193px] lg:h-[900px] lg:pt-[209px] min-[1440px]:h-full min-[1440px]:pt-[219.58px]">
        {/* Scroll-linked artwork (parallax + push-in); the inner layer runs the one-off load zoom. */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 origin-[50%_35%] will-change-transform"
          style={{ y: artY, scale: artScale }}
        >
          <motion.div
            className="absolute inset-0"
            initial={still ? false : { scale: 1.12, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ scale: { duration: 2.4, ease: EASE_OUT_EXPO }, opacity: { duration: 0.9, ease: "easeOut" } }}
          >
            <Image
              src="/images/home/hero-starbound-ruins.webp"
              alt=""
              width={1724}
              height={1340}
              priority
              sizes="(min-width: 1440px) max(1724px, 100vw), 100vw"
              className={ART_CLASS}
            />
          </motion.div>
        </motion.div>

        {/* Edge vignette, then night rising from below into the page colour; a fixed bottom feather keeps the seam invisible. */}
        <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ opacity: vignetteOpacity, backgroundImage: VIGNETTE }} />
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[160%] will-change-transform"
          style={{ y: nightY, backgroundImage: NIGHT_RISE }}
        />
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-[160px] bg-gradient-to-b from-[rgba(0,7,24,0)] to-[#000718]" />

        <div className="relative flex w-full flex-col items-center">
          <div className="relative flex w-full max-w-[761px] flex-col items-center gap-[10px] sm:gap-[15.799px] min-[1440px]:left-[0.5px]">
            <motion.div className="relative w-full will-change-transform" style={{ y: titleY, scale: titleScale, opacity: titleOpacity }}>
            <motion.h1 className="relative aspect-[761/180.814] w-full" {...enter(0.15, { scale: 1.08, filter: "blur(14px)" })}>
              <span className="sr-only">E-Summit&apos;27</span>
              {/* The SVG includes its drop-shadow filter area, hence the negative inset (Figma: -5.51% / -1.31%). */}
              <Image
                src="/images/home/hero-title-esummit27.svg"
                alt=""
                width={781}
                height={201}
                priority
                unoptimized
                className="absolute inset-x-[-1.31%] inset-y-[-5.51%] block h-[111.02%] w-[102.62%] max-w-none"
              />
            </motion.h1>
            </motion.div>
            <motion.div className="w-full will-change-transform" style={{ y: taglineY, opacity: taglineOpacity }}>
            <motion.p
              className="w-full text-center font-cinzel text-[22px] font-normal leading-[normal] tracking-[0.63px] text-white sm:text-[32px] sm:tracking-[0.91px] lg:text-[41.907px] lg:tracking-[1.1943px]"
              {...enter(0.45, { y: 14, filter: "blur(8px)" })}
            >
              Reifying Future Citadels
            </motion.p>
            </motion.div>
          </div>

          <motion.div className="will-change-transform" style={{ y: countdownY, opacity: countdownOpacity }}>
            <motion.div {...enter(0.7, { y: 28 })}>
              <Countdown className="relative mt-[36px] sm:mt-[42.8px]" />
            </motion.div>
            {/* Same pair as the mobile menu footer: equal widths, side by side at every size. */}
            <motion.div className="mt-[24px] flex w-full items-center justify-center gap-[12px] sm:mt-[32px] sm:gap-[16px]" {...enter(0.85, { y: 20 })}>
              <Button variant="outline" size="md" href={ROUTES.login} className="h-[48px] w-[140px] backdrop-blur-[8px] sm:w-[168px]">
                Login
              </Button>
              <CtaButton href={ROUTES.passes} className="h-[48px] w-[140px] sm:w-[168px]" />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
