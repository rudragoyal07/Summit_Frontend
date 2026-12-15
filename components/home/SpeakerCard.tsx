// Tilted side speaker card (Figma "Speaker / Card" 410:2213 mirrored, 410:2223 rotated 6°): photo, star badge, glass name plate.
"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/cn";
import type { SideSpeaker } from "@/data/speakers";

export interface SpeakerCardProps {
  speaker: SideSpeaker;
  /** Seconds to wait (after entering the viewport) before fading in. */
  delay?: number;
  className?: string;
}

function NamePlate({ name, role, className }: { name: string; role: string; className?: string }) {
  return (
    <div
      className={cn(
        "flex w-[320.108px] flex-col items-center gap-[2.286px] overflow-clip whitespace-nowrap rounded-[4.573px] border-[1.143px] border-solid border-[rgba(178,199,255,0.6)] bg-[rgba(3,0,21,0.24)] px-[18.292px] py-[11.432px] leading-[normal] text-white backdrop-blur-[6.859px]",
        className,
      )}
    >
      <p className="font-cinzel text-[22.865px] font-bold">{name}</p>
      <p className="font-satoshi text-[14.862px] font-medium">{role}</p>
    </div>
  );
}

export default function SpeakerCard({ speaker, delay = 0, className }: SpeakerCardProps) {
  const reduce = useReducedMotion();
  const { mirrored } = speaker;
  return (
    // Outer box = the rotated card's Figma bounding box (417.61×549.882).
    <motion.div
      className={cn("flex h-[549.882px] w-[417.61px] items-center justify-center", className)}
      initial={reduce ? false : { opacity: 0, x: mirrored ? 90 : -90, scale: 0.92 }}
      whileInView={{ opacity: 1, x: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 1.4, delay: reduce ? 0 : delay, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className={cn("flex-none", mirrored ? "-scale-y-100 rotate-[174deg]" : "rotate-6")}>
        <article
          aria-label={`${speaker.name}, ${speaker.role}`}
          className="relative h-[514.46px] w-[365.838px] overflow-clip rounded-[6.859px] border-[2.286px] border-solid border-[rgba(153,184,255,0.7)] bg-[#0d1740]"
        >
          <div className="absolute left-[-2.29px] top-[-2.29px] h-[514.46px] w-[365.838px] bg-gradient-to-b from-[#4d73f2] to-[#0a1238]" />
          <div className="absolute left-[-6.64px] top-[-8.73px] h-[523.19px] w-[392.393px]">
            <Image src={speaker.photo} alt="" fill sizes="(max-width: 767px) 500px, 1200px" className={cn("pointer-events-none object-cover", speaker.photoClassName)} />
          </div>
          <div className="absolute left-[-2.29px] top-[306.39px] h-[205.784px] w-[365.838px] bg-gradient-to-b from-[rgba(5,13,41,0)] to-[rgba(5,13,41,0.95)]" />
          <Image
            src="/icons/home/speaker-star-badge.svg"
            alt=""
            width={50.303}
            height={50.303}
            unoptimized
            className="absolute left-[20.58px] top-[20.58px] size-[50.303px]"
          />
          {mirrored ? (
            // Counter-transform so the plate reads correctly on the flipped card.
            <div className="absolute left-[20.33px] top-[412.83px] flex h-[80.481px] w-[320.603px] items-center justify-center">
              <div className="flex-none -scale-y-100 rotate-[179.63deg]">
                <NamePlate name={speaker.name} role={speaker.role} />
              </div>
            </div>
          ) : (
            <NamePlate name={speaker.name} role={speaker.role} className="absolute left-[20.58px] top-[413.85px]" />
          )}
        </article>
      </div>
    </motion.div>
  );
}
