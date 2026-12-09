// Event details page body (Figma 383:354, below the header): breadcrumb, main column, sticky register card, decor art.
import EventBreadcrumb from "@/components/event-details/EventBreadcrumb";
import EventDecorArt from "@/components/event-details/EventDecorArt";
import EventMainColumn from "@/components/event-details/EventMainColumn";
import EventRegisterCard from "@/components/event-details/EventRegisterCard";
import { getEventDetails } from "@/data/eventDetails";

interface EventDetailsContentProps {
  slug: string;
}

export default function EventDetailsContent({ slug }: EventDetailsContentProps) {
  const event = getEventDetails(slug);
  return (
    <div className="relative w-full overflow-clip min-[1440px]:h-[1781px]">
      <EventDecorArt />
      <div className="relative z-[1] mx-auto w-full max-w-[1440px] px-[16px] pt-[20px] sm:px-[24px] md:px-[40px] lg:pt-[36px] min-[1440px]:px-[80px]">
        <EventBreadcrumb title={event.title} />
        <div className="mt-[24px] grid grid-cols-1 gap-[40px] lg:mt-[29px] lg:grid-cols-[minmax(0,1fr)_340px] xl:grid-cols-[minmax(0,1fr)_380px] lg:gap-[32px] min-[1440px]:grid-cols-[820px_420px] min-[1440px]:gap-[40px]">
          <EventMainColumn event={event} />
          <div className="w-full">
            <div className="lg:sticky lg:top-[84px]">
              <EventRegisterCard event={event} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
