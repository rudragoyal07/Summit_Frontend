// One "E-Cell / Card" (Figma 402:1012): logo well + centred name; `highlighted` adds the blue active border and glow (Figma 410:2452).
import Image from "next/image";
import { cn } from "@/lib/cn";
import type { ECell } from "@/data/ecells";

export interface ECellCardProps {
  ecell: ECell;
  highlighted?: boolean;
  className?: string;
}

export default function ECellCard({ ecell, highlighted = false, className }: ECellCardProps) {
  return (
    <article
      className={cn(
        "flex h-[320px] w-[296px] shrink-0 flex-col items-center gap-[24px] rounded-[6px] border border-solid bg-[#090f26] p-[24px] transition-[transform,border-color,filter,box-shadow] duration-500 ease-out hover:-translate-y-[6px] hover:shadow-[0px_12px_32px_0px_rgba(0,0,0,0.35)] motion-reduce:transition-none motion-reduce:hover:translate-y-0",
        highlighted
          ? "border-[rgba(178,199,255,0.55)] drop-shadow-[0px_0px_18px_rgba(31,92,255,0.35)]"
          : "border-[rgba(255,255,255,0.12)] hover:border-[rgba(178,199,255,0.35)]",
        className,
      )}
    >
      <div className="flex h-[180px] w-full shrink-0 items-center justify-center overflow-clip rounded-[4px] border border-solid border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.03)]">
        {ecell.logo ? (
          <Image src={ecell.logo} alt={`${ecell.name} logo`} width={130} height={130} className="size-[130px] rounded-[4px] object-contain" />
        ) : (
          <div className="size-[130px] rounded-[4px] bg-white" aria-hidden="true" />
        )}
      </div>
      <h3 className="w-full break-words text-center font-rubik text-[17px] font-medium leading-[normal] tracking-[0.34px] text-white">
        {ecell.name}
      </h3>
    </article>
  );
}
