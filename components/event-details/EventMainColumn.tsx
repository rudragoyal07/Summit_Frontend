// Left column for competition details: banner, meta + title + brief, key info, prizes, clean stages, judging rubric & Unstop note.
import Image from "next/image";
import EventKeyInfo from "@/components/event-details/EventKeyInfo";
import EventSection from "@/components/event-details/EventSection";
import EventStageList from "@/components/event-details/EventStageList";
import { ED_ICONS, type EventDetails } from "@/data/eventDetails";
import SplitText from "@/components/ui/SplitText";
import EventPassBanner from "@/components/event-details/EventPassBanner";

interface EventMainColumnProps {
  event: EventDetails;
}

const glassCard = "rounded-[6px] border border-solid border-white/[0.1] bg-white/[0.025]";

export default function EventMainColumn({ event }: EventMainColumnProps) {
  return (
    <div className="flex w-full min-w-0 flex-col items-start gap-[32px]">
      {/* Banner */}
      <div className="relative aspect-[820/300] min-h-[170px] w-full overflow-clip rounded-[6px] bg-[linear-gradient(164deg,rgb(107,140,255)_14%,rgb(15,28,92)_86%)] min-[1440px]:h-[300px]">
        <Image
          src={event.banner.src}
          alt={event.banner.alt}
          fill
          priority
          sizes="(min-width: 1440px) 820px, (min-width: 1024px) 60vw, 100vw"
          className="rounded-[6px] object-cover"
        />
      </div>

      {/* Title block */}
      <div className="flex w-full flex-col items-start gap-[12px]">
        <ul className="flex flex-wrap items-center gap-x-[20px] gap-y-[8px]">
          {event.meta.map((m) => (
            <li key={m.label} className="flex items-center gap-[6px] font-rubik text-[14px] font-normal leading-[normal] text-[#b3c7ff]">
              <Image src={m.icon} alt="" width={16} height={16} className="size-[16px] shrink-0" />
              {m.label}
            </li>
          ))}
        </ul>
        <h1 className="font-satoshi text-[38px] font-bold leading-[normal] text-white sm:text-[48px] lg:text-[56px]">
          <SplitText text={event.title} onMount delay={0.18} />
        </h1>
        <p className="w-full font-rubik text-[16px] font-normal leading-[1.6] text-white/75 sm:text-[18px]">{event.description}</p>
      </div>

      <EventKeyInfo items={event.keyInfo} />

      <EventSection title="Prizes & Rewards">
        <ul className="flex w-full flex-col gap-[12px] sm:flex-row sm:gap-[16px] lg:flex-col lg:gap-[12px] xl:flex-row xl:gap-[16px]">
          {event.prizes.map((p) => (
            <li key={p.label} className={`flex min-w-0 flex-1 flex-col items-start gap-[6px] p-[20px] leading-[normal] ${glassCard}`}>
              <span className="font-geist-mono text-[11px] font-normal text-[#b3c7ff]/80">{p.label}</span>
              <span className="font-rubik text-[24px] font-medium text-white lg:text-[28px]">{p.value}</span>
              <span className="font-rubik text-[14px] font-normal text-white/55">{p.caption}</span>
            </li>
          ))}
        </ul>
      </EventSection>

      <EventSection title="Competition Rounds">
        <EventStageList stages={event.stages} />
      </EventSection>

      {event.judgingCriteria.length > 0 && (
        <EventSection title="What the Jury Looks For">
          <ul className="w-full divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {event.judgingCriteria.map((criterion, idx) => (
              <li
                key={criterion}
                className="flex items-baseline gap-4 py-3.5 font-rubik text-[15px] text-white/75"
              >
                <span className="font-geist-mono text-[11px] text-[#b3c7ff]/80">0{idx + 1}</span>
                <span>{criterion}</span>
              </li>
            ))}
          </ul>
        </EventSection>
      )}

      <EventPassBanner slug={event.slug} title={event.title} />

      {/* Full details note */}
      <div className={`flex w-full flex-col items-start gap-[12px] px-[20px] py-[16px] sm:flex-row sm:items-center sm:justify-between ${glassCard}`}>
        <p className="flex items-start gap-[10px] font-satoshi text-[15px] font-normal leading-[1.45] text-white/75 sm:items-center">
          <Image src={`${ED_ICONS}/icon-info.svg`} alt="" width={18} height={18} className="mt-[2px] size-[18px] shrink-0 sm:mt-0" />
          <span>{event.detailsNote}</span>
        </p>
        <a
          // No link set in data/eventLinks.ts → rendered without href, so it doesn't navigate anywhere.
          href={event.unstopUrl || undefined}
          target={event.unstopUrl ? "_blank" : undefined}
          rel={event.unstopUrl ? "noopener noreferrer" : undefined}
          aria-disabled={event.unstopUrl ? undefined : true}
          className="group flex shrink-0 items-center gap-[6px] rounded-[2px] font-rubik text-[15px] font-medium leading-[normal] text-[#b3c7ff] transition-colors duration-200 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b3c7ff]"
        >
          {event.detailsLinkLabel}
          <Image
            src={`${ED_ICONS}/icon-arrow-up-right-blue.svg`}
            alt=""
            width={14}
            height={14}
            className="size-[14px] transition-transform duration-200 group-hover:-translate-y-[2px] group-hover:translate-x-[2px] motion-reduce:transition-none motion-reduce:group-hover:transform-none"
          />
          {event.unstopUrl && <span className="sr-only">(opens in a new tab)</span>}
        </a>
      </div>
    </div>
  );
}
