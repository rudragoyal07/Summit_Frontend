"use client";
// Startup Expo stats row (Figma 396:880): four bordered stat cells with a one-time count-up on scroll-in.
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import { cn } from "@/lib/cn";
import { expoStats } from "@/data/startupExpo";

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
            <dd className="order-1 whitespace-nowrap font-rubik text-[clamp(24px,8vw,36px)] font-medium leading-[normal] tracking-[-0.72px] text-white sm:text-[44px] lg:text-[clamp(38px,3.85vw,56px)] xl:tracking-[-1.12px]">
              <AnimatedCounter value={stat.value} suffix={stat.suffix} delay={i * .12} />
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
