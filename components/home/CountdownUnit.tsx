// Architectural countdown tile with crisp midnight glass surface and clean vertical digit roll.
"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

export interface CountdownUnitProps {
  value: string;
  label: string;
}

export default function CountdownUnit({ value, label }: CountdownUnitProps) {
  const reduce = useReducedMotion();

  return (
    <div className="relative flex w-[88px] shrink-0 flex-col items-center justify-center gap-[4px] overflow-hidden rounded-[6px] border border-white/[0.16] bg-[rgba(4,10,30,0.88)] pb-[12px] pt-[14px] lg:bg-[rgba(4,10,30,0.68)] lg:backdrop-blur-[10px] sm:w-[104px]">
      <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-[44%] h-px bg-white/[0.06]" />

      <div className="relative h-[44px] overflow-hidden sm:h-[52px]">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={value}
            initial={reduce ? false : { y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={reduce ? undefined : { y: 20, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="block font-ciguatera text-[36px] leading-[44px] tabular-nums text-white [text-shadow:0px_0px_18px_rgba(140,178,255,0.5)] sm:text-[44px] sm:leading-[52px]"
          >
            {value}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="font-geist-mono text-[10px] font-medium leading-[14px] tracking-[2px] text-[#b3c7ff] sm:text-[11px]">
        {label}
      </span>
    </div>
  );
}
