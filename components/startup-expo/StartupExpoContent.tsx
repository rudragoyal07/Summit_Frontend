// Startup Expo page body: streamlined flow (Hero, Stats, Zones, Internship Fair, Investors, Startups, Apply).
import styles from "./ExpoStory.module.css";
import scroll from "@/components/ui/ScrollScenes.module.css";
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
    <div className={`${styles.expo} ${scroll.chapters} relative mx-auto w-full max-w-[1440px] overflow-x-clip pb-12`}>
      <div className={styles.launch}>
        <div className={styles.stage}>
          <ExpoHero />
          <div className={`${styles.stats} mt-[64px] lg:mt-[104px]`}>
            <ExpoStats />
          </div>
        </div>
      </div>
      <div className={`${styles.zones} mt-[80px] lg:mt-[120px]`}>
        <ExpoZonesSection />
      </div>
      <div className="mt-[80px] lg:mt-[120px]">
        <InternshipFairSection />
      </div>
      <div className={`${styles.investors} mt-[80px] lg:mt-[120px]`}>
        <InvestorsSection />
      </div>
      <div className={`${styles.startups} mt-[80px] lg:mt-[120px]`}>
        <FeaturedStartupsSection />
      </div>
      <Reveal className="mt-[80px] lg:mt-[120px]">
        <ApplyBand />
      </Reveal>
    </div>
  );
}
