"use client";
// Home "United Network of E-Cells" (Figma 410:2441): auto-scrolling card loop with arrow nudges, a looping progress bar and right fade.
import Image from "next/image";
import { useRef, useState } from "react";
import {
  animate,
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useTransform,
  type AnimationPlaybackControls,
} from "framer-motion";
import ECellCard from "@/components/home/ECellCard";
import { ecells } from "@/data/ecells";
import SplitText from "@/components/ui/SplitText";

/** Card width (296) + gap (24). */
const STEP = 320;
const LOOP = STEP * ecells.length;
/** Auto-scroll speed in px per second. */
const SPEED = 40;
/** Copies of the card set rendered so the track always covers the viewport, even on ultra-wide screens. */
const COPIES = 3;
const PROGRESS_WIDTH = 200;

/** Normalise a track offset into (-LOOP, 0]. */
function wrap(value: number): number {
  const r = value % LOOP;
  return r > 0 ? r - LOOP : r;
}

interface ArrowButtonProps {
  direction: "prev" | "next";
  onClick: () => void;
}

function ArrowButton({ direction, onClick }: ArrowButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={direction === "prev" ? "Previous E-Cell" : "Next E-Cell"}
      className="flex size-[48px] shrink-0 items-center justify-center overflow-clip rounded-[4px] border border-solid border-[rgba(255,255,255,0.2)] bg-[rgba(255,255,255,0.05)] transition-colors hover:bg-[rgba(255,255,255,0.1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b3c7ff]"
    >
      <Image
        src={direction === "prev" ? "/icons/home/ecell-arrow-left.svg" : "/icons/home/ecell-arrow-right.svg"}
        alt=""
        width={20}
        height={20}
        className="size-[20px]"
      />
    </button>
  );
}

export default function ECellNetworkSection() {
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  // Only drift while the section is on screen, so the loop costs nothing elsewhere on the page.
  const onScreen = useInView(sectionRef, { margin: "200px 0px" });
  const x = useMotionValue(0);
  const paused = useRef(false);
  const nudging = useRef(false);
  const nudgeAnim = useRef<AnimationPlaybackControls | null>(null);
  const targetRef = useRef(0);
  const [active, setActive] = useState(0);

  useAnimationFrame((_, delta) => {
    if (reduceMotion || !onScreen || paused.current || nudging.current) return;
    x.set(wrap(x.get() - (SPEED * delta) / 1000));
  });

  // The highlighted card is the one nearest the track's left edge.
  useMotionValueEvent(x, "change", (value) => {
    const index = ((Math.round(-value / STEP) % ecells.length) + ecells.length) % ecells.length;
    setActive((prev) => (prev === index ? prev : index));
  });

  const thumbX = useTransform(x, (value) => (-wrap(value) / LOOP) * PROGRESS_WIDTH);
  const thumbXWrapped = useTransform(thumbX, (value) => value - PROGRESS_WIDTH);

  const nudge = (dir: 1 | -1) => {
    nudgeAnim.current?.stop();
    let current = x.get();
    const position = -current / STEP;
    // Rapid clicks stack on the pending target; otherwise step from the card nearest the left edge.
    let targetIndex = nudging.current
      ? targetRef.current + dir
      : dir === 1
        ? Math.floor(position + 0.01) + 1
        : Math.ceil(position - 0.25) - 1;
    // Shift by one loop (visually identical) so there is always rendered content on both sides.
    if (targetIndex < 0) {
      current -= LOOP;
      targetIndex += ecells.length;
    } else if (targetIndex >= ecells.length * 2) {
      current += LOOP;
      targetIndex -= ecells.length;
    }
    x.set(current);
    targetRef.current = targetIndex;
    nudging.current = true;
    nudgeAnim.current = animate(x, -targetIndex * STEP, {
      duration: reduceMotion ? 0 : 0.6,
      ease: [0.22, 1, 0.36, 1],
      onComplete: () => {
        x.set(wrap(x.get()));
        nudging.current = false;
      },
    });
  };

  return (
    <section ref={sectionRef} aria-labelledby="ecell-network-heading" className="relative w-full overflow-hidden pb-[56px] min-[1440px]:h-[680px] min-[1440px]:pb-0">
      <div className="mx-auto w-full max-w-[1440px] px-[20px] pt-[56px] sm:px-[40px] lg:px-[80px] lg:pt-[80px]">
        <div className="flex flex-col gap-[24px] lg:flex-row lg:items-start lg:justify-between min-[1440px]:h-[152px]">
          <div>
            <h2
              id="ecell-network-heading"
              className="font-satoshi text-[34px] font-bold leading-[1.2] tracking-[-0.68px] sm:leading-[normal] text-white sm:text-[44px] sm:tracking-[-0.88px] lg:whitespace-nowrap lg:text-[56px] lg:tracking-[-1.12px]"
            >
              <SplitText text="United Network of E-Cells" />
            </h2>
            <p className="mt-[16px] max-w-[560px] font-rubik text-[15px] font-normal leading-[1.55] text-[rgba(255,255,255,0.7)] sm:text-[17px] lg:mt-[24px]">
              Celebrating the spirit of entrepreneurship together with leading E-Cells across the country.
            </p>
          </div>
          <div className="flex shrink-0 gap-[10px] lg:mt-[84px]">
            <ArrowButton direction="prev" onClick={() => nudge(-1)} />
            <ArrowButton direction="next" onClick={() => nudge(1)} />
          </div>
        </div>
      </div>

      <div className="relative mt-[32px] lg:mt-[36px]">
        {/* Extra vertical padding keeps the active card's glow from being clipped. */}
        <div
          className="-my-[24px] overflow-hidden py-[24px] pl-[20px] sm:pl-[40px] lg:pl-[max(80px,calc((100%-1440px)/2+80px))]"
          onMouseEnter={() => (paused.current = true)}
          onMouseLeave={() => (paused.current = false)}
          onFocusCapture={() => (paused.current = true)}
          onBlurCapture={() => (paused.current = false)}
        >
          <motion.ul style={{ x }} className="flex w-max" aria-label="Partner E-Cells">
            {Array.from({ length: COPIES }, (_, copy) =>
              ecells.map((ecell, i) => (
                <li key={`${copy}-${ecell.name}`} className="mr-[24px] shrink-0" aria-hidden={copy > 0 || undefined}>
                  <ECellCard ecell={ecell} highlighted={i === active} />
                </li>
              )),
            )}
          </motion.ul>
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-[10px] right-0 h-[340px] w-[48px] bg-gradient-to-r from-[rgba(0,7,24,0)] to-[#000718] sm:h-[360px] sm:w-[100px]"
        />
      </div>

      <div aria-hidden="true" className="relative mx-auto mt-[40px] h-[3px] w-[200px] overflow-hidden bg-[rgba(255,255,255,0.12)] lg:mt-[60px]">
        <motion.div style={{ x: thumbX }} className="absolute left-0 top-0 h-[3px] w-[60px] bg-[#b3c7ff]" />
        <motion.div style={{ x: thumbXWrapped }} className="absolute left-0 top-0 h-[3px] w-[60px] bg-[#b3c7ff]" />
      </div>
    </section>
  );
}
