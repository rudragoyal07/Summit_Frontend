// Scroll-in reveal: GPU-composited opacity + transform rise (no expensive blur filter) for locked 60fps mobile & desktop scrolling.
"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

export interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Seconds before the reveal starts (use index × 0.08 for staggered grids). */
  delay?: number;
  /** Starting vertical offset in px. Default 22. */
  y?: number;
  /** Retained for API compatibility; blur is disabled to prevent mobile GPU jank. */
  blur?: boolean;
  /** Fraction of the element that must be visible before it plays. Default 0.15. */
  amount?: number;
  /** Element to render. Default "div". */
  as?: "div" | "li" | "section" | "article" | "figure";
}

/** House easing: fast start, smooth settle. */
export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

export default function Reveal({ children, className, delay = 0, y = 22, amount = 0.15, as = "div" }: RevealProps) {
  const reduce = useReducedMotion();
  const variants: Variants = {
    hidden: { opacity: 0, y },
    shown: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.65, ease: EASE_OUT_EXPO, delay },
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
