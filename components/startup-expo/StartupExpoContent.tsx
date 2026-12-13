// Startup Expo page body: streamlined flow (Hero, Stats, Zones, Internship Fair, Investors, Startups, Apply).
import ApplyBand from "@/components/startup-expo/ApplyBand";
import ExpoHero from "@/components/startup-expo/ExpoHero";
import ExpoStats from "@/components/startup-expo/ExpoStats";
import ExpoZonesSection from "@/components/startup-expo/ExpoZonesSection";
import FeaturedStartupsSection from "@/components/startup-expo/FeaturedStartupsSection";
import InternshipFairSection from "@/components/startup-expo/InternshipFairSection";
import InvestorsSection from "@/components/startup-expo/InvestorsSection";
import Reveal from "@/components/ui/Reveal";

export default function StartupExpoContent() {
  return (
    <div className="relative mx-auto w-full max-w-[1440px] overflow-x-clip pb-12">
      <ExpoHero />
      <div className="mt-[64px] lg:mt-[104px]">
        <ExpoStats />
      </div>
      <div className="mt-[80px] lg:mt-[120px]">
        <ExpoZonesSection />
      </div>
      <div className="mt-[80px] lg:mt-[120px]">
        <InternshipFairSection />
      </div>
      <div className="mt-[80px] lg:mt-[120px]">
        <InvestorsSection />
      </div>
      <div className="mt-[80px] lg:mt-[120px]">
        <FeaturedStartupsSection />
      </div>
      <Reveal className="mt-[80px] lg:mt-[120px]">
        <ApplyBand />
      </Reveal>
    </div>
  );
}
