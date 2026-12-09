// Past guest card (Figma 410:2263 small / 410:2278 large): gradient tile, cut-out photo, blue label band; springs up on hover.
"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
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
      className={cn("relative shrink-0 overflow-clip rounded-[8px]", s.card, className)}
      style={{ backgroundImage: "linear-gradient(134.21deg, rgb(121, 222, 252) 2.341%, rgb(223, 163, 217) 85.26%)" }}
      whileHover={reduce ? undefined : { scale: 1.15, zIndex: 10 }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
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
