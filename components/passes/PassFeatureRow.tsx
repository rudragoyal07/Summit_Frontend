import { Check, Minus } from "lucide-react";
import type { PassFeature } from "@/data/passes";
import { cn } from "@/lib/cn";

export default function PassFeatureRow({ label, included }: PassFeature) {
  return (
    <li className="flex w-full items-start gap-3 font-rubik text-[14px] leading-[1.5]">
      <span
        aria-hidden="true"
        className={cn(
          "mt-[2px] flex size-[20px] shrink-0 items-center justify-center rounded-full border",
          included
            ? "border-[#6ea4ff]/40 bg-[#1e74ff]/20 text-[#b3c7ff]"
            : "border-white/[0.08] bg-white/[0.02] text-white/25",
        )}
      >
        {included ? (
          <Check className="size-3" strokeWidth={2.75} />
        ) : (
          <Minus className="size-3" strokeWidth={2} />
        )}
      </span>
      <span className={cn(included ? "text-white/92" : "text-white/34")}>
        {label}
        {!included && <span className="sr-only"> (not included)</span>}
      </span>
    </li>
  );
}
