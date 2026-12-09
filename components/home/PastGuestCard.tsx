// Past guest card (Figma 410:2263 small / 410:2278 large): gradient tile, cut-out photo, blue label band; lifts smoothly upward on hover.
"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { EASE_OUT_EXPO } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";
import type { PastGuest } from "@/data/pastGuests";

export interface PastGuestCardProps {
  guest: PastGuest;
  className?: string;
}

const SIZES = {
  small: {
    card: "h-[251px] w-[181.236px]",
    photo: "left-[-3.79px] top-[8.34px] h-[242.953px] w-[184.803px]",
    band: "top-[200.95px] h-[50.048px]",
    name: "top-[13.65px] text-[13.65px]",
    role: "top-[30.33px] text-[7.583px]",
    sizes: "185px",
  },
  large: {
    card: "h-[331px] w-[239px]",
    photo: "left-[-5px] top-[11px] h-[320px] w-[244px]",
    band: "top-[265px] h-[66px]",
    name: "top-[18px] text-[18px]",
    role: "top-[40px] text-[10px]",
    sizes: "244px",
  },
} as const;

/** Trims the text box to cap-height/baseline like Figma's "text-box-trim" so `top` values match exactly. */
const trim = "[text-box-edge:cap_alphabetic] [text-box-trim:trim-both]";

export default function PastGuestCard({ guest, className }: PastGuestCardProps) {
  const reduce = useReducedMotion();
  const s = SIZES[guest.size];
  return (
    <motion.figure
      // Grows from its bottom edge so the hover reads as a lift, not an in-place swell; glow fades in with it.
      className={cn(
        "relative shrink-0 origin-bottom overflow-clip rounded-[8px] shadow-[0_0_0_0_rgba(91,124,255,0)] transition-shadow duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:shadow-[0_18px_40px_-12px_rgba(91,124,255,0.55)] motion-reduce:transition-none",
        s.card,
        className,
      )}
      style={{ backgroundImage: "linear-gradient(134.21deg, rgb(121, 222, 252) 2.341%, rgb(223, 163, 217) 85.26%)" }}
      whileHover={reduce ? undefined : { y: -14, scale: 1.08, zIndex: 10 }}
      transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
    >
      <div className={cn("absolute", s.photo)}>
        <Image src={guest.photo} alt={guest.name} fill sizes={s.sizes} className="pointer-events-none object-cover object-bottom" />
      </div>
      <figcaption
        className={cn("absolute left-0 w-full overflow-clip whitespace-nowrap text-white", s.band)}
        style={{
          backgroundImage:
            "linear-gradient(158.3deg, rgba(0, 66, 168, 0.8) 14.222%, rgba(0, 97, 253, 0.8) 53.384%, rgba(125, 173, 255, 0.8) 85.774%), linear-gradient(90deg, rgba(0, 142, 188, 0.87) 0%, rgba(0, 3, 181, 0.87) 100%)",
        }}
      >
        <span className={cn("absolute left-1/2 -translate-x-1/2 font-rubik font-medium leading-[normal]", trim, s.name)}>{guest.name}</span>
        <span className={cn("absolute left-1/2 -translate-x-1/2 font-kiona uppercase leading-[normal]", trim, s.role)}>
          {guest.title} <b className="font-bold">{guest.company}</b>
        </span>
      </figcaption>
    </motion.figure>
  );
}
