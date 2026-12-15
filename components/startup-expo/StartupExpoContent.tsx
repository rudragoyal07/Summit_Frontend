import styles from "./ExpoStory.module.css";
import scroll from "@/components/ui/ScrollScenes.module.css";
import ApplyBand from "@/components/startup-expo/ApplyBand";
import ExpoHero from "@/components/startup-expo/ExpoHero";
import ExpoStats from "@/components/startup-expo/ExpoStats";
import ExpoRecap from "@/components/startup-expo/ExpoRecap";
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
      <div className={`${styles.recap} mt-20 lg:mt-28`}>
        <ExpoRecap />
      </div>
      <div className={`${styles.investors} mt-20 lg:mt-28`}>
        <InvestorsSection />
      </div>
      <div className={`${styles.startups} mt-20 lg:mt-28`}>
        <FeaturedStartupsSection />
      </div>
      <div className="mt-20 lg:mt-28">
        <InternshipFairSection />
      </div>
      <Reveal className="mt-12 lg:mt-16">
        <ApplyBand />
      </Reveal>
    </div>
  );
}
