// Full-bleed home hero: bespoke Citadel Horizon backdrop with high-contrast center sky, parallax scroll, E-Summit'27 wordmark, countdown & CTAs.
"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { type CSSProperties, useEffect, useRef, useState } from "react";
import CitadelIntro from "./CitadelIntro";
import CitadelLights from "./CitadelLights";
import HeroTraveler from "./HeroTraveler";
import styles from "./HeroSky.module.css";
import Countdown from "@/components/home/Countdown";
import Button from "@/components/ui/Button";
import CtaButton from "@/components/ui/CtaButton";
import { EASE_OUT_EXPO } from "@/components/ui/Reveal";
import { SUMMIT_DATES_LABEL, SUMMIT_VENUE_LABEL } from "@/data/siteConfig";
import { ROUTES } from "@/lib/routes";

const SKY_STARS = [[11, 15], [19, 11], [47, 13], [58, 11], [74, 9], [93, 21]];

const NIGHT_RISE =
  "linear-gradient(180deg, rgba(0, 7, 24, 0) 0%, rgba(0, 7, 24, 0.56) 44%, rgba(0, 7, 24, 0.94) 76%, #000718 100%)";
const CENTER_SCRIM =
  "radial-gradient(ellipse 68% 58% at 50% 46%, rgba(0, 7, 24, 0.42) 0%, rgba(0, 7, 24, 0.12) 60%, rgba(0, 7, 24, 0.52) 100%)";

export default function Hero() {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollY } = useScroll();
  const p = useTransform(scrollY, (y) => {
    const h = sectionRef.current?.offsetHeight ?? 1;
    return Math.min(Math.max(y / h, 0), 1);
  });
  const [isMobileOrTouch, setIsMobileOrTouch] = useState(false);
  useEffect(() => {
    setIsMobileOrTouch(window.matchMedia("(pointer: coarse), (max-width: 1023px)").matches);
  }, []);
  const still = reduce === true || isMobileOrTouch;

  const artY = useTransform(p, [0, 1], ["0%", still ? "0%" : "18%"]);
  const artScale = useTransform(p, [0, .42, 1], still ? [1, 1, 1] : [1, 1.75, 2.12]);
  const nearScale = useTransform(p, [0, .44], [1, still ? 1 : 1.5]);
  const nearOpacity = useTransform(p, [.08, .42], [1, still ? 1 : 0]);
  const skyScale = useTransform(p, [0, .6], [1, still ? 1 : 1.24]);
  const nightY = useTransform(p, [0, 1], still ? ["100%", "100%"] : ["100%", "10%"]);
  const titleY = useTransform(p, [0, 1], [0, still ? 0 : -170]);
  const titleScale = useTransform(p, [0, 0.7], [1, still ? 1 : 1.36]);
  const taglineY = useTransform(p, [0, 1], [0, still ? 0 : -125]);
  const countdownY = useTransform(p, [0, 1], [0, still ? 0 : -70]);
  const titleOpacity = useTransform(p, [0.06, 0.54], still ? [1, 1] : [1, 0]);
  const taglineOpacity = useTransform(p, [0.09, 0.5], still ? [1, 1] : [1, 0]);
  const countdownOpacity = useTransform(p, [0.13, 0.46], still ? [1, 1] : [1, 0]);

  // Match the server on the first render, then show the final frame immediately for reduced motion.
  const enter = (delay: number, from: Record<string, number | string>) => ({
    initial: { opacity: 0, ...from },
    animate: { opacity: 1, y: 0, scale: 1 },
    transition: still ? { duration: 0 } : { duration: 1.35, ease: EASE_OUT_EXPO, delay },
  });

  return (
    <section id="hero" ref={sectionRef} aria-label="E-Summit'27" className={`${styles.shot} relative min-h-[100svh] w-full`}>
      <div className={`${styles.stage} relative flex min-h-[100svh] w-full flex-col items-center justify-center overflow-clip px-[20px] pb-[72px] max-[900px]:pb-[min(200px,calc(16svh+16vw+12px))] pt-[124px] sm:pt-[144px]`}>
        {/* Bespoke architectural citadel backdrop with parallax depth */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 origin-[50%_70%] lg:will-change-transform"
          style={{ y: artY, scale: artScale }}
        >
          <motion.div
            className="absolute inset-0"
            initial={{ scale: 1.08, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={still ? { duration: 0 } : { scale: { duration: 2.2, ease: EASE_OUT_EXPO }, opacity: { duration: 1.0, ease: "easeOut" } }}
          >
            {[styles.skyline, styles.horizonMist].map((layer) => (
              <Image
                key={layer}
                src="/images/home/hero-citadel-horizon.jpg"
                alt=""
                fill
                priority
                quality={92}
                sizes="100vw"
                className={`pointer-events-none select-none object-cover object-center ${layer}`}
              />
            ))}
            <div className={styles.afterglow} />
            <div className="hidden lg:block"><CitadelLights /></div>
          </motion.div>
        </motion.div>

        {/* Soft contrast scrim & top/bottom midnight transitions */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{ backgroundImage: CENTER_SCRIM }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[140px] bg-gradient-to-b from-[#000718]/70 to-transparent"
        />
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[155%] lg:will-change-transform"
          style={{ y: nightY, backgroundImage: NIGHT_RISE }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[200px] bg-gradient-to-b from-[rgba(0,7,24,0)] via-[#000718]/78 to-[#000718]"
        />

        <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0 origin-bottom" style={{ scale: skyScale }}>
          {SKY_STARS.map(([left, top], index) => (
            <span
              key={left}
              className={styles.star}
              style={{ left: `${left}%`, "--sky-y": `${top}%`, animationDelay: `-${index * 1.3}s` } as CSSProperties}
            />
          ))}
          <span className={styles.moon} />
          <div className={styles.cloud} />
        </motion.div>
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 origin-[50%_65%]"
          style={{ scale: nearScale, opacity: nearOpacity }}
        >
          <HeroTraveler />
        </motion.div>

        <CitadelIntro />

        {/* Monumental centered foreground */}
        <div className="relative z-10 flex w-full max-w-[761px] flex-col items-center">
          <div className="relative flex w-full flex-col items-center gap-[10px] sm:gap-[14px]">
            <motion.div
              className="relative w-full lg:will-change-transform"
              style={{ y: titleY, scale: titleScale, opacity: titleOpacity }}
            >
              <motion.h1
                className="relative aspect-[761/180.814] w-full drop-shadow-[0_10px_38px_rgba(0,7,24,0.85)]"
                {...enter(0.14, { scale: 1.04 })}
              >
                <span className="sr-only">E-Summit&apos;27</span>
                <span aria-hidden="true" className={styles.signal}>
                  <span className={styles.meteor}><span className={styles.tip} /></span>
                  <span className={styles.wordmark}>
                    <Image
                      src="/images/home/hero-title-esummit27.svg"
                      alt=""
                      width={781}
                      height={201}
                      priority
                      unoptimized
                      className="block h-full w-full"
                    />
                  </span>
                </span>
              </motion.h1>
            </motion.div>

            <motion.div
              className="flex w-full flex-col items-center gap-3 lg:will-change-transform"
              data-hero-copy=""
              style={{ y: taglineY, opacity: taglineOpacity }}
            >
              <motion.p
                className="w-full text-center font-cinzel text-[22px] font-normal leading-[normal] tracking-[0.08em] text-white drop-shadow-[0_4px_20px_rgba(0,7,24,0.9)] sm:text-[32px] lg:text-[42px]"
                {...enter(0.36, { y: 14 })}
              >
                Reifying Future Citadels
              </motion.p>
              <motion.p
                {...enter(0.48, { y: 10 })}
                className="font-satoshi text-[12px] font-medium uppercase tracking-[0.26em] text-[#dce7ff]/90 drop-shadow-[0_2px_12px_rgba(0,7,24,0.9)] sm:text-[13px]"
              >
                {SUMMIT_DATES_LABEL} · {SUMMIT_VENUE_LABEL}
              </motion.p>
            </motion.div>
          </div>

          <motion.div
            className="flex w-full flex-col items-center lg:will-change-transform"
            data-hero-copy=""
            style={{ y: countdownY, opacity: countdownOpacity }}
          >
            <motion.div {...enter(0.6, { y: 22 })}>
              <Countdown className="relative mt-[36px] sm:mt-[44px]" />
            </motion.div>

            <motion.div
              className="mt-[28px] flex w-full flex-wrap items-center justify-center gap-[12px] sm:mt-[36px] sm:gap-[16px]"
              {...enter(0.74, { y: 16 })}
            >
              <CtaButton href={ROUTES.passes} className="h-[48px] min-w-[164px] px-7 text-[15px]">
                Get Passes
              </CtaButton>
              <Button
                variant="outline"
                size="md"
                href={ROUTES.events}
                className="h-[48px] min-w-[164px] bg-[#000718]/70 lg:bg-[#000718]/35 lg:backdrop-blur-[10px]"
              >
                Events
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </div>
      <div className={styles.mistFade} aria-hidden="true" />
    </section>
  );
}
