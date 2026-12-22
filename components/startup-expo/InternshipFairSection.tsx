import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import Reveal from "@/components/ui/Reveal";
import SectionLabel from "@/components/ui/SectionLabel";
import SplitText from "@/components/ui/SplitText";
import { internshipFairStats } from "@/data/startupExpo";
import { ROUTES } from "@/lib/routes";
import styles from "./ExpoStory.module.css";

export default function InternshipFairSection() {
  return (
    <section aria-labelledby="expo-programme-title" className={styles.container}>
      <SectionLabel>29–31 January 2027</SectionLabel>
      <h2 id="expo-programme-title" className={styles.heading}>
        <SplitText text="What to expect in 2027" />
      </h2>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_1.15fr] lg:items-center lg:gap-14">
        <Reveal className="relative aspect-[4/3] overflow-hidden rounded-lg border border-white/15">
          <Image
            src="/images/startup-expo/2026/kiosk.jpg"
            alt="Visitors talking to an exhibitor at a previous Startup Expo kiosk"
            fill
            sizes="(min-width: 1440px) 565px, (min-width: 1024px) 43vw, 95vw"
            className="object-cover object-[50%_59%]"
          />
        </Reveal>
        <div className="divide-y divide-white/15">
          <Reveal className="pb-6">
            <h3 className="text-2xl font-bold">A three-day showcase</h3>
            <p className={styles.intro}>
              Run live demos from your own 4 m² kiosk with space for two team members. Visitors can try
              products, ask questions and meet the founders behind them.
            </p>
          </Reveal>
          <Reveal className="py-6">
            <h3 className="text-2xl font-bold">One-to-one investor pitches</h3>
            <p className={styles.intro}>
              Present your pitch deck in a private meeting, get feedback from investors and discuss
              the next steps for your startup.
            </p>
          </Reveal>
          <Reveal className="pt-6">
            <h3 className="text-2xl font-bold">Workshops and alumni meetups</h3>
            <p className={styles.intro}>
              Join sessions with venture capitalists, learn from fellow founders and meet IIT Roorkee
              alumni who can help you find mentors and collaborators.
            </p>
          </Reveal>
        </div>
      </div>

      <section id="internship-fair" aria-labelledby="internship-fair-heading" className="mt-14 scroll-mt-[110px]">
        <Reveal className="grid gap-8 rounded-lg border border-white/15 bg-gradient-to-br from-[#001256]/85 via-[#060e28] to-[#040a1d] p-6 sm:p-10 lg:grid-cols-[1.25fr_1fr] lg:items-center lg:gap-12">
          <div>
            <h3 id="internship-fair-heading" className="text-3xl font-bold sm:text-4xl">
              <Link href={ROUTES.internshipFair} className="group inline-flex items-center gap-2 rounded hover:text-[#b3c7ff] focus-visible:outline-2 focus-visible:outline-offset-4">
                Internship &amp; Job Fair
                <ArrowUpRight aria-hidden="true" className="size-6 shrink-0 text-[#b3c7ff] transition-transform motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:translate-x-1" />
              </Link>
            </h3>
            <p className={styles.intro}>
              Meet startup teams hiring for internships and full-time roles. Offers in 2026 spanned AI,
              software, product management, consulting, finance and marketing.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href={ROUTES.passes} className="inline-flex w-full items-center justify-center sm:w-auto gap-2 rounded bg-[#1e74ff] px-5 py-3 font-semibold transition-colors hover:bg-[#3a86ff]">
                Register as a candidate <ArrowUpRight aria-hidden="true" className="size-4" />
              </Link>
              <Link href={`${ROUTES.signup}?pass=startup-expo`} className="inline-flex w-full items-center justify-center sm:w-auto rounded border border-white/25 bg-white/[0.04] px-5 py-3 font-semibold transition-colors hover:border-[#b3c7ff]/60 hover:bg-white/[0.08]">
                Hire at E-Summit
              </Link>
            </div>
          </div>
          <div className="border-t border-white/15 pt-6 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
            <SectionLabel>2026 fair highlights</SectionLabel>
            <dl className="mt-4 grid grid-cols-2 gap-5">
              {internshipFairStats.map(({ value, label }) => (
                <div key={label} className="flex flex-col gap-1">
                  <dt className="order-last font-rubik text-sm text-[#b3c7ff]">{label}</dt>
                  <dd className="text-4xl font-bold sm:text-5xl">
                    <AnimatedCounter value={value} suffix="+" />
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </section>
    </section>
  );
}
