// Startup Expo "Featured startups" block (Figma 396:1108–396:1136): label, 6×2 logo grid and "View all" link.
import Image from "next/image";
import SectionLabel from "@/components/ui/SectionLabel";
import StartupLogoTile from "@/components/startup-expo/StartupLogoTile";
import { featuredStartups } from "@/data/startupExpo";
import Reveal from "@/components/ui/Reveal";

export default function FeaturedStartupsSection() {
  return (
    <section aria-label="Featured startups" className="px-[24px] sm:px-[32px] lg:px-[48px] xl:px-[80px]">
      <div className="flex items-center gap-[16px]">
        <SectionLabel className="!text-[rgba(179,199,255,0.8)]">[ FEATURED STARTUPS ]</SectionLabel>
        <span aria-hidden="true" className="h-px min-w-px flex-[1_0_0] bg-[rgba(255,255,255,0.12)]" />
      </div>
      {/* Figma grid: x81, 1278 wide (1px inset on each side of the 1280 content box). */}
      <ul className="mt-[24px] grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 min-[1440px]:mx-px">
        {featuredStartups.map((startup, i) => (
          <Reveal as="li" key={startup.name} delay={(i % 6) * 0.05 + Math.floor(i / 6) * 0.08} y={16} blur={false}>
            <StartupLogoTile startup={startup} />
          </Reveal>
        ))}
      </ul>
      <div className="mt-[28px] flex justify-center">
        {/* No startups listing route exists yet: placeholder anchor. */}
        <a
          href="#"
          className="group flex items-center gap-[6px] border-b border-solid border-[rgba(178,199,255,0.5)] pb-[4px] font-rubik text-[15px] font-medium leading-[normal] text-[#b3c7ff] transition-colors hover:border-[#b3c7ff] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b3c7ff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#000718]"
        >
          View all 120+ startups
          <Image
            src="/icons/startup-expo/icon-arrow-right.svg"
            alt=""
            width={14}
            height={14}
            className="size-[14px] transition-transform duration-200 group-hover:translate-x-[2px] motion-reduce:transition-none"
          />
        </a>
      </div>
    </section>
  );
}
