// Startup Expo "Networking events" block (Figma 396:893–396:939): label, heading, intro and the 2-column session grid.
import SectionLabel from "@/components/ui/SectionLabel";
import NetworkingCard from "@/components/startup-expo/NetworkingCard";
import { networkingEvents } from "@/data/startupExpo";
import SplitText from "@/components/ui/SplitText";
import Reveal from "@/components/ui/Reveal";

export default function NetworkingSection() {
  return (
    <section aria-labelledby="expo-networking-title" className="px-[24px] sm:px-[32px] lg:px-[48px] xl:px-[80px]">
      <div className="flex items-center gap-[16px]">
        <SectionLabel className="!text-[rgba(179,199,255,0.8)]">[ NETWORKING EVENTS ]</SectionLabel>
        <span aria-hidden="true" className="h-px min-w-px flex-[1_0_0] bg-[rgba(255,255,255,0.12)]" />
      </div>
      <h2
        id="expo-networking-title"
        className="mt-[20px] font-rubik text-[32px] font-medium leading-[normal] tracking-[-0.64px] text-white sm:text-[44px] sm:tracking-[-0.88px]"
      >
        <SplitText text="Meet the people who matter" />
      </h2>
      <p className="mt-[10px] font-rubik text-[16px] font-normal leading-[normal] text-[rgba(255,255,255,0.65)]">
        Curated sessions built for real conversations, not business-card swaps.
      </p>
      <ul className="mt-[31px] grid grid-cols-1 gap-[24px] lg:grid-cols-2">
        {networkingEvents.map((event, i) => (
          <Reveal as="li" key={event.number} delay={(i % 2) * 0.1 + Math.floor(i / 2) * 0.06}>
            <NetworkingCard event={event} />
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
