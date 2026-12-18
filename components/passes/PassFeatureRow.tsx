import { Check } from "lucide-react";
import { cn } from "@/lib/cn";
import type { PassFeature } from "@/data/passes";

export default function PassFeatureRow({ label, included }: PassFeature) {
  return (
    <li className="flex w-full items-start gap-2.5 font-rubik text-[14px] leading-[1.45]">
      <span
        aria-hidden="true"
        className={cn(
          "mt-[1px] flex size-[18px] shrink-0 items-center justify-center rounded-full",
          included ? "bg-[#1e74ff] text-white" : "bg-slate-500/50 text-slate-400",
        )}
      >
        <Check className="size-3.5" strokeWidth={2.5} />
      </span>
      <span className={included ? "text-white/95" : "text-white/55"}>
        {label}
        {!included && <span className="sr-only"> (not included)</span>}
      </span>
    </li>
  );
}
