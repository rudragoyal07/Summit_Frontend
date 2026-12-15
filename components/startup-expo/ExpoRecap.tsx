import Image from "next/image";
import Reveal from "@/components/ui/Reveal";
import SectionLabel from "@/components/ui/SectionLabel";
import SplitText from "@/components/ui/SplitText";
import styles from "./ExpoStory.module.css";

const moments = [
  {
    photo: "exhibition",
    alt: "Visitors gathered around a row of outdoor startup kiosks at IIT Roorkee",
    title: "On the exhibition floor",
    caption: "Founders put products in visitors’ hands and heard what they would change.",
  },
  {
    photo: "pitch",
    alt: "A team presenting a pitch deck across the table from investors",
    title: "Inside the pitch room",
    caption: "In private meetings, teams walked investors through the numbers behind their ideas.",
  },
  {
    photo: "panel",
    alt: "Venture capital panel speaking to the audience on the outdoor stage",
    title: "The first cheque",
    caption: "A panel of investors shared how they decide which early-stage teams to back.",
  },
];

export default function ExpoRecap() {
  return (
    <section aria-labelledby="expo-recap-title" className={styles.container}>
      <SectionLabel>E-Summit ’26 · IIT Roorkee</SectionLabel>
      <h2 id="expo-recap-title" className={styles.heading}>
        <SplitText text="Inside the 2026 Expo" />
      </h2>
      <p className={styles.intro}>
        More than 70 startups came to campus in 2026. A first conversation at a stall could lead to a product
        demo, a pitch behind closed doors or an offer to join the team.
      </p>
      <div className={`${styles.moments} mt-8 grid gap-4 md:grid-cols-3`}>
        {moments.map(({ photo, alt, title, caption }, index) => (
          <Reveal as="figure" key={photo} delay={index * 0.08} className="group relative isolate flex min-h-[310px] items-end overflow-hidden rounded-lg border border-white/15 bg-[#07132a] md:min-h-[405px]">
            <Image
              src={`/images/startup-expo/2026/${photo}.jpg`}
              alt={alt}
              fill
              sizes="(min-width: 1440px) 420px, (min-width: 768px) 32vw, 95vw"
              className="-z-10 object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105"
            />
            <figcaption className="w-full bg-gradient-to-t from-[#02081b] via-[#02081b]/90 to-transparent px-5 pb-6 pt-24 lg:px-7">
              <h3 className="text-[22px] font-bold leading-tight lg:text-2xl">{title}</h3>
              <p className="mt-2 font-rubik text-sm leading-relaxed text-white/80">{caption}</p>
            </figcaption>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
