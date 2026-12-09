// Geist Mono bracket label, e.g. "[ FORTIFIED BY OUR PARTNERS ]" (Figma 373:363).
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface SectionLabelProps {
  children: ReactNode;
  className?: string;
}

export default function SectionLabel({ children, className }: SectionLabelProps) {
  return (
    <p
      className={cn(
        "font-geist-mono text-[12px] font-medium leading-[normal] tracking-[0.96px] text-[rgba(178,199,255,0.75)] whitespace-nowrap",
        className,
      )}
    >
      {children}
    </p>
  );
}
