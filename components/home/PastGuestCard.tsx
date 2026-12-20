// Unified editorial portrait frame for past guests: deep studio backdrop, crisp hairline, clean typography plate.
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

export default function PastGuestCard({ guest, className }: PastGuestCardProps) {
  const reduce = useReducedMotion();
  const [width, left, top] = guest.frame;

  return (
    <motion.figure
      className={cn(
        "relative h-[256px] w-[184px] shrink-0 origin-bottom overflow-clip rounded-[4px] border border-white/[0.14] bg-[#060f2b] transition-[border-color,box-shadow] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-[#b3c7ff]/50 hover:shadow-[0_16px_32px_-12px_rgba(4,10,29,0.9)] motion-reduce:transition-none",
        className,
      )}
      style={{ backgroundImage: "linear-gradient(180deg, #101e46 0%, #050b1f 75%)" }}
      whileHover={reduce ? undefined : { y: -10, scale: 1.04, zIndex: 10 }}
      transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
    >
      <div
        className="absolute inset-x-0 top-0 h-[200px] overflow-hidden"
        style={{ clipPath: guest.outline ? `path("${guest.outline}")` : undefined }}
      >
        <div className="absolute bottom-0" style={{ width, left, top }}>
          <Image
            src={guest.photo}
            alt={guest.name}
            fill
            sizes={`${width}px`}
            quality={85}
            className="pointer-events-none object-cover object-top saturate-[0.92] contrast-[1.04]"
          />
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#040a1d] to-transparent" />
      </div>
      <figcaption className="absolute inset-x-0 bottom-0 flex h-[58px] flex-col items-center justify-center gap-0.5 border-t border-white/[0.12] bg-[#040a1d]/95 px-2 text-center leading-[1.18] text-white">
        <span className={cn("font-satoshi font-semibold tracking-[-0.01em]", guest.name.length > 22 ? "text-[12px]" : "text-[13.5px]")}>
          {guest.name}
        </span>
        <span className="line-clamp-2 font-rubik text-[11px] font-normal text-white/65">
          {guest.title}{guest.company && <>, <strong className="whitespace-nowrap font-medium text-[#b3c7ff]">{guest.company}</strong></>}
        </span>
      </figcaption>
    </motion.figure>
  );
}
