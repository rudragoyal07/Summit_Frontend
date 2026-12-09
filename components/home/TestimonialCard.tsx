"use client";
// One "Testimonial / Card" (Figma 349:214): quote mark, quote, author row pinned to the bottom; rises and un-blurs when scrolled into view.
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
}

export default function TestimonialCard({ testimonial, delay = 0, className }: TestimonialCardProps) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.figure
      initial={reduceMotion ? false : { opacity: 0, y: 36, filter: "blur(10px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)", transitionEnd: { filter: "none" } }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 1.1, ease: EASE_OUT_EXPO, delay }}
      className={cn(
        "flex w-full flex-col items-start gap-[20px] rounded-[6px] border border-solid border-[rgba(255,255,255,0.12)] bg-[rgba(255,255,255,0.03)] px-[24px] pb-[24px] pt-[28px] transition-[border-color,background-color] duration-500 hover:border-[rgba(178,199,255,0.3)] hover:bg-[rgba(255,255,255,0.05)] sm:px-[28px]",
        className,
      )}
    >
      <span aria-hidden="true" className="whitespace-nowrap font-cinzel text-[56px] font-bold leading-[36px] text-[rgba(178,199,255,0.5)]">
        &ldquo;
      </span>
      <blockquote className="w-full font-rubik text-[17px] font-normal leading-[1.5] text-[rgba(255,255,255,0.9)] sm:text-[18px]">
        <p>{testimonial.quote}</p>
      </blockquote>
      {/* mt-auto pins the author row to the card bottom so rows line up across the grid. */}
      <figcaption className="mt-auto flex w-full items-center gap-[12px] overflow-clip border-t border-solid border-[rgba(255,255,255,0.1)] pt-[20px]">
        <span aria-hidden="true" className="size-[40px] shrink-0 rounded-[4px] bg-gradient-to-b from-[#6b8cff] to-[#142473]" />
        {/* Room for a two-line role on every card, so author rows (and their dividers) match across a grid row. */}
        <span className="flex min-h-[52px] min-w-0 flex-1 flex-col items-start justify-center gap-[2px] leading-[normal]">
          <span className="font-rubik text-[15px] font-medium text-white">{testimonial.name}</span>
          <span className="font-geist-mono text-[12px] font-normal text-[rgba(179,199,255,0.8)]">
            {testimonial.role}
          </span>
        </span>
      </figcaption>
    </motion.figure>
  );
}
