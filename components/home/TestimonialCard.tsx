"use client";
// One "Testimonial / Card" (Figma 349:214): quote mark, quote, author row; fades up when scrolled into view.
import { motion, useReducedMotion } from "framer-motion";
import type { Testimonial } from "@/data/testimonials";

export interface TestimonialCardProps {
  testimonial: Testimonial;
  /** Stagger delay (seconds) for the scroll-in fade. */
  delay?: number;
}

export default function TestimonialCard({ testimonial, delay = 0 }: TestimonialCardProps) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.figure
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={reduceMotion ? { duration: 0 } : { duration: 0.6, ease: "easeOut", delay }}
      className="flex w-full flex-col items-start gap-[20px] rounded-[6px] border border-solid border-[rgba(255,255,255,0.12)] bg-[rgba(255,255,255,0.03)] px-[24px] pb-[24px] pt-[28px] sm:px-[28px]"
    >
      <span aria-hidden="true" className="whitespace-nowrap font-cinzel text-[56px] font-bold leading-[36px] text-[rgba(178,199,255,0.5)]">
        &ldquo;
      </span>
      <blockquote className="w-full font-rubik text-[17px] font-normal leading-[1.5] text-[rgba(255,255,255,0.9)] sm:text-[18px]">
        <p>{testimonial.quote}</p>
      </blockquote>
      <figcaption className="flex w-full items-center gap-[12px] overflow-clip border-t border-solid border-[rgba(255,255,255,0.1)] pt-[20px]">
        <span aria-hidden="true" className="size-[40px] shrink-0 rounded-[4px] bg-gradient-to-b from-[#6b8cff] to-[#142473]" />
        <span className="flex min-w-0 flex-col items-start gap-[2px] leading-[normal]">
          <span className="font-rubik text-[15px] font-medium text-white">{testimonial.name}</span>
          <span className="font-geist-mono text-[12px] font-normal text-[rgba(179,199,255,0.8)]">{testimonial.role}</span>
        </span>
      </figcaption>
    </motion.figure>
  );
}
