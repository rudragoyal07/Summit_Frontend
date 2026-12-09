// Startup Expo "Investors on the floor" block (Figma 433:1406): heading, quick stats, investor grid and "View all" link.
import Image from "next/image";
import SectionLabel from "@/components/ui/SectionLabel";
import InvestorCard from "@/components/startup-expo/InvestorCard";
import { investors, investorStats } from "@/data/startupExpo";
import SplitText from "@/components/ui/SplitText";
import Reveal from "@/components/ui/Reveal";

export default function InvestorsSection() {
  return (
    <section aria-labelledby="expo-investors-title" className="px-[24px] sm:px-[32px] lg:px-[48px] xl:px-[80px]">
      <div className="flex items-center gap-[16px]">
        <SectionLabel className="!text-[rgba(179,199,255,0.8)]">[ INVESTORS ON THE FLOOR ]</SectionLabel>
        <span aria-hidden="true" className="h-px min-w-px flex-[1_0_0] bg-[rgba(255,255,255,0.12)]" />
      </div>

      <div className="mt-[20px] flex flex-col gap-[24px] lg:flex-row lg:items-start lg:justify-between lg:gap-[32px]">
        <div className="min-w-0">
          <h2
            id="expo-investors-title"
            className="font-rubik text-[32px] font-medium leading-[normal] tracking-[-0.64px] text-white sm:text-[44px] sm:tracking-[-0.88px]"
          >
            <SplitText text="Meet the investors" />
          </h2>
          <p className="mt-[10px] max-w-[620px] font-rubik text-[16px] font-normal leading-[1.55] text-[rgba(255,255,255,0.65)]">
            Partners and angels from leading funds, scouting startups across all three days. Book a slot through Investor
            Speed-Dating.
          </p>
        </div>
        {/* Figma: x973 → right edge 1368 (8px past the 1280 content box). */}
        <dl className="flex shrink-0 flex-wrap items-start gap-x-[32px] gap-y-[16px] leading-[normal] lg:mt-[12px] min-[1440px]:-mr-[8px]">
          {investorStats.map((stat) => (
            <div key={stat.label} className="flex flex-col gap-[4px]">
              <dt className="order-2 whitespace-nowrap font-geist-mono text-[12px] font-normal text-[rgba(179,199,255,0.8)]">
                {stat.label}
              </dt>
              <dd className="order-1 whitespace-nowrap font-rubik text-[24px] font-medium text-white">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <ul className="mt-[40px] grid grid-cols-1 gap-[24px] sm:grid-cols-2 md:grid-cols-3 lg:mt-[48px] lg:grid-cols-4">
        {investors.map((investor, i) => (
          <Reveal as="li" key={`${investor.role}-${i}`} delay={(i % 4) * 0.08 + Math.floor(i / 4) * 0.06}>
            <InvestorCard investor={investor} />
          </Reveal>
        ))}
      </ul>

      <div className="mt-[32px] flex justify-center">
        {/* No investors listing route exists yet: placeholder anchor. */}
        <a
          href="#"
          className="group flex items-center gap-[6px] border-b border-solid border-[rgba(178,199,255,0.5)] pb-[4px] font-rubik text-[15px] font-medium leading-[normal] text-[#b3c7ff] transition-colors hover:border-[#b3c7ff] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b3c7ff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#000718]"
        >
          View all investors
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
