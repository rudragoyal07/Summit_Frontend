// Home "Workshops" section: continuous horizontal scrolling strip supporting locked teaser cards and live unlocked workshop cards.
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Lock } from "lucide-react";
import Marquee from "@/components/ui/Marquee";
import { EASE_OUT_EXPO } from "@/components/ui/Reveal";
import SplitText from "@/components/ui/SplitText";
import { WORKSHOPS, type Workshop } from "@/data/workshops";

function LockedWorkshopCard({ workshop }: { workshop: Workshop }) {
  const reduce = useReducedMotion();
  return (
    <motion.article
      aria-label={`${workshop.track} workshop — revealing soon`}
      whileHover={reduce ? undefined : { y: -6 }}
      transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
      className="group relative flex h-[320px] w-[280px] shrink-0 flex-col items-center justify-center overflow-hidden rounded-[6px] border border-white/[0.09] bg-[#060d24] p-7 text-center transition-colors duration-300 hover:border-[#b3c7ff]/35 sm:h-[340px] sm:w-[310px]"
    >
      {/* Subtle blurred cover silhouette */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <Image
          src={workshop.image}
          alt=""
          fill
          sizes="310px"
          className="scale-110 object-cover opacity-[0.14] blur-[16px] transition-transform duration-700 group-hover:scale-125"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#060d24]/75 via-[#060d24]/65 to-[#04091b]" />
      </div>

      {/* Minimal lock teaser */}
      <div className="relative z-[1] flex flex-col items-center">
        <div className="flex size-14 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-[#b3c7ff] transition-all duration-300 group-hover:scale-105 group-hover:border-[#b3c7ff]/55 group-hover:bg-[#1e74ff]/15">
          <Lock className="size-5 stroke-[1.6]" aria-hidden="true" />
        </div>
        <p className="mt-5 font-satoshi text-[13px] font-medium tracking-[0.04em] text-[#b3c7ff]/80">
          {workshop.track}
        </p>
        <p className="mt-1.5 font-satoshi text-[20px] font-bold text-white">Revealing Soon</p>
        <p className="mt-2 max-w-[210px] font-rubik text-[13.5px] leading-[1.55] text-white/50">
          Session details unlock shortly.
        </p>
      </div>
    </motion.article>
  );
}

function UnlockedWorkshopCard({ workshop }: { workshop: Workshop }) {
  const reduce = useReducedMotion();
  return (
    <motion.article
      whileHover={reduce ? undefined : { y: -6 }}
      transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
      className="group relative flex h-[320px] w-[280px] shrink-0 flex-col justify-between overflow-hidden rounded-[6px] border border-[#b3c7ff]/25 bg-[#070e26] transition-colors duration-300 hover:border-[#b3c7ff]/55 sm:h-[340px] sm:w-[310px]"
    >
      <div className="relative h-[126px] w-full shrink-0 overflow-hidden">
        <Image
          src={workshop.image}
          alt={workshop.title}
          fill
          sizes="310px"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#070e26] via-[#070e26]/35 to-transparent"
        />
      </div>

      <div className="flex flex-1 flex-col justify-between p-6 pt-3">
        <div>
          <p className="font-satoshi text-[12px] font-medium text-[#b3c7ff]">{workshop.track}</p>
          <h3 className="mt-1 line-clamp-1 font-satoshi text-[19px] font-bold leading-snug text-white">
            {workshop.title}
          </h3>
          <p className="mt-2 line-clamp-2 font-rubik text-[13.5px] leading-[1.55] text-white/65">
            {workshop.description}
          </p>
        </div>

        <div className="flex items-center justify-between border-t border-white/[0.08] pt-3.5 text-[13px]">
          <span className="font-rubik text-white/45">{workshop.duration}</span>
          <Link
            href={workshop.registerHref}
            className="inline-flex items-center gap-1 font-satoshi font-semibold text-white transition-colors hover:text-[#b3c7ff]"
          >
            Reserve Seat
            <ArrowUpRight className="size-3.5 text-[#b3c7ff] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}

export default function WorkshopsSection() {
  const unlockedCount = WORKSHOPS.filter((w) => w.isUnlocked).length;
  const totalCount = WORKSHOPS.length;

  const statusLine =
    unlockedCount === 0
      ? "Hands-on industry workshops unlocking over the coming days."
      : unlockedCount < totalCount
        ? `${unlockedCount} of ${totalCount} workshops live — remaining sessions unlocking soon.`
        : `${totalCount} hands-on sessions across AI, product, fundraising & strategy.`;

  return (
    <section
      id="workshops"
      aria-labelledby="workshops-title"
      className="relative w-full scroll-mt-[96px] overflow-hidden py-[72px] lg:py-[112px]"
    >
      <div className="mx-auto w-full max-w-[1440px] px-[20px] sm:px-[40px] lg:px-[80px]">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              id="workshops-title"
              className="font-satoshi text-[36px] font-bold leading-[1.1] text-white sm:text-[48px] lg:text-[56px]"
            >
              <SplitText text="Workshops" />
            </h2>
            <p className="mt-3 max-w-[540px] font-rubik text-[15.5px] leading-[1.6] text-white/60">
              {statusLine}
            </p>
          </div>

          <p className="font-satoshi text-[14px] font-medium text-[#b3c7ff]/80">
            {unlockedCount} / {totalCount} Unlocked
          </p>
        </div>
      </div>

      {/* Continuous horizontal scrolling strip with soft edge fades */}
      <div className="relative mt-12 w-full">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[#000718] to-transparent sm:w-28"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[#000718] to-transparent sm:w-28"
        />

        <Marquee speed={56} pauseOnHover className="py-3">
          {WORKSHOPS.map((w) => (
            <div key={w.id} className="shrink-0 pr-5 sm:pr-6">
              {w.isUnlocked ? <UnlockedWorkshopCard workshop={w} /> : <LockedWorkshopCard workshop={w} />}
            </div>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
