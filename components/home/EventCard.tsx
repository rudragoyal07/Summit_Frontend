import Image from "next/image";
import Link from "next/link";
import { ROUTES } from "@/lib/routes";
import type { Event } from "@/data/events";

export default function EventCard({ event, liveRegistered }: { event: Event; liveRegistered?: string }) {
  const comingSoon = event.status === "Live Soon";
  return (
    <Link
      href={ROUTES.event(event.slug)}
      className="group flex h-full flex-col overflow-hidden rounded-xl border border-white/[0.12] bg-[#0a1122] transition-[border-color,box-shadow,transform] duration-500 hover:border-[#b3c7ff]/40 hover:shadow-[0_8px_32px_#1f5cff30] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b3c7ff] motion-safe:hover:-translate-y-1.5"
    >
      <div className="relative aspect-[408/230] overflow-hidden bg-[linear-gradient(157deg,#0d1f66_14%,#598cff_86%)]">
        <Image
          data-event-cover=""
          src={event.image}
          alt=""
          width={900}
          height={694}
          sizes="(min-width: 1440px) 410px, (min-width: 1024px) 31vw, (min-width: 640px) 50vw, 100vw"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover transition-transform duration-700 motion-safe:group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col justify-between gap-4 p-4 xl:px-6 xl:pb-6 xl:pt-5">
        <h3 className="font-satoshi text-[21px] font-medium leading-tight text-white transition-colors group-hover:text-[#c5d6ff] xl:text-[22px]">
          {event.title}
        </h3>
        <div className="flex items-center justify-between gap-2">
          <span className="flex items-center gap-1.5 whitespace-nowrap font-satoshi text-[13px] text-[#b2c7ff]/90 xl:gap-2.5 xl:text-[14px]">
            {comingSoon ? (
              "Details revealing soon"
            ) : (
              <>
                <Image src="/images/home/event-registered-avatars.svg" alt="" unoptimized width={62} height={26} className="w-10 xl:w-[62px]" />
                {liveRegistered || event.registered} registered
              </>
            )}
          </span>
          <span className="rounded-md bg-[#1e74ff] px-3 py-2.5 font-satoshi text-sm font-medium leading-5 text-white transition-colors group-hover:bg-[#3986ff] xl:px-5">
            {comingSoon ? "Coming Soon" : "Register"}
          </span>
        </div>
      </div>
    </Link>
  );
}
