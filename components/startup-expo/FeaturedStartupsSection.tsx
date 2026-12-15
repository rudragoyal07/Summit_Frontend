import Reveal from "@/components/ui/Reveal";
import SectionLabel from "@/components/ui/SectionLabel";
import SplitText from "@/components/ui/SplitText";
import { founderQuotes } from "@/data/startupExpo";
import StartupGallery from "./StartupGallery";
import styles from "./ExpoStory.module.css";

export default function FeaturedStartupsSection() {
  return (
    <section aria-labelledby="expo-startups-title" className={styles.container}>
      <SectionLabel>Startup Expo ’26</SectionLabel>
      <h2 id="expo-startups-title" className={styles.heading}>
        <SplitText text="Standout Startups of 2026" />
      </h2>
      <p className={styles.intro}>
        Mindsy brought mental health support to the campus conversation. Knovia.ai showed how AI can
        match people’s skills to jobs. Meet a selection of the teams who exhibited alongside them.
      </p>
      <StartupGallery />

      <div className="mt-10 grid gap-8 md:grid-cols-2 md:gap-14">
        {founderQuotes.map(({ name, role, quote }, index) => (
          <Reveal as="figure" key={name} delay={index * 0.1} className="flex flex-col justify-between">
            <blockquote className="font-satoshi text-xl font-medium leading-relaxed text-[#eef3ff] sm:text-2xl">
              “{quote}”
            </blockquote>
            <figcaption className="mt-5">
              <span className="block font-bold">{name}</span>
              <span className="font-rubik text-sm text-[#b3c7ff]">{role}</span>
            </figcaption>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
