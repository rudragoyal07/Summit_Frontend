// Home "Competitions" section: shows 6 competitions upfront with an inline Show More toggle (zero hub redirect).
"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import EventCard from "@/components/home/EventCard";
import { EASE_OUT_EXPO } from "@/components/ui/Reveal";
import SplitText from "@/components/ui/SplitText";
import { EVENTS } from "@/data/events";
import { cn } from "@/lib/cn";

const INITIAL_COUNT = 6;

export default function EventsSection() {
  const [expanded, setExpanded] = useState(false);
  const reduce = useReducedMotion();
  const visibleEvents = expanded ? EVENTS : EVENTS.slice(0, INITIAL_COUNT);
  const remaining = Math.max(0, EVENTS.length - INITIAL_COUNT);

  return (
    <section id="events" aria-labelledby="events-heading" className="relative w-full scroll-mt-[96px] py-[72px] lg:py-[112px]">
      <div className="mx-auto w-full max-w-[1440px] px-[20px] sm:px-[40px] lg:px-[80px]">
        <div className="max-w-[540px]">
          <h2
            id="events-heading"
            className="font-satoshi text-[36px] font-bold leading-[1.1] text-white sm:text-[48px] lg:text-[56px]"
          >
            <SplitText text="Competitions" />
          </h2>
          <p className="mt-3 font-rubik text-[15.5px] leading-[1.6] text-white/60">
            National arenas competing for ₹15L+ in prizes, grants, and investor attention at IIT Roorkee.
          </p>
        </div>

        <ul className="mt-12 grid w-full grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence initial={false} mode="popLayout">
            {visibleEvents.map((event, i) => (
              <motion.li
                key={event.slug}
                layout={!reduce}
                initial={reduce ? false : { opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -12, transition: { duration: 0.2 } }}
                transition={{
                  duration: 0.55,
                  delay: reduce ? 0 : i >= INITIAL_COUNT ? (i - INITIAL_COUNT) * 0.06 : i * 0.04,
                  ease: EASE_OUT_EXPO,
                }}
                className="h-full"
              >
                <EventCard event={event} />
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>

        {remaining > 0 && (
          <div className="mt-12 flex justify-center">
            <motion.button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              whileHover={reduce ? undefined : { y: -2 }}
              whileTap={reduce ? undefined : { scale: 0.98 }}
              className="group inline-flex h-[48px] items-center gap-2.5 rounded-[4px] border border-white/20 bg-white/[0.03] px-7 font-satoshi text-[15px] font-semibold text-white transition-colors duration-300 hover:border-[#b3c7ff]/55 hover:bg-white/[0.07] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b3c7ff]"
            >
              <span>{expanded ? "Show Fewer Competitions" : `Show More Competitions (+${remaining})`}</span>
              <ChevronDown
                className={cn(
                  "size-4 text-[#b3c7ff] transition-transform duration-300",
                  expanded && "rotate-180",
                )}
              />
            </motion.button>
          </div>
        )}
      </div>
    </section>
  );
}
