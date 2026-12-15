import InvestorCard from "@/components/startup-expo/InvestorCard";
import Reveal from "@/components/ui/Reveal";
import SectionLabel from "@/components/ui/SectionLabel";
import SplitText from "@/components/ui/SplitText";
import { previousInvestors } from "@/data/startupExpo";
import styles from "./ExpoStory.module.css";

export default function InvestorsSection() {
  return (
    <section aria-labelledby="expo-investors-title" className={styles.container}>
      <SectionLabel>Startup Expo ’26</SectionLabel>
      <h2 id="expo-investors-title" className={styles.heading}>
        <SplitText text="Our Previous Investors" />
      </h2>
      <p className={styles.intro}>
        The 2026 pitch sessions led to funding for some teams and early commitments for others. Explore the
        venture funds, angel networks and accelerators that joined us.
      </p>

      <ul className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5 xl:grid-cols-4">
        {previousInvestors.map((investor, index) => (
          <Reveal as="li" key={investor.logo} delay={(index % 4) * 0.045}>
            <InvestorCard investor={investor} />
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
