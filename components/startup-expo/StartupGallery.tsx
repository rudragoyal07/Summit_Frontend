"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { featuredStartups } from "@/data/startupExpo";
import StartupLogoTile from "./StartupLogoTile";

const control =
  "grid size-10 place-items-center rounded-full border border-white/25 bg-white/[0.04] transition-colors hover:border-[#a9c4ff] hover:bg-[#1e74ff]/25 focus-visible:outline-[#b3c7ff] disabled:opacity-35";

export default function StartupGallery() {
  const list = useRef<HTMLUListElement>(null);
  const [range, setRange] = useState({ first: 0, last: 0 });

  useEffect(() => {
    const row = list.current;
    if (!row) return;

    function updateRange() {
      if (!row || !row.clientWidth) return;
      const gap = parseFloat(getComputedStyle(row).columnGap);
      const step = (row.scrollWidth + gap) / featuredStartups.length;
      const visible = Math.round((row.clientWidth + gap) / step);
      const start = Math.max(0, Math.min(Math.round(row.scrollLeft / step), featuredStartups.length - visible));
      setRange((prev) => prev.first === start + 1 && prev.last === start + visible
        ? prev
        : { first: start + 1, last: start + visible });
    }

    const resize = new ResizeObserver(updateRange);
    resize.observe(row);
    row.addEventListener("scroll", updateRange);
    return () => {
      resize.disconnect();
      row.removeEventListener("scroll", updateRange);
    };
  }, []);

  function move(direction: number) {
    const row = list.current;
    if (!row) return;
    row.scrollBy({ left: direction * row.clientWidth });
  }

  return (
    <div className="mt-7">
      <ul
        id="expo-startup-gallery"
        aria-label="Featured startups from 2026"
        ref={list}
        tabIndex={0}
        className="grid snap-x snap-mandatory auto-cols-[calc(50%_-_8px)] grid-flow-col gap-4 overflow-x-auto rounded-lg focus-visible:outline-[#b3c7ff] motion-safe:scroll-smooth sm:auto-cols-[calc(33.333%_-_11px)] lg:auto-cols-[calc(20%_-_13px)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {featuredStartups.map((startup) => (
          <StartupLogoTile key={startup.logo} startup={startup} />
        ))}
      </ul>
      <div className="mt-4 flex items-center gap-3">
        <span className="font-geist-mono text-xs text-[#b3c7ff]">
          {range.last > 0 && <>{range.first}&ndash;{range.last} of </>}{featuredStartups.length} startups
        </span>
        <div aria-hidden="true" className="mr-2 h-px flex-1 bg-gradient-to-r from-transparent to-[#96b4ff]/40" />
        <button type="button" className={control} aria-label="Previous startups" aria-controls="expo-startup-gallery" onClick={() => move(-1)} disabled={range.first <= 1}>
          <ArrowLeft className="size-5" />
        </button>
        <button type="button" className={control} aria-label="Next startups" aria-controls="expo-startup-gallery" onClick={() => move(1)} disabled={range.last === featuredStartups.length}>
          <ArrowRight className="size-5" />
        </button>
      </div>
    </div>
  );
}
