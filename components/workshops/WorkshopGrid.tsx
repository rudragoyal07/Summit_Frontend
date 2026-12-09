"use client";
// Interactive workshops listing: owns filter/search/paging state, renders toolbar, card grid, empty state and Load more.
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useMemo, useState } from "react";
import LoadMoreButton from "@/components/workshops/LoadMoreButton";
import WorkshopGridCard from "@/components/workshops/WorkshopGridCard";
import WorkshopsToolbar from "@/components/workshops/WorkshopsToolbar";
import { WORKSHOP_DAY_FILTERS, WORKSHOPS, WORKSHOPS_PAGE_SIZE, type Workshop, type WorkshopDay } from "@/data/workshops";
import { EASE_OUT_EXPO } from "@/components/ui/Reveal";

const GRID_ID = "workshop-results";

function matches(w: Workshop, day: WorkshopDay | null, q: string): boolean {
  if (day !== null && w.day !== day) return false;
  if (!q) return true;
  return `${w.title} ${w.host} ${w.description}`.toLowerCase().includes(q);
}

export default function WorkshopGrid() {
  const reduce = useReducedMotion();
  const [day, setDay] = useState<WorkshopDay | null>(null);
  const [query, setQuery] = useState("");
  const [visible, setVisible] = useState(WORKSHOPS_PAGE_SIZE);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return WORKSHOPS.filter((w) => matches(w, day, q));
  }, [day, query]);

  const shown = filtered.slice(0, visible);
  const remaining = filtered.length - shown.length;

  // Any change to the filters starts paging again from the first batch.
  const changeDay = (d: WorkshopDay | null) => {
    setDay(d);
    setVisible(WORKSHOPS_PAGE_SIZE);
  };
  const changeQuery = (q: string) => {
    setQuery(q);
    setVisible(WORKSHOPS_PAGE_SIZE);
  };
  const reset = () => {
    changeDay(null);
    setQuery("");
  };

  return (
    <div className="mt-[32px] w-full lg:mt-[43px]">
      <WorkshopsToolbar
        filters={WORKSHOP_DAY_FILTERS}
        activeDay={day}
        onDayChange={changeDay}
        query={query}
        onQueryChange={changeQuery}
        controls={GRID_ID}
      />

      <p className="sr-only" aria-live="polite">
        {filtered.length === 0 ? "No workshops found" : `Showing ${shown.length} of ${filtered.length} workshops`}
      </p>

      {filtered.length === 0 ? (
        <div
          id={GRID_ID}
          className="mt-[48px] flex flex-col items-center gap-[16px] rounded-[6px] border border-dashed border-[rgba(255,255,255,0.16)] bg-[rgba(255,255,255,0.02)] px-[24px] py-[64px] text-center"
        >
          <p className="font-geist-mono text-[12px] font-medium tracking-[0.96px] text-[rgba(178,199,255,0.75)]">[ NO MATCHES ]</p>
          <p className="max-w-[460px] font-rubik text-[15px] leading-[1.5] text-[rgba(255,255,255,0.7)]">
            No workshops match your search. Try another keyword or day.
          </p>
          <button
            type="button"
            onClick={reset}
            className="rounded-[4px] border border-solid border-[rgba(255,255,255,0.3)] bg-[rgba(255,255,255,0.04)] px-[20px] py-[10px] font-rubik text-[14px] font-medium text-white transition-colors hover:bg-[rgba(255,255,255,0.1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b3c7ff]"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <motion.ul
          id={GRID_ID}
          layout={!reduce}
          className="mt-[32px] grid grid-cols-1 gap-[20px] md:grid-cols-2 lg:mt-[48px] lg:grid-cols-3 lg:gap-[25px]"
        >
          <AnimatePresence mode="popLayout">
            {shown.map((w, i) => (
              <motion.li
                key={w.id}
                layout={!reduce}
                initial={reduce ? false : { opacity: 0, y: 32, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)", transitionEnd: { filter: "none" } }}
                exit={reduce ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.8, ease: EASE_OUT_EXPO, delay: (i % 3) * 0.07, layout: { duration: 0.5, ease: EASE_OUT_EXPO } }}
                className="flex"
              >
                <WorkshopGridCard workshop={w} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      )}

      {remaining > 0 && (
        <div className="mt-[48px] flex justify-center lg:mt-[77px]">
          <LoadMoreButton
            onClick={() => setVisible((v) => v + WORKSHOPS_PAGE_SIZE)}
            remaining={remaining}
            controls={GRID_ID}
          />
        </div>
      )}
    </div>
  );
}
