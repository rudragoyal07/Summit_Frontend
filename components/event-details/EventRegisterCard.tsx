"use client";
// Right-hand register card: days left, CTA, live Unstop registration count, pass handoff & share.
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Button from "@/components/ui/Button";
import EventShareButton from "@/components/event-details/EventShareButton";
import { ED_ICONS, type EventDetails } from "@/data/eventDetails";
import { ROUTES } from "@/lib/routes";
import { formatRegistrationCount, useUnstopStats } from "@/lib/useUnstopStats";
import { trackEvent } from "@/lib/analytics";

interface EventRegisterCardProps {
  event: EventDetails;
}

export default function EventRegisterCard({ event }: EventRegisterCardProps) {
  const { register } = event;
  const unstopStats = useUnstopStats();
  const liveCount = unstopStats[event.slug]?.registered;

  const stats = register.stats.map((s) => {
    if (liveCount && s.label.toLowerCase().includes("register")) {
      return { ...s, value: `${formatRegistrationCount(liveCount)} (Live on Unstop)` };
    }
    return s;
  });

  return (
    <aside
      aria-label={`Register for ${event.title}`}
      className="flex w-full flex-col items-start gap-[16px] overflow-clip rounded-[4px] border border-solid border-white/[0.14] bg-[#040a1d] p-[20px] sm:p-[24px]"
    >
      <p className="flex items-center gap-[6px] font-geist-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#b3c7ff]">
        <Image src={`${ED_ICONS}/icon-clock.svg`} alt="" width={14} height={14} className="size-[14px] shrink-0" />
        {register.daysLeft}
      </p>
      <h2 className="font-satoshi text-[22px] font-bold leading-[1.2] text-white sm:text-[24px]">{register.heading}</h2>
      <p className="w-full font-rubik text-[14px] font-normal leading-[1.55] text-white/68">
        {register.note ?? (
          <>Registrations for {event.title} are handled on Unstop. You&apos;ll be redirected to complete your team registration.</>
        )}
      </p>

      {event.unstopUrl ? (
        <a
          href={event.unstopUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() =>
            trackEvent("event_register_click", {
              category: "funnel",
              label: `unstop:${event.slug}`,
              meta: { slug: event.slug },
            })
          }
          className="inline-flex h-[44px] w-full items-center justify-center gap-2 rounded-[3px] bg-white font-satoshi text-[14.5px] font-semibold text-[#040c24] transition-colors hover:bg-[#dfe8ff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b3c7ff]"
        >
          {register.moreInfoLabel}
          <ArrowUpRight className="size-4" />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      ) : (
        <Button href={ROUTES.signup} variant="primary" size="sm" className="w-full gap-[4px] !text-[15px] !font-bold">
          {register.ctaLabel}
          <ArrowUpRight className="size-4" />
        </Button>
      )}

      <Link
        href={ROUTES.passes}
        onClick={() =>
          trackEvent("cta_click", {
            category: "funnel",
            label: `event_card_get_pass:${event.slug}`,
            meta: { slug: event.slug },
          })
        }
        className="flex h-[42px] w-full items-center justify-center gap-1.5 rounded-[3px] border border-white/[0.2] bg-transparent font-satoshi text-[14px] font-medium text-white transition-colors hover:border-[#b3c7ff]/60 hover:bg-white/[0.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b3c7ff]"
      >
        Get E-Summit Pass
        <ArrowUpRight className="size-4 text-[#b3c7ff]" />
      </Link>

      <dl className="flex w-full flex-col border-t border-solid border-white/[0.1]">
        {stats.map((s) => (
          <div
            key={s.label}
            className="flex w-full items-center justify-between gap-[12px] border-b border-solid border-white/[0.1] py-[13px] font-rubik text-[13.5px] leading-[normal]"
          >
            <dt className="flex items-center gap-[10px] font-normal text-white/60">
              <Image src={s.icon} alt="" width={15} height={15} className="size-[15px] shrink-0 opacity-80" />
              {s.label}
            </dt>
            <dd className="text-right font-medium text-white tabular-nums">{s.value}</dd>
          </div>
        ))}
      </dl>

      <EventShareButton label={register.shareLabel} title={event.title} />
    </aside>
  );
}
