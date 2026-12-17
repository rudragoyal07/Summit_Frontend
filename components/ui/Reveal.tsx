// Scroll-in reveal: fast, GPU-composited opacity + transform rise for smooth 60fps mobile & desktop scrolling.
"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

export interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Seconds before the reveal starts. */
  delay?: number;
  /** Starting vertical offset in px. Default 16. */
  y?: number;
  /** Retained for API compatibility; blur is disabled to prevent mobile GPU jank. */
  blur?: boolean;
  /** Fraction of the element that must be visible before it plays. Default 0.08. */
  amount?: number;
  /** Element to render. Default "div". */
  as?: "div" | "li" | "section" | "article" | "figure";
}

/** House easing: fast start, smooth settle. */
export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

export default function Reveal({ children, className, delay = 0, y = 16, amount = 0.08, as = "div" }: RevealProps) {
  const reduce = useReducedMotion();
  const cappedDelay = Math.min(delay, 0.18);
  const variants: Variants = {
    hidden: { opacity: 0, y },
    shown: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.45, ease: EASE_OUT_EXPO, delay: cappedDelay },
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
