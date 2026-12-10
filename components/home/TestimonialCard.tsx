"use client";
// One "Testimonial / Card" (Figma 349:214): quote mark, quote, author row pinned to the bottom; rises and un-blurs when scrolled into view (compact = static, for the mobile carousel).
import { motion, useReducedMotion } from "framer-motion";
import { EASE_OUT_EXPO } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";
import type { Testimonial } from "@/data/testimonials";

export interface TestimonialCardProps {
  testimonial: Testimonial;
  /** Stagger delay (seconds) for the scroll-in reveal. */
  delay?: number;
  /** Width overrides from the parent layout. */
  className?: string;
  /** Smaller type and padding, no scroll-in animation (used inside the auto-scrolling mobile carousel). */
  compact?: boolean;
}

export default function TestimonialCard({ testimonial, delay = 0, className, compact = false }: TestimonialCardProps) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.figure
      initial={reduceMotion || compact ? false : { opacity: 0, y: 36, filter: "blur(10px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)", transitionEnd: { filter: "none" } }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 1.1, ease: EASE_OUT_EXPO, delay }}
      className={cn(
        "flex w-full flex-col items-start rounded-[6px] border border-solid border-[rgba(255,255,255,0.12)] bg-[rgba(255,255,255,0.03)] transition-[border-color,background-color] duration-500 hover:border-[rgba(178,199,255,0.3)] hover:bg-[rgba(255,255,255,0.05)]",
        compact ? "gap-[14px] px-[16px] pb-[16px] pt-[20px]" : "gap-[20px] px-[24px] pb-[24px] pt-[28px] sm:px-[28px]",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "whitespace-nowrap font-cinzel font-bold text-[rgba(178,199,255,0.5)]",
          compact ? "text-[40px] leading-[24px]" : "text-[56px] leading-[36px]",
        )}
      >
        &ldquo;
      </span>
      <blockquote
        className={cn(
          "w-full font-rubik font-normal leading-[1.5] text-[rgba(255,255,255,0.9)]",
          compact ? "text-[14px]" : "text-[17px] sm:text-[18px]",
        )}
      >
        <p>{testimonial.quote}</p>
      </blockquote>
      {/* mt-auto pins the author row to the card bottom so rows line up across the grid. */}
      <figcaption
        className={cn(
          "mt-auto flex w-full items-center overflow-clip border-t border-solid border-[rgba(255,255,255,0.1)]",
          compact ? "gap-[8px] pt-[14px]" : "gap-[12px] pt-[20px]",
        )}
      >
        <span
          aria-hidden="true"
          className={cn("shrink-0 rounded-[4px] bg-gradient-to-b from-[#6b8cff] to-[#142473]", compact ? "size-[28px] max-[389px]:hidden" : "size-[40px]")}
        />
        {/* Room for a two-line role on every card, so author rows (and their dividers) match across a grid row. */}
        <span className={cn("flex min-w-0 flex-1 flex-col items-start justify-center gap-[2px] leading-[normal]", compact ? "min-h-[44px]" : "min-h-[52px]")}>
          <span className={cn("font-rubik font-medium text-white", compact ? "max-w-full truncate text-[13px]" : "text-[15px]")}>{testimonial.name}</span>
          <span className={cn("font-geist-mono font-normal text-[rgba(179,199,255,0.8)]", compact ? "text-[10px]" : "text-[12px]")}>
            {testimonial.role}
          </span>
        </span>
      </figcaption>
    </motion.figure>
  );
}
