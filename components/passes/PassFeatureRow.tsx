// Figma "Pass / Feature row" (389:668): check / dash icon + benefit label (greyed out when not included).
import Image from "next/image";
import { cn } from "@/lib/cn";

export interface PassFeatureRowProps {
  label: string;
  included: boolean;
}

export default function PassFeatureRow({ label, included }: PassFeatureRowProps) {
  return (
    <li className="flex min-h-[20px] w-full items-center gap-[12px]">
      <Image
        src={included ? "/icons/passes/icon-check.svg" : "/icons/passes/icon-not-included.svg"}
        alt=""
        width={18}
        height={18}
        className="size-[18px] shrink-0"
      />
      <span className={cn("min-w-0 flex-1 font-rubik text-[14px] font-normal leading-[normal]", included ? "text-[rgba(255,255,255,0.9)]" : "text-[rgba(255,255,255,0.35)]")}>
        {label}
        {!included && <span className="sr-only"> (not included)</span>}
      </span>
    </li>
  );
}
