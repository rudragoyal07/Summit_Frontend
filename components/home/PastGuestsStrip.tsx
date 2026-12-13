// "Our Recent Past Guests" strip (Figma 410:2262): continuous marquee, pauses on hover; hovered card lifts up.
import Marquee from "@/components/ui/Marquee";
import PastGuestCard from "@/components/home/PastGuestCard";
import { PAST_GUESTS } from "@/data/pastGuests";
import { cn } from "@/lib/cn";

export interface PastGuestsStripProps {
  className?: string;
}

export default function PastGuestsStrip({ className }: PastGuestsStripProps) {
  return (
    <div className={cn("relative w-full overflow-x-clip", className)}>
      {/* Figma starts the row at x −123; a negative margin widens the block by the same amount. Smaller cards below md via zoom. */}
      <div className="-my-[28px] max-md:[zoom:0.72] min-[1440px]:ml-[-123px]">
        <Marquee speed={36} pauseOnHover allowDuplicateHover className="py-[28px]">
          {PAST_GUESTS.map((guest, i) => (
            // Fixed 331px row (the tallest Figma card) keeps the strip's position; cards sit centred in it.
            <div key={i} className="flex h-[331px] shrink-0 items-center pr-[60px]">
              <PastGuestCard guest={guest} />
            </div>
          ))}
        </Marquee>
      </div>
    </div>
  );
}
