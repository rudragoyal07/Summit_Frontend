// Tier label ("[ ASSOCIATE SPONSORS ]" + hairline, Figma 373:414) followed by its grid of logo tiles.
import type { ReactNode } from "react";
import SponsorLogoTile from "@/components/sponsors/SponsorLogoTile";
import { cn } from "@/lib/cn";
import type { TierSponsor } from "@/data/sponsors";
import Reveal from "@/components/ui/Reveal";

export interface SponsorTierSectionProps {
  label: string;
  /** Logo tiles; ignored when children are given. */
  sponsors?: TierSponsor[];
  /** Custom body (used for the title-sponsor blocks). */
  children?: ReactNode;
  className?: string;
}

export default function SponsorTierSection({ label, sponsors = [], children, className }: SponsorTierSectionProps) {
  return (
    <section aria-label={label.replace(/[[\]]/g, "").trim()} className={cn("flex w-full flex-col gap-[24px]", className)}>
      <div className="flex h-[16px] w-full items-center gap-[16px]">
        <h2 className="whitespace-nowrap font-geist-mono text-[12px] font-medium leading-[normal] tracking-[0.96px] text-[rgba(179,199,255,0.8)]">
          {label}
        </h2>
        <span aria-hidden className="h-px min-w-px flex-1 bg-[rgba(255,255,255,0.12)]" />
      </div>
      {children ?? (
        <Reveal y={24}>
        <ul className="grid w-full grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 min-[1440px]:ml-[1px] min-[1440px]:w-[1278px] min-[1440px]:grid-cols-[repeat(6,213px)]">
          {sponsors.map((s) => (
            <SponsorLogoTile key={s.name} name={s.name} logoSrc={s.logoSrc} />
          ))}
        </ul>
        </Reveal>
      )}
    </section>
  );
}
