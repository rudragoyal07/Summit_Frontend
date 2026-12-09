// Four-up key info strip (Figma 383:403): location, team size, mode, category. 2×2 grid below sm and in the narrow lg column.
import Image from "next/image";
import { cn } from "@/lib/cn";
import type { EventKeyInfo as KeyInfoItem } from "@/data/eventDetails";

interface EventKeyInfoProps {
  items: KeyInfoItem[];
}

export default function EventKeyInfo({ items }: EventKeyInfoProps) {
  return (
    <dl className="grid w-full grid-cols-2 overflow-clip rounded-[6px] border border-solid border-[rgba(255,255,255,0.12)] bg-[rgba(255,255,255,0.03)] sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
      {items.map((item, i) => (
        <div
          key={item.label}
          className={cn(
            "flex min-w-0 flex-col items-start gap-[8px] border-solid border-[rgba(255,255,255,0.12)] p-[16px] sm:p-[20px]",
            i % 2 === 0 && "border-r",
            i < 2 && "border-b sm:border-b-0 lg:border-b xl:border-b-0",
            i === 1 && "sm:border-r lg:border-r-0 xl:border-r",
          )}
        >
          <Image src={item.icon} alt="" width={18} height={18} className="size-[18px] shrink-0" />
          <dt className="font-geist-mono text-[11px] font-normal leading-[normal] text-[rgba(179,199,255,0.8)]">{item.label}</dt>
          <dd className="font-rubik text-[15px] font-medium leading-[normal] text-white">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}
