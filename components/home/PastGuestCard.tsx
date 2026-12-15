// The marquee uses one fixed portrait frame. The photo and label lift as a single card on hover.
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
        "relative h-[251px] w-[181px] shrink-0 origin-bottom overflow-clip rounded-[8px] shadow-[0_0_0_0_rgba(91,124,255,0)] transition-shadow duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:shadow-[0_18px_40px_-12px_rgba(91,124,255,0.55)] motion-reduce:transition-none",
        className,
      )}
      style={{ backgroundImage: "linear-gradient(134.21deg, rgb(121, 222, 252) 2.341%, rgb(223, 163, 217) 85.26%)" }}
      whileHover={reduce ? undefined : { y: -14, scale: 1.08, zIndex: 10 }}
      transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
    >
      <div
        className="absolute inset-x-0 top-0 h-[201px] overflow-hidden"
        style={{ clipPath: guest.outline ? `path("${guest.outline}")` : undefined }}
      >
        <div className="absolute bottom-0" style={{ width, left, top }}>
          <Image src={guest.photo} alt="" fill sizes={`${width}px`} quality={90} className="pointer-events-none object-cover object-top" />
        </div>
      </div>
      <figcaption
        className="absolute inset-x-0 bottom-0 flex h-[55px] flex-col items-center justify-center gap-1 px-1 text-center leading-[1.1] text-white"
        style={{
          backgroundImage:
            "linear-gradient(158.3deg, rgba(0, 66, 168, 0.8) 14.222%, rgba(0, 97, 253, 0.8) 53.384%, rgba(125, 173, 255, 0.8) 85.774%), linear-gradient(90deg, rgba(0, 142, 188, 0.87) 0%, rgba(0, 3, 181, 0.87) 100%)",
        }}
      >
        <span className={cn("font-rubik font-medium", guest.name.length > 22 ? "text-[12px]" : "text-[14px]")}>
          {guest.name}
        </span>
        <span className="text-balance font-satoshi text-[11.5px] font-medium">
          {guest.title}{guest.company && <>, <strong className="whitespace-nowrap">{guest.company}</strong></>}
        </span>
      </figcaption>
    </motion.figure>
  );
}
