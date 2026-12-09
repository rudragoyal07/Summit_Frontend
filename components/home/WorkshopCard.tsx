// Home workshop card (Figma "Workshop / Card" 1200×400): image panel + details (title, tagline, stats, learn list, Register).
import Image from "next/image";
import Button from "@/components/ui/Button";
import { ROUTES } from "@/lib/routes";
import { cn } from "@/lib/cn";
import type { HomeWorkshop } from "@/data/homeWorkshops";

export interface WorkshopCardProps {
  workshop: HomeWorkshop;
  className?: string;
}

const mono = "font-geist-mono text-[12px] font-normal leading-[normal] text-[rgba(179,199,255,0.8)]";
const divider = "border-b border-solid border-[rgba(255,255,255,0.1)]";

export default function WorkshopCard({ workshop, className }: WorkshopCardProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-[16px] overflow-clip rounded-[6px] border border-solid border-[rgba(255,255,255,0.12)] bg-[rgba(255,255,255,0.04)] p-[16px] md:flex-row md:pr-0 lg:h-[400px]",
        className,
      )}
    >
      <div className="relative h-[220px] w-full shrink-0 overflow-clip rounded-[4px] sm:h-[280px] md:h-auto md:min-h-[300px] md:w-[200px] lg:h-[366px] lg:w-[300px]">
        <div className="absolute inset-0 rounded-[4px]" style={{ backgroundImage: "linear-gradient(144.33deg, rgb(107, 140, 255) 14.815%, rgb(20, 36, 115) 88.889%)" }} />
        {/* Figma: 360×414 image centred in the 300×366 frame. */}
        <div className="absolute left-1/2 top-1/2 h-[113.115%] w-[120%] -translate-x-1/2 -translate-y-1/2">
          <Image src={workshop.image} alt="" fill sizes="(min-width: 768px) 360px, 100vw" draggable={false} className="pointer-events-none rounded-[8px] object-cover" />
        </div>
      </div>

      <div className="flex min-w-0 flex-1 flex-col overflow-clip md:h-auto lg:h-full">
        <div className={cn("flex items-center gap-[18px] p-[16px] md:p-[24px]", divider)}>
          <div className="size-[48px] shrink-0 rounded-[4px] border border-solid border-[rgba(255,255,255,0.15)] bg-[rgba(255,255,255,0.05)] md:size-[56px]" aria-hidden="true" />
          <div className="flex min-w-0 flex-col items-start gap-[4px] leading-[normal]">
            <p className={mono}>Hosted by {workshop.host}</p>
            <h3 className="font-rubik text-[24px] font-medium leading-[normal] tracking-[-0.48px] text-white md:text-[32px] md:tracking-[-0.64px] lg:whitespace-nowrap">
              {workshop.title}
            </h3>
          </div>
        </div>

        <div className={cn("px-[16px] py-[16px] md:px-[24px] md:py-[20px]", divider)}>
          <p className="font-rubik text-[16px] font-normal leading-[normal] text-[rgba(255,255,255,0.85)] md:text-[17px] lg:whitespace-nowrap">{workshop.tagline}</p>
        </div>

        <dl className={cn("flex items-start leading-[normal]", divider)}>
          {workshop.stats.map((stat, i) => (
            <div
              key={stat.label}
              className={cn(
                "flex min-w-0 flex-1 flex-col-reverse items-center justify-center gap-[6px] whitespace-nowrap py-[16px] md:py-[20px]",
                i < workshop.stats.length - 1 && "border-r border-solid border-[rgba(255,255,255,0.1)]",
              )}
            >
              <dt className={mono}>{stat.label}</dt>
              <dd className="font-rubik text-[24px] font-medium text-white md:text-[30px]">{stat.value}</dd>
            </div>
          ))}
        </dl>

        <div className="flex flex-1 flex-col items-start gap-4 px-[16px] py-[16px] lg:min-h-0 sm:flex-row sm:items-end sm:justify-between md:px-[24px] md:py-[20px]">
          <div className="flex flex-col items-start gap-[8px] leading-[normal]">
            <p className={mono}>You will learn</p>
            <ul className="flex flex-col gap-[8px]">
              {workshop.learn.map((item) => (
                <li key={item} className="font-rubik text-[16px] font-normal text-[rgba(255,255,255,0.9)]">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <Button variant="primary" size="sm" href={ROUTES.workshops} className="h-[42px] w-[104px]">
            Register
          </Button>
        </div>
      </div>
    </div>
  );
}
