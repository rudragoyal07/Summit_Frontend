// Pure kinetic numbers strip: 30+ Events, 15,000+ Attendees, ₹15L+ Prize Pool, 120+ Startups, 50+ VCs & Angels.
"use client";

import { motion, useReducedMotion } from "framer-motion";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import { EASE_OUT_EXPO } from "@/components/ui/Reveal";

const METRICS = [
  { value: 30, suffix: "+", label: "Events" },
  { value: 15000, suffix: "+", label: "Attendees" },
  { value: 15, prefix: "₹", suffix: "L+", label: "Prize Pool" },
  { value: 120, suffix: "+", label: "Startups" },
  { value: 50, suffix: "+", label: "VCs & Angels" },
];

export default function SummitScaleBento() {
  const reduce = useReducedMotion();

  return (
    <section id="scale" aria-label="E-Summit'27 in Numbers" className="relative w-full py-[56px] lg:py-[88px]">
      <div className="mx-auto w-full max-w-[1440px] px-[20px] sm:px-[40px] lg:px-[80px]">
        <div className="relative">
          {/* Sweeping top architectural hairline */}
          <motion.div
            aria-hidden="true"
            initial={reduce ? false : { scaleX: 0, opacity: 0 }}
            whileInView={{ scaleX: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1.1, ease: EASE_OUT_EXPO }}
            className="h-px w-full origin-center bg-gradient-to-r from-transparent via-[#b3c7ff]/35 to-transparent"
          />

          <dl className="grid grid-cols-2 gap-x-6 gap-y-10 py-12 sm:grid-cols-3 lg:grid-cols-5 lg:gap-0 lg:py-16">
            {METRICS.map((m, i) => (
              <motion.div
                key={m.label}
                initial={reduce ? false : { opacity: 0, y: 28, filter: "blur(6px)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.85, delay: reduce ? 0 : i * 0.08, ease: EASE_OUT_EXPO }}
                whileHover={reduce ? undefined : { y: -4 }}
                className="group relative flex flex-col items-center justify-center px-4 text-center lg:border-r lg:border-white/[0.08] lg:last:border-r-0"
              >
                <dd className="bg-gradient-to-b from-white via-white to-[#b3c7ff]/90 bg-clip-text font-satoshi text-[38px] font-bold leading-none tracking-[-0.03em] text-transparent sm:text-[48px] xl:text-[56px]">
                  <AnimatedCounter value={m.value} prefix={m.prefix} suffix={m.suffix} duration={1.7 + i * 0.1} />
                </dd>
                <motion.span
                  aria-hidden="true"
                  initial={reduce ? false : { scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.7, delay: reduce ? 0 : 0.25 + i * 0.08, ease: EASE_OUT_EXPO }}
                  className="mt-3.5 h-[1.5px] w-7 origin-center bg-[#5b7cff]/60 transition-all duration-300 group-hover:w-12 group-hover:bg-[#b3c7ff]"
                />
                <dt className="mt-3 font-satoshi text-[13px] font-medium uppercase tracking-[0.16em] text-[#b3c7ff]/80 transition-colors duration-300 group-hover:text-white">
                  {m.label}
                </dt>
              </motion.div>
            ))}
          </dl>

          {/* Sweeping bottom architectural hairline */}
          <motion.div
            aria-hidden="true"
            initial={reduce ? false : { scaleX: 0, opacity: 0 }}
            whileInView={{ scaleX: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1.1, delay: 0.15, ease: EASE_OUT_EXPO }}
            className="h-px w-full origin-center bg-gradient-to-r from-transparent via-[#b3c7ff]/35 to-transparent"
          />
        </div>
      </div>
    </section>
  );
}
