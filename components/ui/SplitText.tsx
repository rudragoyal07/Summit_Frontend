// Word-by-word masked heading reveal: each word slides up from behind its own clip line. Put it inside an h1/h2.
"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { EASE_OUT_EXPO } from "@/components/ui/Reveal";

export interface SplitTextProps {
  text: string;
  /** Seconds before the first word starts. */
  delay?: number;
  /** Seconds between words. Default 0.07. */
  stagger?: number;
  /** Animate on mount instead of on scroll-in (for above-the-fold heroes). */
  onMount?: boolean;
}

const word: Variants = {
  hidden: { y: "110%", rotate: 4, opacity: 0 },
  shown: { y: "0%", rotate: 0, opacity: 1, transition: { duration: 1, ease: EASE_OUT_EXPO } },
};

export default function SplitText({ text, delay = 0, stagger = 0.07, onMount = false }: SplitTextProps) {
  const reduce = useReducedMotion();
  const words = text.split(" ");
  const container: Variants = { hidden: {}, shown: { transition: { staggerChildren: stagger, delayChildren: delay } } };
  const trigger = onMount ? { animate: "shown" } : { whileInView: "shown", viewport: { once: true, amount: 0.6 } };

  return (
    <motion.span className="inline" variants={container} initial={reduce ? false : "hidden"} {...trigger}>
      <span className="sr-only">{text}</span>
      {words.map((w, i) => (
        <span key={`${w}-${i}`} aria-hidden="true">
          {/* pb/-mb keeps descenders inside the clip box without shifting layout. */}
          <span className="-mb-[0.14em] inline-block overflow-hidden pb-[0.14em] align-top">
            <motion.span className="inline-block origin-bottom-left will-change-transform" variants={word}>
              {w}
            </motion.span>
          </span>
          {i < words.length - 1 && " "}
        </span>
      ))}
    </motion.span>
  );
}
