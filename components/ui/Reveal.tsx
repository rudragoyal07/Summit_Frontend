// Scroll-in reveal: content rises a little, un-blurs and fades in once, with a soft expo-out ease. Static under reduced motion.
"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

export interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Seconds before the reveal starts (use index × 0.08 for staggered grids). */
  delay?: number;
  /** Starting vertical offset in px. Default 28. */
  y?: number;
  /** Start blurred (default true). Turn off for very large blocks. */
  blur?: boolean;
  /** Fraction of the element that must be visible before it plays. Default 0.2. */
  amount?: number;
  /** Element to render. Default "div". */
  as?: "div" | "li" | "section" | "article" | "figure";
}

/** House easing: fast start, long silky settle. */
export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

export default function Reveal({ children, className, delay = 0, y = 28, blur = true, amount = 0.2, as = "div" }: RevealProps) {
  const reduce = useReducedMotion();
  const variants: Variants = {
    hidden: { opacity: 0, y, filter: blur ? "blur(10px)" : "blur(0px)" },
    shown: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      // Drop the filter afterwards: keeps text crisp and avoids extra compositing layers.
      transitionEnd: { filter: "none" },
      transition: { duration: 1, ease: EASE_OUT_EXPO, delay },
    },
  };
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      variants={variants}
      initial={reduce ? false : "hidden"}
      whileInView="shown"
      viewport={{ once: true, amount }}
    >
      {children}
    </Tag>
  );
}
