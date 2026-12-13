// Filterable Exhibiting Startups directory for /startup-expo with sector tabs and clean architectural cards.
"use client";

import { useMemo, useState } from "react";
import Reveal from "@/components/ui/Reveal";
import SectionLabel from "@/components/ui/SectionLabel";
import SplitText from "@/components/ui/SplitText";
import { featuredStartups, type FeaturedStartup } from "@/data/startupExpo";
import { cn } from "@/lib/cn";

const SECTORS = ["All", "AI & DeepTech", "SaaS & Cloud", "FinTech", "Consumer & D2C", "Climate & EV"] as const;
type SectorFilter = (typeof SECTORS)[number];

export default function FeaturedStartupsSection() {
  const [sector, setSector] = useState<SectorFilter>("All");

  const filtered = useMemo<FeaturedStartup[]>(
    () => (sector === "All" ? featuredStartups : featuredStartups.filter((s) => s.sector === sector)),
    [sector],
  );

  return (
    <section aria-labelledby="expo-startups-title" className="px-[24px] sm:px-[32px] lg:px-[48px] xl:px-[80px]">
      <div className="flex items-center gap-[16px]">
        <SectionLabel>[ EXHIBITING STARTUPS COHORT ]</SectionLabel>
        <span aria-hidden="true" className="h-px min-w-px flex-1 bg-white/[0.12]" />
      </div>

      <div className="mt-4 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h2 id="expo-startups-title" className="font-satoshi text-[32px] font-bold text-white sm:text-[44px]">
            <SplitText text="Startups on the Floor" />
          </h2>
          <p className="mt-2 font-rubik text-[15px] text-white/65">
            A glimpse of the 120+ product startups showcasing live demos across E-Summit&apos;27.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {SECTORS.map((s) => {
            const active = sector === s;
            return (
              <button
                key={s}
                type="button"
                onClick={() => setSector(s)}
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
      </div>

      <ul className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((startup, i) => (
          <Reveal as="li" key={startup.name} delay={(i % 3) * 0.04} className="h-full">
            <div className="flex h-full flex-col justify-between gap-4 rounded-[6px] border border-white/[0.12] bg-[#070e26] p-5 transition-colors hover:border-[#b3c7ff]/40">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-geist-mono text-[10px] uppercase tracking-[0.14em] text-[#b3c7ff]">
                    {startup.sector}
                  </span>
                  <span className="font-geist-mono text-[10px] uppercase tracking-wider text-white/50">
                    {startup.stage}
                  </span>
                </div>
                <h3 className="mt-3 font-satoshi text-[20px] font-bold text-white">{startup.name}</h3>
                <p className="mt-1.5 font-rubik text-[13.5px] leading-[1.6] text-white/65">{startup.oneLiner}</p>
              </div>

              {startup.hiring && (
                <p className="border-t border-white/[0.08] pt-3 font-geist-mono text-[10.5px] uppercase tracking-[0.14em] text-[#b3c7ff]">
                  Hiring at Talent Fair
                </p>
              )}
            </div>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
