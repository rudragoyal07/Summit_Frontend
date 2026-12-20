"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Search } from "lucide-react";
import { useState } from "react";
import EventCard from "@/components/home/EventCard";
import { formatRegistrationCount, useUnstopStats } from "@/lib/useUnstopStats";
import { EASE_OUT_EXPO } from "@/components/ui/Reveal";
import SplitText from "@/components/ui/SplitText";
import { EVENTS } from "@/data/events";

// Keep the six featured slots in the reference order, using the current catalog.
const featured = ["ideastorm", "productathon", "case-quest", "dataforge", "mind-the-product", "coming-soon"];
const catalog = [
  ...featured.flatMap(slug => EVENTS.filter(event => event.slug === slug)),
  ...EVENTS.filter(event => !featured.includes(event.slug)),
];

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
  const [expanded, setExpanded] = useState(false);
  const unstopStats = useUnstopStats();
  const reduce = useReducedMotion();
  const term = query.trim().toLowerCase();
  const results = catalog.filter(event => event.title.toLowerCase().includes(term));
  const visible = expanded || term ? results : results.slice(0, featured.length);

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
            {visible.map((event, i) => (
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

        {term ? (
          <p role="status" className={results.length ? "sr-only" : "py-14 text-center text-[#b3c7ff]"}>
            {results.length ? `${results.length} matching events` : "No matching events. Try another name."}
          </p>
        ) : catalog.length > featured.length && (
          <div className="mt-10 flex justify-center">
            <motion.button
              type="button"
              whileHover={reduce ? undefined : { y: -2 }}
              whileTap={reduce ? undefined : { scale: .98 }}
              aria-expanded={expanded}
              aria-controls="event-results"
              onClick={() => setExpanded(prev => !prev)}
              className="group inline-flex items-center gap-2 border-b border-[#b2c7ff]/40 py-1.5 font-rubik text-[15px] font-medium text-[#b3c7ff] transition-colors hover:text-white focus-visible:outline-[#b3c7ff]"
            >
              {expanded ? "Show fewer events" : "View all events"}
              <ArrowRight aria-hidden="true" className={`size-4 transition-transform ${expanded ? "-rotate-90" : "group-hover:translate-x-1"}`} />
            </motion.button>
          </div>
        )}
      </div>
    </section>
  );
}
