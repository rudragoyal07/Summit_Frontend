"use client";
// One Testimonial Card: quote mark, flexible quote body, and bottom-pinned author footer for flush row alignment.
import { motion, useReducedMotion } from "framer-motion";
import { EASE_OUT_EXPO } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";
import type { Testimonial } from "@/data/testimonials";

export interface TestimonialCardProps {
  testimonial: Testimonial;
  /** Stagger delay (seconds) for the scroll-in reveal. */
  delay?: number;
  /** Width/height overrides from the parent layout. */
  className?: string;
  /** Compact spacing, no scroll-in animation (used inside the auto-scrolling mobile marquee). */
  compact?: boolean;
}

export default function TestimonialCard({ testimonial, delay = 0, className, compact = false }: TestimonialCardProps) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.figure
      initial={reduceMotion || compact ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, ease: EASE_OUT_EXPO, delay }}
      className={cn(
        "flex h-full w-full flex-col items-start rounded-[8px] border border-solid border-[rgba(255,255,255,0.12)] bg-[rgba(255,255,255,0.03)] transition-[border-color,background-color] duration-300 hover:border-[rgba(178,199,255,0.3)] hover:bg-[rgba(255,255,255,0.05)]",
        compact ? "gap-[14px] px-[20px] pb-[18px] pt-[22px]" : "gap-[18px] px-[24px] pb-[24px] pt-[26px]",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "select-none whitespace-nowrap font-cinzel font-bold text-[rgba(178,199,255,0.5)]",
          compact ? "text-[40px] leading-[24px]" : "text-[52px] leading-[32px]",
        )}
      >
        &ldquo;
      </span>
      <blockquote
        className={cn(
          "w-full flex-1 font-rubik font-normal leading-[1.55] text-[rgba(255,255,255,0.9)]",
          compact ? "text-[14px]" : "text-[16px] sm:text-[17px]",
        )}
      >
        <p>{testimonial.quote}</p>
      </blockquote>
      {/* mt-auto pins every author block to the exact same bottom baseline across the row. */}
      <figcaption
        className={cn(
          "mt-auto flex w-full items-center border-t border-solid border-[rgba(255,255,255,0.1)]",
          compact ? "gap-[10px] pt-[14px]" : "gap-[12px] pt-[18px]",
        )}
      >
        <span
          aria-hidden="true"
          className={cn(
            "shrink-0 rounded-[4px] bg-gradient-to-b from-[#6b8cff] to-[#142473]",
            compact ? "size-[32px]" : "size-[38px]",
          )}
        />
        <span className={cn("flex min-w-0 flex-1 flex-col items-start justify-center gap-[3px]", compact ? "min-h-[38px]" : "min-h-[44px]")}>
          <span className={cn("font-rubik font-medium leading-[1.25] text-white", compact ? "text-[13.5px]" : "text-[15px]")}>
            {testimonial.name}
          </span>
          <span className={cn("font-geist-mono font-normal leading-[1.3] text-[rgba(179,199,255,0.8)]", compact ? "text-[11px]" : "text-[12px]")}>
            {testimonial.role}
          </span>
        </span>
      </figcaption>
    </motion.figure>
  );
}
