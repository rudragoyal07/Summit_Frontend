// Startup Expo page body (Figma 396:825, y104 → footer at y3655): hero, stats, networking, investors, startups, apply band.
import ExpoHero from "@/components/startup-expo/ExpoHero";
import ExpoStats from "@/components/startup-expo/ExpoStats";
import NetworkingSection from "@/components/startup-expo/NetworkingSection";
import InvestorsSection from "@/components/startup-expo/InvestorsSection";
import FeaturedStartupsSection from "@/components/startup-expo/FeaturedStartupsSection";
import ApplyBand from "@/components/startup-expo/ApplyBand";
import Reveal from "@/components/ui/Reveal";

export default function StartupExpoContent() {
  return (
    // overflow-x-clip trims the hero art at the viewport edge without creating a scroll container.
    <div className="relative mx-auto w-full max-w-[1440px] overflow-x-clip min-[1440px]:h-[3551px]">
      <ExpoHero />
      {/* Figma gaps at 1440: CTAs→stats 118, stats→label 90, grid→investors 120, investors→startups 120, link→band 100. */}
      <div className="mt-[48px] lg:mt-[118px]">
        <ExpoStats />
      </div>
      <div className="mt-[64px] lg:mt-[90px]">
        <NetworkingSection />
      </div>
      <div className="mt-[80px] lg:mt-[120px]">
        <InvestorsSection />
      </div>
      <div className="mt-[80px] lg:mt-[120px]">
        <FeaturedStartupsSection />
      </div>
      <Reveal className="mt-[64px] lg:mt-[100px]">
        <ApplyBand />
      </Reveal>
    </div>
  );
}
