// Home "Workshops" section (Figma 410:2298): grid decor, heading + arrows, snap-scrolling card carousel (drag/swipe/keys), progress bar.
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { KeyboardEvent, MouseEvent, PointerEvent } from "react";
import { useReducedMotion } from "framer-motion";
import ConstructionGridDecor from "@/components/home/ConstructionGridDecor";
import WorkshopCard from "@/components/home/WorkshopCard";
import WorkshopsCarouselArrows from "@/components/home/WorkshopsCarouselArrows";
import { HOME_WORKSHOPS, HOME_WORKSHOPS_INITIAL_INDEX } from "@/data/homeWorkshops";
import { cn } from "@/lib/cn";
import SplitText from "@/components/ui/SplitText";

const TRACK_ID = "home-workshops-track";
const PROGRESS_WIDTH = 200;
const THUMB_WIDTH = PROGRESS_WIDTH / HOME_WORKSHOPS.length;

export default function WorkshopsSection() {
  const reduce = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(HOME_WORKSHOPS_INITIAL_INDEX);
  const [progress, setProgress] = useState(HOME_WORKSHOPS_INITIAL_INDEX / Math.max(HOME_WORKSHOPS.length - 1, 1));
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
      const clamped = Math.max(0, Math.min(HOME_WORKSHOPS.length - 1, index));
      track.scrollTo({ left: clamped * step(), behavior: smooth && !reduce ? "smooth" : "auto" });
    },
    [reduce, step],
  );

  const sync = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const max = track.scrollWidth - track.clientWidth;
    setProgress(max > 0 ? track.scrollLeft / max : 0);
    setActive(Math.round(track.scrollLeft / step()));
  }, [step]);

  const activeRef = useRef(active);
  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  // Start with the 2nd card centred, as in Figma (once); keep the active card centred on resize.
  const initialised = useRef(false);
  useEffect(() => {
    if (!initialised.current) {
      initialised.current = true;
      goTo(HOME_WORKSHOPS_INITIAL_INDEX, false);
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
    if (drag.current.moved > 4) {
      e.preventDefault();
      e.stopPropagation();
      drag.current.moved = 0;
    }
  };

  return (
    <section aria-labelledby="workshops-title" className="relative w-full overflow-hidden pb-[64px] min-[1440px]:h-[800px] min-[1440px]:pb-0">
      <div className="relative mx-auto w-full max-w-[1440px]">
        <ConstructionGridDecor className="absolute left-0 top-0 h-auto w-[300px] md:w-[428px]" />
        <div className="relative flex items-start justify-between gap-4 px-5 pt-[48px] md:px-10 md:pt-[64px] min-[1440px]:px-[80px] min-[1440px]:pt-[80px]">
          <h2
            id="workshops-title"
            className="whitespace-nowrap font-satoshi text-[40px] font-bold leading-[normal] text-white md:text-[48px] min-[1440px]:text-[56px]"
          >
            <SplitText text="Workshops" />
          </h2>
          <WorkshopsCarouselArrows
            controls={TRACK_ID}
            onPrev={() => goTo(active - 1)}
            onNext={() => goTo(active + 1)}
            canPrev={active > 0}
            canNext={active < HOME_WORKSHOPS.length - 1}
            className="mt-[6px] md:mt-[12px] min-[1440px]:mt-[24px]"
          />
        </div>
      </div>

      <div
        id={TRACK_ID}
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
        onClickCapture={onClickCapture}
        className={cn(
          "relative mt-8 flex items-stretch gap-[16px] overflow-x-auto overscroll-x-contain px-8 [scrollbar-width:none] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#b3c7ff] md:gap-[24px] md:px-[64px] min-[1440px]:mt-[64px] min-[1440px]:px-[calc(50%-600px)] [&::-webkit-scrollbar]:hidden",
          dragging ? "cursor-grabbing select-none" : "cursor-grab snap-x snap-mandatory",
        )}
      >
        {HOME_WORKSHOPS.map((workshop, i) => (
          <div
            key={workshop.id}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${HOME_WORKSHOPS.length}: ${workshop.title}`}
            className={cn(
              "w-[calc(100vw-64px)] shrink-0 snap-center transition-opacity duration-300 md:w-[calc(100vw-128px)] min-[1440px]:w-[1200px]",
              i === active ? "opacity-100" : "opacity-50",
            )}
          >
            <WorkshopCard workshop={workshop} className="h-full" />
          </div>
        ))}
      </div>

      <div
        aria-hidden="true"
        className="relative mx-auto mt-[32px] h-[3px] overflow-clip bg-[rgba(255,255,255,0.12)] md:mt-[48px]"
        style={{ width: PROGRESS_WIDTH }}
      >
        <div
          className="absolute top-0 h-[3px] bg-[#b3c7ff]"
          style={{ width: THUMB_WIDTH, left: progress * (PROGRESS_WIDTH - THUMB_WIDTH) }}
        />
      </div>
    </section>
  );
}
