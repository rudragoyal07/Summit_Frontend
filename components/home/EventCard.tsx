import Image from "next/image";
import Link from "next/link";
import { ROUTES } from "@/lib/routes";
import { UNSTOP_LISTINGS } from "@/data/eventLinks";
import { EVENT_MEDIA } from "@/data/eventMedia";
import type { Event } from "@/data/events";

export default function EventCard({ event, liveRegistered }: { event: Event; liveRegistered?: string }) {
  const { registered, url } = UNSTOP_LISTINGS[event.slug];
  const portrait = event.slug === "mind-the-product";
  const { cardImage } = EVENT_MEDIA[event.slug];

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-white/[0.12] bg-[#0a1122] transition-[border-color,box-shadow,transform] duration-500 hover:border-[#b3c7ff]/40 hover:shadow-[0_8px_32px_#1f5cff30] motion-safe:hover:-translate-y-1.5">
      <div className="relative aspect-[7/4] overflow-hidden bg-[radial-gradient(ellipse_at_bottom,#00719a,#051c44_57%,#010420)]">
        {/* Frame the title and face from the portrait poster inside a landscape card. */}
        <div className={portrait ? "absolute inset-y-0 inset-x-[12.25%] [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]" : "absolute inset-0"}>
          <Image
            src={cardImage}
            alt=""
            fill
            sizes="(min-width: 1440px) 410px, (min-width: 1024px) 31vw, (min-width: 640px) 50vw, 100vw"
            className="pointer-events-none object-cover transition-transform duration-700 motion-safe:group-hover:scale-[1.015]"
            style={portrait ? { objectPosition: "center 24%" } : undefined}
          />
        </div>
      </div>
      <div className="flex flex-1 flex-col justify-between gap-4 p-4 xl:px-6 xl:pb-6 xl:pt-5">
        <h3 className="font-satoshi text-[21px] font-medium leading-tight text-white transition-colors group-hover:text-[#c5d6ff] xl:text-[22px]">
          <Link
            href={ROUTES.event(event.slug)}
            className="after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-inset focus-visible:after:ring-[#b3c7ff]"
          >
            {event.title}
          </Link>
        </h3>
        <div className="flex items-center justify-between gap-2">
          <span className="flex items-center gap-1.5 whitespace-nowrap font-satoshi text-[13px] text-[#b2c7ff]/90 xl:gap-2.5 xl:text-[14px]">
            <Image src="/images/home/event-registered-avatars.svg" alt="" unoptimized width={62} height={26} className="w-10 xl:w-[62px]" />
            {liveRegistered || registered} registered
          </span>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Register for ${event.title} on Unstop (opens in a new tab)`}
            className="relative rounded-md bg-[#1e74ff] px-3 py-2.5 font-satoshi text-sm font-medium leading-5 text-white transition-colors hover:bg-[#3986ff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b3c7ff] xl:px-5"
          >
            Register
          </a>
        </div>
      </div>
    </article>
  );
}
