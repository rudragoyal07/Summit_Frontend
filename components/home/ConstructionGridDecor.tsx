// Construction-grid line art behind the "Workshops" heading (Figma 410:2299, clipped to the section: 428×296 at 0,0).
import Image from "next/image";
import { cn } from "@/lib/cn";

export interface ConstructionGridDecorProps {
  className?: string;
}

export default function ConstructionGridDecor({ className }: ConstructionGridDecorProps) {
  return (
    <Image
      src="/images/home/decor-construction-grid.svg"
      alt=""
      aria-hidden="true"
      width={428}
      height={296}
      unoptimized
      className={cn("pointer-events-none select-none", className)}
    />
  );
}
