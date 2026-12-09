// Home "Events" section (Figma 410:2189): heading + live search, grid of 3D-tilt event cards, "View all events" link.
"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import EventCard from "@/components/home/EventCard";
import { EVENTS } from "@/data/events";
import { ROUTES } from "@/lib/routes";
import SplitText from "@/components/ui/SplitText";
import Reveal from "@/components/ui/Reveal";

/** Thin bracket-cornered frame around the section (Figma 410:2115, 1440×1051.2 at page y 1185.4, opacity 0.7). */
function CornerMark({ dim }: { dim?: boolean }) {
  const bar = dim ? "bg-[rgba(238,238,255,0.6)]" : "bg-[#eef]";
  return (
    <span aria-hidden="true" className="absolute size-[57.6px]">
      <span className={`absolute left-[27px] top-0 h-[21.6px] w-[3.6px] ${bar}`} />
      <span className={`absolute left-[27px] top-[36px] h-[21.6px] w-[3.6px] ${bar}`} />
      <span className={`absolute left-0 top-[27px] h-[3.6px] w-[21.6px] ${bar}`} />
      <span className={`absolute left-[36px] top-[27px] h-[3.6px] w-[21.6px] ${bar}`} />
    </span>
  );
}

function SectionFrame() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-[20.4px] bottom-[-30.6px] mx-auto hidden w-full max-w-[1440px] opacity-70 lg:block">
      <div className="absolute inset-[27px] border-[2.88px] border-solid border-[#eef] opacity-40" />
      <div className="absolute size-[57.6px] left-0 top-0">
        <CornerMark />
      </div>
      <div className="absolute size-[57.6px] right-0 top-0">
        <CornerMark dim />
      </div>
      <div className="absolute size-[57.6px] bottom-0 left-0">
        <CornerMark />
      </div>
      <div className="absolute size-[57.6px] bottom-0 right-0">
        <CornerMark dim />
      </div>
    </div>
  );
}

export default function EventsSection() {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? EVENTS.filter((e) => e.title.toLowerCase().includes(q)) : EVENTS;
  }, [query]);

  return (
    <section id="events" aria-labelledby="events-heading" className="relative w-full scroll-mt-[96px] min-[1440px]:h-[1041px]">
      <SectionFrame />
      <div className="relative mx-auto flex w-full max-w-[1440px] flex-col items-start gap-[32px] px-[20px] pb-[72px] pt-[56px] sm:px-[40px] lg:gap-[40px] lg:px-[64px] lg:pb-[120px] lg:pt-[80px] min-[1440px]:px-[80px]">
        <div className="flex w-full flex-col items-start gap-[20px] sm:flex-row sm:items-end sm:justify-between">
          <h2 id="events-heading" className="whitespace-nowrap font-satoshi text-[40px] font-bold leading-[normal] text-white sm:text-[48px] lg:text-[56px]">
            <SplitText text="Events" />
          </h2>
          <label className="flex w-full items-center gap-[12px] overflow-clip rounded-[4px] border border-solid border-[rgba(255,255,255,0.16)] bg-[rgba(255,255,255,0.06)] px-[12px] py-[14px] backdrop-blur-[8px] transition-colors focus-within:border-[rgba(179,199,255,0.6)] sm:w-[320px] lg:w-[380px]">
            <Image src="/icons/home/events-icon-search.svg" alt="" width={18} height={18} unoptimized className="size-[18px] shrink-0" />
            <span className="sr-only">Search events</span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search events"
              autoComplete="off"
              className="h-[20px] min-w-0 flex-1 appearance-none bg-transparent font-satoshi text-[15px] font-normal leading-[20px] text-[rgba(255,255,255,0.85)] outline-none placeholder:text-[rgba(255,255,255,0.5)] [&::-webkit-search-cancel-button]:hidden"
            />
          </label>
        </div>

        {filtered.length > 0 ? (
          <ul className="grid w-full grid-cols-1 gap-[25px] sm:grid-cols-2 xl:grid-cols-3">
            {filtered.map((event, i) => (
              <Reveal as="li" key={event.slug} delay={(i % 3) * 0.08 + Math.floor(i / 3) * 0.06}>
                <EventCard event={event} />
              </Reveal>
            ))}
          </ul>
        ) : (
          <p role="status" className="w-full rounded-[12px] border border-dashed border-[rgba(255,255,255,0.12)] px-[24px] py-[64px] text-center font-rubik text-[15px] text-[rgba(255,255,255,0.7)]">
            No events match &ldquo;{query.trim()}&rdquo;. Try another name.
          </p>
        )}

        <div className="flex w-full justify-center">
          <Link
            href={ROUTES.events}
            onClick={() => setQuery("")}
            className="flex items-center gap-[8px] border-b border-solid border-[rgba(178,199,255,0.4)] py-[6px] transition-colors hover:border-[#b3c7ff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b3c7ff]"
          >
            <span className="whitespace-nowrap font-rubik text-[15px] font-medium leading-[normal] text-[#b3c7ff]">View all events</span>
            <Image src="/icons/home/events-icon-arrow-right.svg" alt="" width={16} height={16} unoptimized className="size-[16px] shrink-0" />
          </Link>
        </div>
      </div>
    </section>
  );
}
