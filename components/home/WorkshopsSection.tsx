// Home "Workshops" section (Figma 410:2298): heading, snap-scrolling card carousel (drag/swipe/keys), progress bar.
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { KeyboardEvent, MouseEvent, PointerEvent } from "react";
import { motion, useMotionValue, useReducedMotion } from "framer-motion";
import WorkshopCard from "@/components/home/WorkshopCard";
import { WORKSHOPS } from "@/data/workshops";
import { cn } from "@/lib/cn";
import SplitText from "@/components/ui/SplitText";

const INITIAL_INDEX = Math.max(0, WORKSHOPS.findIndex(w => w.id === "fundraising-101"));
const PROGRESS_WIDTH = 200;
const THUMB_WIDTH = PROGRESS_WIDTH / WORKSHOPS.length;

export default function WorkshopsSection() {
  const reduce = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(INITIAL_INDEX);
  const thumbOffset = useMotionValue(INITIAL_INDEX * THUMB_WIDTH);
  const [dragging, setDragging] = useState(false);
  const drag = useRef({ startX: 0, startScroll: 0, moved: 0, pointerId: -1 });

  /** Distance between two neighbouring cards (card width + gap). */
  const step = useCallback(() => {
    const track = trackRef.current;
    const cards = track?.children;
    if (!track || !cards || cards.length < 2) return track?.clientWidth ?? 1;
    return (cards[1] as HTMLElement).offsetLeft - (cards[0] as HTMLElement).offsetLeft;
  }, []);

  const goTo = useCallback(
    (index: number, smooth = true) => {
      const track = trackRef.current;
      if (!track) return;
      const clamped = Math.max(0, Math.min(WORKSHOPS.length - 1, index));
      track.scrollTo({ left: clamped * step(), behavior: smooth && !reduce ? "smooth" : "auto" });
    },
    [reduce, step],
  );

  const sync = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const max = track.scrollWidth - track.clientWidth;
    thumbOffset.set(max > 0 ? (track.scrollLeft / max) * (PROGRESS_WIDTH - THUMB_WIDTH) : 0);
    setActive(Math.max(0, Math.min(WORKSHOPS.length - 1, Math.round(track.scrollLeft / step()))));
  }, [step, thumbOffset]);

  const activeRef = useRef(active);
  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  // Open on fundraising and keep the selected workshop centered across resizes.
  const initialised = useRef(false);
  useEffect(() => {
    if (!initialised.current) {
      initialised.current = true;
      goTo(INITIAL_INDEX, false);
      sync();
    }
    const onResize = () => goTo(activeRef.current, false);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [goTo, sync]);

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      goTo(active + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      goTo(active - 1);
    }
  };

  // Mouse drag (touch & trackpad use native scrolling + snap).
  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || e.button !== 0 || !trackRef.current) return;
    drag.current = { startX: e.clientX, startScroll: trackRef.current.scrollLeft, moved: 0, pointerId: e.pointerId };
    setDragging(true);
  };
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragging || !trackRef.current) return;
    const dx = e.clientX - drag.current.startX;
    drag.current.moved = Math.max(drag.current.moved, Math.abs(dx));
    if (drag.current.moved > 4 && !trackRef.current.hasPointerCapture(e.pointerId)) trackRef.current.setPointerCapture(e.pointerId);
    trackRef.current.scrollLeft = drag.current.startScroll - dx;
  };
  const endDrag = () => {
    if (!dragging || !trackRef.current) return;
    setDragging(false);
    const track = trackRef.current;
    const dx = track.scrollLeft - drag.current.startScroll;
    const base = Math.round(drag.current.startScroll / step());
    // A short flick is enough to move one card.
    const target = Math.abs(dx) > 60 ? base + Math.sign(dx) * Math.max(1, Math.round(Math.abs(dx) / step())) : base;
    requestAnimationFrame(() => goTo(target));
  };
  const onClickCapture = (e: MouseEvent<HTMLDivElement>) => {
    if (e.detail && drag.current.moved > 4) {
      e.preventDefault();
      e.stopPropagation();
      drag.current.moved = 0;
    }
  };

  return (
    <section id="workshops" aria-labelledby="workshops-title" className="relative w-full scroll-mt-[96px] overflow-x-clip pb-16 lg:pb-[112px]">
      <div className="relative mx-auto w-full max-w-[1440px] px-5 pt-[48px] md:px-10 md:pt-[64px] lg:px-[80px] min-[1440px]:pt-[80px]">
        <h2
          id="workshops-title"
          className="whitespace-nowrap font-satoshi text-[clamp(26px,8.6vw,36px)] font-bold leading-[normal] text-white md:text-[48px] min-[1440px]:text-[56px]"
        >
          <SplitText text="Workshops" />
        </h2>
      </div>

      <div
        id="home-workshops-track"
        ref={trackRef}
        role="region"
        aria-roledescription="carousel"
        aria-label="Workshops"
        tabIndex={0}
        onScroll={sync}
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerLeave={e => { if (!e.currentTarget.hasPointerCapture(e.pointerId)) endDrag(); }}
        onClickCapture={onClickCapture}
        className={cn(
          "relative mt-6 flex items-stretch pt-2 gap-[16px] overflow-x-auto overscroll-x-contain px-5 [scrollbar-width:none] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#b3c7ff] md:gap-6 md:px-[max(8%,calc(50%-600px))] lg:mt-14 [&::-webkit-scrollbar]:hidden",
          dragging ? "cursor-grabbing select-none" : "cursor-grab snap-x snap-mandatory",
        )}
      >
        {WORKSHOPS.map((workshop, i) => (
          <div
            key={workshop.id}
            role="group"
            onFocus={() => { if (active !== i) goTo(i); }}
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${WORKSHOPS.length}: ${workshop.title}`}
            className={cn(
              "w-full shrink-0 snap-center transition-opacity duration-300",
              i === active ? "opacity-100" : "opacity-50",
            )}
          >
            <WorkshopCard workshop={workshop} />
          </div>
        ))}
      </div>

      <div
        aria-hidden="true"
        className="relative mx-auto mt-[32px] h-[3px] overflow-clip bg-[rgba(255,255,255,0.12)] md:mt-[48px]"
        style={{ width: PROGRESS_WIDTH }}
      >
        <motion.div
          className="absolute top-0 h-[3px] bg-[#b3c7ff]"
          style={{ width: THUMB_WIDTH, x: thumbOffset }}
        />
      </div>
    </section>
  );
}
