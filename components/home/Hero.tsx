// Home hero card (Figma 410:2141): twilight-ruins artwork, "e-summit'27" title art, Cinzel tagline and live countdown.
// On scroll the artwork fades out continuously while a dark shade fades in (scroll-linked, no steps).
"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Countdown from "@/components/home/Countdown";

const SHADE_GRADIENT = "linear-gradient(180deg, rgba(0, 7, 24, 0.55) 0%, rgba(0, 7, 24, 0.85) 55%, rgb(0, 7, 24) 100%)";

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  // Hero sits at the page top: progress = page scroll ÷ hero height (0 → 1 as it scrolls away).
  const { scrollY } = useScroll();
  const progress = useTransform(scrollY, (y) => {
    const h = sectionRef.current?.offsetHeight ?? 1;
    return Math.min(Math.max(y / h, 0), 1);
  });
  const artOpacity = useTransform(progress, [0, 0.9], [1, 0]);
  const shadeOpacity = useTransform(progress, [0, 0.9], [0, 1]);

  return (
    <section ref={sectionRef} aria-label="E-Summit'27" className="relative w-full px-[8px] pt-[8px] sm:px-[12px] sm:pt-[13px] min-[1440px]:h-[1005px]">
      <div className="relative mx-auto flex h-[580px] w-full max-w-[1408px] flex-col items-center overflow-clip rounded-[8px] px-[20px] pt-[130px] sm:h-[760px] sm:pt-[180px] lg:h-[880px] lg:pt-[196px] min-[1440px]:h-[992px] min-[1440px]:pt-[206.58px]">
        {/* Background art: object-cover below 1440; exact Figma placement (1724×1340, centre +149/+134) at ≥1440. */}
        <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ opacity: artOpacity }}>
          <Image
            src="/images/home/hero-starbound-ruins.webp"
            alt=""
            width={1724}
            height={1340}
            priority
            sizes="(min-width: 1440px) 1724px, 100vw"
            className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover object-[62%_50%] min-[1440px]:inset-auto min-[1440px]:left-[calc(50%+149px)] min-[1440px]:top-[calc(50%+134px)] min-[1440px]:h-[1340px] min-[1440px]:w-[1724px] min-[1440px]:max-w-none min-[1440px]:-translate-x-1/2 min-[1440px]:-translate-y-1/2"
          />
        </motion.div>
        {/* Dark shade that deepens as the artwork fades. */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{ opacity: shadeOpacity, backgroundImage: SHADE_GRADIENT }}
        />

        <div className="relative flex w-full max-w-[761px] flex-col items-center gap-[10px] sm:gap-[15.799px] min-[1440px]:left-[0.5px]">
          <h1 className="relative aspect-[761/180.814] w-full">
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
          </h1>
          <p className="w-full text-center font-cinzel text-[22px] font-normal leading-[normal] tracking-[0.63px] text-white sm:text-[32px] sm:tracking-[0.91px] lg:text-[41.907px] lg:tracking-[1.1943px]">
            Reifying Future Citadels
          </p>
        </div>

        <Countdown className="relative mt-[36px] sm:mt-[42.8px]" />
      </div>
    </section>
  );
}
