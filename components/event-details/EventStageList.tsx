// "Stages & Timeline" list (Figma 383:448): a rail (dot + line) beside each stage card.
import Image from "next/image";
import { cn } from "@/lib/cn";
import { ED_ICONS, type EventStage } from "@/data/eventDetails";

interface EventStageListProps {
  stages: EventStage[];
}

export default function EventStageList({ stages }: EventStageListProps) {
  return (
    <ol className="flex w-full flex-col gap-[16px]">
      {stages.map((stage, i) => {
        const last = i === stages.length - 1;
        return (
          <li key={stage.round} className="flex w-full items-stretch gap-[14px] sm:gap-[20px]">
            {/* Rail */}
            <div aria-hidden="true" className="flex w-[12px] shrink-0 flex-col items-center">
              <span
                className={cn(
                  "size-[12px] shrink-0 rounded-[2px]",
                  stage.active
                    ? "border border-solid border-white bg-[#1e5bff] shadow-[0px_0px_10px_0px_rgba(31,92,255,0.8)]"
                    : "bg-[rgba(178,199,255,0.4)]",
                )}
              />
              <span
                className={cn(
                  "min-h-[96px] w-px flex-1 min-[1440px]:h-[96px] min-[1440px]:flex-none",
                  last ? "bg-[rgba(255,255,255,0)]" : "bg-[rgba(255,255,255,0.15)]",
                )}
              />
            </div>

            {/* Card */}
            <div
              className={cn(
                "flex min-w-0 flex-1 flex-col items-start gap-[8px] overflow-clip rounded-[6px] border border-solid bg-[rgba(255,255,255,0.03)] px-[16px] py-[16px] sm:px-[20px]",
                stage.active ? "border-[rgba(178,199,255,0.45)]" : "border-[rgba(255,255,255,0.12)]",
              )}
            >
              <div className="flex w-full items-start justify-between gap-[12px] sm:items-center">
                <h3 className="whitespace-pre-wrap font-rubik text-[16px] font-medium leading-[normal] text-white sm:text-[17px]">
                  {`${stage.round}  ·  ${stage.title}`}
                </h3>
                <span
                  className={cn(
                    "shrink-0 rounded-[3px] px-[8px] py-[4px] font-geist-mono text-[10px] font-medium leading-[normal]",
                    stage.active ? "bg-[rgba(30,91,255,0.25)] text-[#b3c7ff]" : "bg-[rgba(255,255,255,0.06)] text-[rgba(255,255,255,0.6)]",
                  )}
                >
                  {stage.status}
                </span>
              </div>
              <p className="w-full font-satoshi text-[15px] font-normal leading-[normal] text-[rgba(255,255,255,0.7)] sm:text-[16px]">
                {stage.description}
              </p>
              <p className="flex items-center gap-[6px] font-geist-mono text-[12px] font-normal leading-[normal] text-[#b3c7ff]">
                <Image src={`${ED_ICONS}/icon-clock.svg`} alt="" width={14} height={14} className="size-[14px] shrink-0" />
                <span>{stage.date}</span>
              </p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
