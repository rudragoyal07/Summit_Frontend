// Home "Entertainment Nights" section: past-edition highlights with editorial spotlight focus hover and calm reveal motion.
"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { EASE_OUT_EXPO } from "@/components/ui/Reveal";
import SplitText from "@/components/ui/SplitText";
import { PAST_ENTERTAINMENT } from "@/data/entertainment";
import { cn } from "@/lib/cn";

export default function EntertainmentSection() {
  const reduce = useReducedMotion();
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section
      id="entertainment"
      aria-labelledby="entertainment-heading"
      className="relative w-full scroll-mt-[96px] py-[72px] lg:py-[112px]"
    >
      <div className="mx-auto w-full max-w-[1440px] px-[20px] sm:px-[40px] lg:px-[80px]">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-[540px]">
            <h2
              id="entertainment-heading"
              className="font-satoshi text-[36px] font-bold leading-[1.1] text-white sm:text-[48px] lg:text-[56px]"
            >
              <SplitText text="Entertainment Nights" />
            </h2>
            <p className="mt-3 font-rubik text-[15.5px] leading-[1.6] text-white/60">
              When the sessions wrap, campus comes alive. A look back at the artists and shows from our past editions.
            </p>
          </div>

          <p className="font-satoshi text-[14px] font-medium text-[#b3c7ff]/80">
            Past Editions · 2027 Lineup Soon
          </p>
        </div>

        <ul
          className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          onMouseLeave={() => setHoveredId(null)}
        >
          {PAST_ENTERTAINMENT.map((act, i) => {
            const isDimmed = hoveredId !== null && hoveredId !== act.id;
            return (
              <motion.li
                key={act.id}
                initial={reduce ? false : { opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.75, delay: reduce ? 0 : (i % 3) * 0.08, ease: EASE_OUT_EXPO }}
                onMouseEnter={() => setHoveredId(act.id)}
                className={cn(
                  "group relative aspect-[4/3] overflow-hidden rounded-[6px] border border-white/[0.1] bg-[#060d24] transition-[opacity,border-color,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
                  isDimmed ? "lg:opacity-55" : "opacity-100 hover:-translate-y-1 hover:border-white/30",
                )}
              >
                {/* Full-bleed stage photography with subtle zoom settle */}
                <motion.div
                  initial={reduce ? false : { scale: 1.07 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 1.1, delay: reduce ? 0 : (i % 3) * 0.08, ease: EASE_OUT_EXPO }}
                  className="absolute inset-0"
                >
                  <Image
                    src={act.image}
                    alt={`${act.name} — ${act.category}`}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                  />
                </motion.div>

                {/* Clean bottom atmospheric vignette for razor-sharp typography */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#000718]/95 via-[#000718]/35 to-transparent transition-opacity duration-500 group-hover:from-[#000718]/90"
                />

                {/* Minimal editorial caption anchored cleanly at the bottom */}
                <div className="absolute inset-x-0 bottom-0 z-[1] p-6 sm:p-7">
                  <p className="font-satoshi text-[12.5px] font-medium tracking-[0.04em] text-[#b3c7ff]">
                    {act.category}
                  </p>
                  <h3 className="mt-1 font-satoshi text-[24px] font-bold leading-tight text-white sm:text-[26px]">
                    {act.name}
                  </h3>
                  <p className="mt-2 line-clamp-2 font-rubik text-[13.5px] leading-[1.55] text-white/65 transition-colors duration-300 group-hover:text-white/80">
                    {act.caption}
                  </p>
                </div>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
