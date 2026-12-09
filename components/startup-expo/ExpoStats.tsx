"use client";
// Startup Expo stats row (Figma 396:880): four bordered stat cells with a one-time count-up on scroll-in.
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/cn";
import { expoStats, type ExpoStat } from "@/data/startupExpo";

const format = (n: number): string => Math.round(n).toLocaleString("en-US");

function CountUp({ value, suffix }: Pick<ExpoStat, "value" | "suffix">) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  // Server/first render shows the final Figma value, so no-JS and reduced-motion users see the real number.
  const [display, setDisplay] = useState<number>(value);

  // Reset to 0 before first paint (client only) so the count-up starts from zero without a flash.
  useLayoutEffect(() => {
    if (!reduce) setDisplay(0);
  }, [reduce]);

  useEffect(() => {
    if (!inView || reduce) {
      if (reduce) setDisplay(value);
      return;
    }
    const controls = animate(0, value, {
      duration: 1.4,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setDisplay(v),
    });
    return () => controls.stop();
  }, [inView, reduce, value]);

  return (
    <span ref={ref}>
      <span className="sr-only">
        {format(value)}
        {suffix}
      </span>
      <span aria-hidden="true">
        {format(display)}
        {suffix}
      </span>
    </span>
  );
}

// Per-cell borders/padding: 2×2 grid below lg, single row (Figma) at lg+.
const cellClasses = [
  "border-r border-b pr-[16px] lg:border-b-0 lg:pr-[32px]",
  "border-b pl-[16px] lg:border-b-0 lg:border-r lg:px-[32px]",
  "border-r pr-[16px] lg:px-[32px]",
  "pl-[16px] lg:px-[32px]",
];

export default function ExpoStats() {
  return (
    <section aria-label="Startup Expo in numbers" className="px-[24px] sm:px-[32px] lg:px-[48px] xl:px-[80px]">
      <dl className="grid grid-cols-2 border-y border-solid border-[rgba(255,255,255,0.12)] lg:flex lg:items-start">
        {expoStats.map((stat, i) => (
          <div
            key={stat.label}
            className={cn(
              "flex min-w-0 flex-col gap-[8px] overflow-clip border-solid border-[rgba(255,255,255,0.12)] py-[24px] lg:flex-[1_0_0] lg:py-[32px]",
              cellClasses[i],
            )}
          >
            <dt className="order-2 font-geist-mono text-[12px] font-normal leading-[normal] text-[rgba(178,199,255,0.85)] sm:text-[13px]">
              {stat.label}
            </dt>
            <dd className="order-1 whitespace-nowrap font-rubik text-[36px] font-medium leading-[normal] tracking-[-0.72px] text-white sm:text-[44px] xl:text-[56px] xl:tracking-[-1.12px]">
              <CountUp value={stat.value} suffix={stat.suffix} />
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
