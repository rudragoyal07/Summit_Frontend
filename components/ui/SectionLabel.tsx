// Understated editorial section eyebrow — clean tracked typography without mechanical brackets.
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface SectionLabelProps {
  children: ReactNode;
  className?: string;
}

function cleanBrackets(node: ReactNode): ReactNode {
  if (typeof node === "string") {
    return node.replace(/^\[\s*/, "").replace(/\s*\]$/, "");
  }
  return node;
}

export default function SectionLabel({ children, className }: SectionLabelProps) {
  return (
    <p
      className={cn(
        "whitespace-nowrap font-satoshi text-[12px] font-medium uppercase leading-[normal] tracking-[0.18em] text-[#b3c7ff]/75",
        className,
      )}
    >
      {cleanBrackets(children)}
    </p>
  );
}
