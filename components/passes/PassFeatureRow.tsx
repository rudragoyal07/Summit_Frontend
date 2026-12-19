import type { PassFeature } from "@/data/passes";
import { cn } from "@/lib/cn";

export default function PassFeatureRow({ label, included }: PassFeature) {
  return (
    <li className="flex w-full items-start gap-3 font-rubik text-[13.5px] leading-[1.55]">
      <span
        aria-hidden="true"
        className={cn(
          "mt-[1px] w-3.5 shrink-0 select-none text-center font-geist-mono text-[12px]",
          included ? "text-[#b3c7ff]" : "text-white/22",
        )}
      >
        {included ? "✓" : "—"}
      </span>
      <span className={cn(included ? "text-white/90" : "text-white/30")}>
        {label}
        {!included && <span className="sr-only"> (not included)</span>}
      </span>
    </li>
  );
}
