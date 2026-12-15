// Right-hand register card (Figma 383:520): days left, CTA to /signup, Unstop link, stats, share.
import Image from "next/image";
import Button from "@/components/ui/Button";
import EventShareButton from "@/components/event-details/EventShareButton";
import { ED_ICONS, type EventDetails } from "@/data/eventDetails";
import { ROUTES } from "@/lib/routes";

interface EventRegisterCardProps {
  event: EventDetails;
}

export default function EventRegisterCard({ event }: EventRegisterCardProps) {
  const { register } = event;
  return (
    <aside
      aria-label={`Register for ${event.title}`}
      className="flex w-full flex-col items-start gap-[16px] overflow-clip rounded-[6px] border border-solid border-[rgba(178,199,255,0.35)] bg-gradient-to-b from-[#14266b] to-[#080f2e] p-[20px] sm:p-[24px]"
    >
      <p className="flex items-center gap-[6px] rounded-[3px] bg-[rgba(255,255,255,0.08)] px-[10px] py-[6px] font-geist-mono text-[11px] font-medium leading-[normal] text-[#b3c7ff]">
        <Image src={`${ED_ICONS}/icon-clock.svg`} alt="" width={14} height={14} className="size-[14px] shrink-0" />
        {register.daysLeft}
      </p>
      <h2 className="font-rubik text-[22px] font-medium leading-[normal] text-white sm:text-[24px]">{register.heading}</h2>
      <p className="w-full font-rubik text-[14px] font-normal leading-[1.5] text-[rgba(255,255,255,0.7)]">
        {register.note ?? (
          <>Registrations for {event.title} are handled on Unstop. You&apos;ll be redirected to complete your team registration.</>
        )}
      </p>

      <Button href={ROUTES.signup} variant="primary" size="sm" className="w-full gap-[4px] !text-[16px] !font-bold">
        {register.ctaLabel}
        <Image src={`${ED_ICONS}/icon-arrow-up-right-white.svg`} alt="" width={16} height={16} className="size-[16px]" />
      </Button>

      <a
        // No link set in data/eventLinks.ts → rendered without href, so it doesn't navigate anywhere.
        href={event.unstopUrl || undefined}
        target={event.unstopUrl ? "_blank" : undefined}
        rel={event.unstopUrl ? "noopener noreferrer" : undefined}
        aria-disabled={event.unstopUrl ? undefined : true}
        className="flex w-full items-center justify-center gap-[8px] rounded-[4px] border border-solid border-[rgba(255,255,255,0.35)] bg-[rgba(255,255,255,0.04)] py-[13px] font-satoshi text-[15px] font-medium leading-[normal] text-white transition-colors duration-200 hover:border-[rgba(255,255,255,0.6)] hover:bg-[rgba(255,255,255,0.1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b3c7ff] active:scale-[0.98]"
      >
        {register.moreInfoLabel}
        <Image src={`${ED_ICONS}/icon-arrow-up-right-white-sm.svg`} alt="" width={14} height={14} className="size-[14px]" />
        {event.unstopUrl && <span className="sr-only">(opens in a new tab)</span>}
      </a>

      <dl className="flex w-full flex-col border-t border-solid border-[rgba(255,255,255,0.12)]">
        {register.stats.map((s) => (
          <div
            key={s.label}
            className="flex w-full items-center justify-between gap-[12px] border-b border-solid border-[rgba(255,255,255,0.12)] py-[14px] font-rubik text-[14px] leading-[normal]"
          >
            <dt className="flex items-center gap-[10px] font-normal text-[rgba(255,255,255,0.7)]">
              <Image src={s.icon} alt="" width={16} height={16} className="size-[16px] shrink-0" />
              {s.label}
            </dt>
            <dd className="text-right font-medium text-white">{s.value}</dd>
          </div>
        ))}
      </dl>

      <EventShareButton label={register.shareLabel} title={event.title} />
    </aside>
  );
}
