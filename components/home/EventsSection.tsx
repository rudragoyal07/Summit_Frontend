"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Search } from "lucide-react";
import { useState } from "react";
import EventCard from "@/components/home/EventCard";
import { formatRegistrationCount, useUnstopStats } from "@/lib/useUnstopStats";
import { EASE_OUT_EXPO } from "@/components/ui/Reveal";
import SplitText from "@/components/ui/SplitText";
import { EVENTS } from "@/data/events";

function SectionFrame() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-7 inset-y-8 mx-auto hidden max-w-[1384px] border-2 border-[#eeeeff]/25 lg:block">
      {["left-0 top-0", "right-0 top-0", "left-0 bottom-0", "right-0 bottom-0"].map(position => (
        <svg key={position} viewBox="0 0 52 52" className={`absolute -m-[27px] size-[52px] text-[#eeeeff]/50 ${position}`}>
          <path d="M0 26h19m14 0h19M26 0v19m0 14v19" fill="none" stroke="currentColor" strokeWidth="3" />
        </svg>
      ))}
    </div>
  );
}

export default function EventsSection() {
  const [query, setQuery] = useState("");
  const unstopStats = useUnstopStats();
  const reduce = useReducedMotion();
  const term = query.trim().toLowerCase();
  const results = EVENTS.filter(event => event.title.toLowerCase().includes(term));

  return (
    <section id="events" aria-labelledby="events-heading" className="relative w-full scroll-mt-[96px] py-16 lg:pb-16 lg:pt-20">
      <SectionFrame />
      <div className="relative mx-auto w-full max-w-[1440px] px-5 sm:px-10 lg:px-16 xl:px-20">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <h2 id="events-heading" className="font-satoshi text-[36px] font-bold leading-[1.1] text-white sm:text-[48px] lg:text-[56px]">
            <SplitText text="Events" />
          </h2>
          <label className="flex items-center gap-3 rounded border border-white/[.16] bg-[#0a1430]/90 px-3 py-3.5 text-[#b3c7ff] lg:bg-white/[.06] lg:backdrop-blur-md transition-colors focus-within:border-[#b3c7ff] sm:w-[320px] lg:w-[380px]">
            <Search className="size-[18px]" aria-hidden="true" />
            <input
              type="search"
              aria-label="Search events"
              aria-controls="event-results"
              placeholder="Search events"
              autoComplete="off"
              value={query}
              onChange={e => setQuery(e.target.value)}
              className="min-w-0 flex-1 bg-transparent font-satoshi text-base leading-5 text-white outline-none placeholder:text-white/50"
            />
          </label>
        </div>

        <ul id="event-results" className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-10 lg:grid-cols-3">
          <AnimatePresence initial={false} mode="popLayout">
            {results.map((event, i) => (
              <motion.li
                key={event.slug}
                initial={reduce ? false : { opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -12, transition: { duration: 0.2 } }}
                transition={{ duration: 0.55, delay: reduce || term ? 0 : (i % 3) * 0.06, ease: EASE_OUT_EXPO }}
              >
                <EventCard event={event} liveRegistered={unstopStats[event.slug]?.registered ? formatRegistrationCount(unstopStats[event.slug].registered) : undefined} />
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>

        {term && (
          <p role="status" className={results.length ? "sr-only" : "py-14 text-center text-[#b3c7ff]"}>
            {results.length ? `${results.length} matching events` : "No matching events. Try another name."}
          </p>
        )}
      </div>
    </section>
  );
}
