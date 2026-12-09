// Prev/next arrow buttons for the home workshops carousel (Figma 410:2324: 2×48px glass buttons, gap 10).
import Image from "next/image";
import { cn } from "@/lib/cn";

export interface WorkshopsCarouselArrowsProps {
  onPrev: () => void;
  onNext: () => void;
  canPrev: boolean;
  canNext: boolean;
  /** id of the carousel track, for aria-controls. */
  controls: string;
  className?: string;
}

const btn =
  "flex size-[48px] shrink-0 items-center justify-center overflow-clip rounded-[4px] border border-solid border-[rgba(255,255,255,0.2)] bg-[rgba(255,255,255,0.05)] transition-[background-color,border-color,opacity] duration-200 hover:border-[rgba(255,255,255,0.4)] hover:bg-[rgba(255,255,255,0.1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b3c7ff] disabled:pointer-events-none disabled:opacity-40";

export default function WorkshopsCarouselArrows({ onPrev, onNext, canPrev, canNext, controls, className }: WorkshopsCarouselArrowsProps) {
  return (
    <div className={cn("flex items-start gap-[10px]", className)}>
      <button type="button" aria-label="Previous workshop" aria-controls={controls} onClick={onPrev} disabled={!canPrev} className={btn}>
        <Image src="/icons/home/workshop-arrow-left.svg" alt="" width={20} height={20} unoptimized />
      </button>
      <button type="button" aria-label="Next workshop" aria-controls={controls} onClick={onNext} disabled={!canNext} className={btn}>
        <Image src="/icons/home/workshop-arrow-right.svg" alt="" width={20} height={20} unoptimized />
      </button>
    </div>
  );
}
