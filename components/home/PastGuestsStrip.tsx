// Marquee with two seamless copies. Preserve the original seven-card, 36-second travel speed.
import Marquee from "@/components/ui/Marquee";
import PastGuestCard from "@/components/home/PastGuestCard";
import { PAST_GUESTS } from "@/data/pastGuests";
import { cn } from "@/lib/cn";

const SECONDS_PER_GUEST = 36 / 7;

export interface PastGuestsStripProps {
  className?: string;
}

export default function PastGuestsStrip({ className }: PastGuestsStripProps) {
  return (
    <div className={cn("relative w-full overflow-x-clip", className)}>
      <div className="-my-[28px] max-md:[zoom:0.82] min-[1440px]:ml-[-123px] motion-reduce:ml-0">
        <Marquee
          speed={PAST_GUESTS.length * SECONDS_PER_GUEST}
          pauseOnHover
          allowDuplicateHover
          className="py-[28px] motion-reduce:overflow-x-auto motion-reduce:[&>div>div+div]:hidden"
        >
          {PAST_GUESTS.map((guest) => (
            <div key={guest.name} className="flex h-[331px] shrink-0 items-center pr-[60px]">
              <PastGuestCard guest={guest} />
            </div>
          ))}
        </Marquee>
      </div>
    </div>
  );
}
