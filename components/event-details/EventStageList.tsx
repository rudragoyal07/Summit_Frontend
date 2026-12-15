// Minimal, uncluttered competition rounds list: clean hairline rows without nested cards or badge clutter.
"use client";

import { motion, useReducedMotion } from "framer-motion";
import { EASE_OUT_EXPO } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";
import type { EventStage } from "@/data/eventDetails";

interface EventStageListProps {
  stages: EventStage[];
}

export default function EventStageList({ stages }: EventStageListProps) {
  const reduce = useReducedMotion();

  return (
    <ol className="w-full divide-y divide-white/[0.08] border-y border-white/[0.08]">
      {stages.map((stage, i) => (
        <motion.li
          key={stage.round}
          initial={reduce ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.5, delay: reduce ? 0 : i * 0.06, ease: EASE_OUT_EXPO }}
          className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-[120px_minmax(0,1fr)] sm:gap-6"
        >
          <div className="flex items-center gap-2.5 sm:flex-col sm:items-start sm:gap-1">
            <span
              className={cn(
                "font-geist-mono text-[11px] uppercase tracking-[0.14em]",
                stage.active ? "text-[#b3c7ff]" : "text-white/45",
              )}
            >
              {stage.round}
            </span>
            <span className="font-geist-mono text-[11px] text-white/40">{stage.date}</span>
          </div>

          <div className="min-w-0">
            <h3 className="font-satoshi text-[17px] font-semibold leading-snug text-white">{stage.title}</h3>
            <p className="mt-1.5 font-rubik text-[14.5px] leading-[1.6] text-white/65">{stage.description}</p>
          </div>
        </motion.li>
      ))}
    </ol>
  );
}
