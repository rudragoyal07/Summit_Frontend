// Startup Expo "Investors on the floor" block with stage filter chips and direct link to /networking.
"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import InvestorCard from "@/components/startup-expo/InvestorCard";
import Reveal from "@/components/ui/Reveal";
import SectionLabel from "@/components/ui/SectionLabel";
import SplitText from "@/components/ui/SplitText";
import { investors, investorStats, type Investor } from "@/data/startupExpo";
import { cn } from "@/lib/cn";
import { ROUTES } from "@/lib/routes";

const STAGES = ["All", "Pre-Seed", "Seed", "Series A"] as const;
type StageFilter = (typeof STAGES)[number];

export default function InvestorsSection() {
  const [stage, setStage] = useState<StageFilter>("All");

  const filtered = useMemo<Investor[]>(
    () => (stage === "All" ? investors : investors.filter((inv) => inv.stage === stage)),
    [stage],
  );

  return (
    <section aria-labelledby="expo-investors-title" className="px-[24px] sm:px-[32px] lg:px-[48px] xl:px-[80px]">
      <div className="flex items-center gap-[16px]">
        <SectionLabel>[ INVESTORS ON THE FLOOR ]</SectionLabel>
        <span aria-hidden="true" className="h-px min-w-px flex-1 bg-white/[0.12]" />
      </div>

      <div className="mt-[20px] flex flex-col gap-[24px] lg:flex-row lg:items-end lg:justify-between lg:gap-[32px]">
        <div className="min-w-0">
          <h2 id="expo-investors-title" className="font-satoshi text-[32px] font-bold text-white sm:text-[44px]">
            <SplitText text="Meet the Investors" />
          </h2>
          <p className="mt-[10px] max-w-[600px] font-rubik text-[15.5px] leading-[1.6] text-white/65">
            Partners, principals, and angel investors scouting early-stage founders across all three days. Book 1-on-1 pitch tables via the Networking Lounge.
          </p>
        </div>

        <dl className="flex shrink-0 flex-wrap items-start gap-x-[32px] gap-y-[16px]">
          {investorStats.map((stat) => (
            <div key={stat.label} className="flex flex-col gap-[4px]">
              <dt className="order-2 whitespace-nowrap font-geist-mono text-[11px] uppercase tracking-wider text-[#b3c7ff]/80">
                {stat.label}
              </dt>
              <dd className="order-1 whitespace-nowrap font-satoshi text-[26px] font-bold text-white">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {STAGES.map((s) => {
          const active = stage === s;
          return (
            <button
              key={s}
              type="button"
              onClick={() => setStage(s)}
              className={cn(
                "rounded-[4px] border px-3.5 py-1.5 font-satoshi text-[13px] font-medium transition-colors",
                active
                  ? "border-[#b3c7ff]/60 bg-[#1e74ff]/20 text-white"
                  : "border-white/12 bg-transparent text-white/65 hover:border-white/30 hover:text-white",
              )}
            >
              {s}
            </button>
          );
        })}
      </div>

      <ul className="mt-[32px] grid grid-cols-1 gap-[20px] sm:grid-cols-2 lg:grid-cols-4">
        {filtered.map((investor, i) => (
          <Reveal as="li" key={`${investor.role}-${i}`} delay={(i % 4) * 0.05} className="h-full">
            <InvestorCard investor={investor} />
          </Reveal>
        ))}
      </ul>

      <div className="mt-[36px] flex justify-center">
        <Link
          href={ROUTES.passes}
          className="group inline-flex items-center gap-2 rounded-[4px] border border-white/25 bg-white/[0.04] px-5 py-2.5 font-satoshi text-[14.5px] font-semibold text-white transition-colors hover:border-[#b3c7ff]/60 hover:bg-white/[0.08]"
        >
          Get Passes for Investor &amp; Lounge Access
          <ArrowUpRight className="size-4 text-[#b3c7ff] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>
      </div>
    </section>
  );
}
