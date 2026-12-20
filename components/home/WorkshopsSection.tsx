"use client";

import { useCallback, useLayoutEffect, useRef, useState } from "react";
import type { KeyboardEvent, PointerEvent } from "react";
import { motion, useMotionValue, useReducedMotion } from "framer-motion";
import WorkshopCard from "@/components/home/WorkshopCard";
import { PREVIOUS_WORKSHOPS } from "@/data/previousWorkshops";
import { cn } from "@/lib/cn";
import SplitText from "@/components/ui/SplitText";

const COUNT = PREVIOUS_WORKSHOPS.length;
const PROGRESS_WIDTH = 200;
const THUMB_WIDTH = PROGRESS_WIDTH / COUNT;

// One extra slide to swipe onto and one to keep the neighbouring card in view.
const BUFFER = 2;
const slides = [
  ...PREVIOUS_WORKSHOPS.slice(-BUFFER),
  ...PREVIOUS_WORKSHOPS,
  ...PREVIOUS_WORKSHOPS.slice(0, BUFFER),
];

function workshopIndex(slot: number) {
  return (slot - BUFFER + COUNT) % COUNT;
}

// Use the whole scroll range so fractional card widths don't accumulate rounding errors.
function step(track: HTMLDivElement) {
  return (track.scrollWidth - track.clientWidth) / (slides.length - 1);
}

export default function WorkshopsSection() {
  const reduce = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);
  const thumbOffset = useMotionValue(0);
  const [dragging, setDragging] = useState(false);
  const drag = useRef({ startX: 0, startScroll: 0 });

  const goTo = useCallback((slot: number) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollTo({ left: slot * step(track), behavior: reduce ? "instant" : "smooth" });
  }, [reduce]);

  useLayoutEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const center = () => {
      track.scrollLeft = (BUFFER + activeRef.current) * step(track);
    };
    center();
    window.addEventListener("resize", center);
    return () => window.removeEventListener("resize", center);
  }, []);

  const sync = () => {
    const track = trackRef.current;
    if (!track) return;
    const width = step(track);
    if (!width) return;
    const position = track.scrollLeft / width;
    const slot = Math.round(position);
    const index = workshopIndex(slot);
    activeRef.current = index;
    setActive(index);
    const progress = Math.max(0, Math.min(COUNT - 1, index + position - slot));
    thumbOffset.set(progress * THUMB_WIDTH);

    // When a copy snaps into place, switch to its identical original without animating.
    if (slot !== BUFFER + index && Math.abs(track.scrollLeft - slot * width) <= 1) {
      const before = track.scrollLeft;
      track.scrollLeft = (BUFFER + index) * width;
      if (dragging) drag.current.startScroll += track.scrollLeft - before;
    }
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const track = e.currentTarget;
    const slot = Math.round(track.scrollLeft / step(track));
    goTo(slot + (e.key === "ArrowRight" ? 1 : -1));
  };

  // Mouse drag (touch & trackpad use native scrolling + snap).
  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || e.button !== 0 || !trackRef.current) return;
    drag.current = { startX: e.clientX, startScroll: trackRef.current.scrollLeft };
    setDragging(true);
  };
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragging || !trackRef.current) return;
    const dx = e.clientX - drag.current.startX;
    if (Math.abs(dx) > 4 && !trackRef.current.hasPointerCapture(e.pointerId)) trackRef.current.setPointerCapture(e.pointerId);
    trackRef.current.scrollLeft = drag.current.startScroll - dx;
  };
  const endDrag = () => {
    if (!dragging || !trackRef.current) return;
    setDragging(false);
    const track = trackRef.current;
    const dx = track.scrollLeft - drag.current.startScroll;
    const base = Math.round(drag.current.startScroll / step(track));
    // A short flick is enough to move one card.
    const target = Math.abs(dx) > 60 ? base + Math.sign(dx) * Math.max(1, Math.round(Math.abs(dx) / step(track))) : base;
    requestAnimationFrame(() => goTo(target));
  };

  return (
    <section id="workshops" aria-labelledby="workshops-title" className="relative w-full scroll-mt-[96px] overflow-x-clip pb-16 lg:pb-[112px]">
      <div className="relative mx-auto w-full max-w-[1440px] px-5 pt-[48px] md:px-10 md:pt-[64px] lg:px-[80px] min-[1440px]:pt-[80px]">
        <h2
          id="workshops-title"
          className="text-balance font-satoshi text-[clamp(28px,8vw,36px)] font-bold leading-[1.15] text-white md:text-[48px] min-[1440px]:text-[56px]"
        >
          <SplitText text="Previous Year Workshops" />
        </h2>
      </div>

      <div
        id="home-workshops-track"
        ref={trackRef}
        role="region"
        aria-roledescription="carousel"
        aria-labelledby="workshops-title"
        tabIndex={0}
        onScroll={sync}
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerLeave={e => { if (!e.currentTarget.hasPointerCapture(e.pointerId)) endDrag(); }}
        className={cn(
          "relative mt-6 flex items-stretch pt-2 gap-[16px] overflow-x-auto overscroll-x-contain px-5 [scrollbar-width:none] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#b3c7ff] md:gap-6 md:px-[max(8%,calc(50%-600px))] lg:mt-14 [&::-webkit-scrollbar]:hidden",
          dragging ? "cursor-grabbing select-none" : "cursor-grab snap-x snap-mandatory",
        )}
      >
        {slides.map((workshop, slot) => {
          const index = workshopIndex(slot);
          return (
            <div
              key={slot}
              role="group"
              aria-hidden={slot !== BUFFER + index || undefined}
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${COUNT}: ${workshop.title} with ${workshop.host}`}
              className={cn(
                "w-full shrink-0 snap-center snap-always transition-opacity duration-300",
                index === active ? "opacity-100" : "opacity-50",
              )}
            >
              <WorkshopCard workshop={workshop} />
            </div>
          );
        })}
      </div>

      <div aria-hidden="true" className="mx-auto mt-8 h-[3px] overflow-clip bg-white/[.12] md:mt-12" style={{ width: PROGRESS_WIDTH }}>
        <motion.div className="h-full bg-[#b3c7ff]" style={{ width: THUMB_WIDTH, x: thumbOffset }} />
      </div>
    </section>
  );
}
