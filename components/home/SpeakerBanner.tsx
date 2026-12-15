// Centre "SESSION KEYNOTE" banner (Figma 410:2233): pre-composed masked artwork that rolls down from its clip window on scroll-in.
"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/cn";
import type { KeynoteSpeaker } from "@/data/speakers";

export interface SpeakerBannerProps {
  speaker: KeynoteSpeaker;
  className?: string;
}

/** Duration of the drop-down reveal; side cards start after it. */
export const BANNER_REVEAL_SECONDS = 0.9;

export default function SpeakerBanner({ speaker, className }: SpeakerBannerProps) {
  const reduce = useReducedMotion();
  return (
    // The observer sits on the clip window: the artwork itself starts fully outside it (clipped), so it can't be observed.
    <motion.div
      className={cn("relative overflow-hidden [perspective:1200px]", className)}
      initial={reduce ? false : "hidden"}
      whileInView="shown"
      viewport={{ once: true, amount: 0.25 }}
    >
      <motion.div
        className="absolute inset-0 origin-top"
        variants={{ hidden: { y: "-100%", rotateX: 14 }, shown: { y: "0%", rotateX: 0 } }}
        transition={{ duration: BANNER_REVEAL_SECONDS, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* The artwork bakes in fonts we don't ship (Monument Extended, Helvetica Compressed) and 4 nested Figma masks. */}
        <Image
          src={speaker.image}
          alt={`Keynote session: ${speaker.name}, ${speaker.role}`}
          fill
          unoptimized
          sizes="520px"
          className="pointer-events-none select-none object-contain"
        />
        {/* Match the artwork's coordinates so the editable caption scales with the card. */}
        <svg aria-hidden="true" viewBox="0 0 1040 1720" className="pointer-events-none absolute inset-0 size-full">
          <rect x="324" y="1226" width="392" height="38" fill="white" />
          <text x="520" y="1250" textAnchor="middle" className="font-satoshi font-bold" fontSize="30" fill="#0a2054">
            {speaker.role}
          </text>
        </svg>
      </motion.div>
    </motion.div>
  );
}
