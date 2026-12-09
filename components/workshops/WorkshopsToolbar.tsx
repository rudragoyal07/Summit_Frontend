// Toolbar above the grid: day filter chips + live search field (Figma 385:392). Controlled by WorkshopGrid.
import Image from "next/image";
import type { ChangeEvent } from "react";
import { cn } from "@/lib/cn";
import type { WorkshopDay, WorkshopDayFilter } from "@/data/workshops";

export interface WorkshopsToolbarProps {
  filters: WorkshopDayFilter[];
  activeDay: WorkshopDay | null;
  onDayChange: (day: WorkshopDay | null) => void;
  query: string;
  onQueryChange: (query: string) => void;
  /** id of the results grid (aria-controls). */
  controls: string;
}

const chipBase =
  "shrink-0 overflow-clip whitespace-nowrap rounded-[4px] px-[14px] py-[9px] font-rubik text-[14px] leading-[normal] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b3c7ff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#000718]";
const chipActive = "bg-white font-medium text-[#0a1440]";
const chipIdle =
  "border border-solid border-[rgba(255,255,255,0.16)] bg-[rgba(255,255,255,0.04)] font-normal text-[rgba(255,255,255,0.8)] hover:border-[rgba(255,255,255,0.32)] hover:bg-[rgba(255,255,255,0.08)]";

export default function WorkshopsToolbar({
  filters,
  activeDay,
  onDayChange,
  query,
  onQueryChange,
  controls,
}: WorkshopsToolbarProps) {
  return (
    <div className="flex w-full flex-col-reverse gap-[16px] border-y border-solid border-[rgba(255,255,255,0.12)] py-[20px] lg:flex-row lg:items-center lg:justify-between">
      <div
        role="group"
        aria-label="Filter workshops by day"
        className="-mx-[20px] flex items-start gap-[8px] overflow-x-auto px-[20px] [scrollbar-width:none] sm:mx-0 sm:px-0 lg:overflow-visible [&::-webkit-scrollbar]:hidden"
      >
        {filters.map((f) => {
          const active = f.day === activeDay;
          return (
            <button
              key={f.label}
              type="button"
              aria-pressed={active}
              aria-controls={controls}
              onClick={() => onDayChange(f.day)}
              className={cn(chipBase, active ? chipActive : chipIdle)}
            >
              {f.label}
            </button>
          );
        })}
      </div>

      <label className="flex w-full items-center gap-[10px] overflow-clip rounded-[4px] border border-solid border-[rgba(255,255,255,0.16)] bg-[rgba(255,255,255,0.05)] px-[16px] py-[11px] transition-colors duration-200 focus-within:border-[rgba(179,199,255,0.6)] lg:w-[320px] lg:shrink-0">
        <Image src="/icons/workshops/icon-search.svg" alt="" width={16} height={16} className="size-[16px] shrink-0" />
        <span className="sr-only">Search workshops</span>
        <input
          type="search"
          name="workshop-search"
          value={query}
          onChange={(e: ChangeEvent<HTMLInputElement>) => onQueryChange(e.target.value)}
          placeholder="Search workshops"
          autoComplete="off"
          aria-controls={controls}
          className="h-[17px] min-w-0 flex-1 appearance-none bg-transparent p-0 font-rubik text-[14px] font-normal leading-[normal] text-white placeholder:text-[rgba(255,255,255,0.5)] focus:outline-none [&::-webkit-search-cancel-button]:hidden"
        />
      </label>
    </div>
  );
}
