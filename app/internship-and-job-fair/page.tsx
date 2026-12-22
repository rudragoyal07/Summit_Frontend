import type { Metadata } from "next";
import Image from "next/image";
import { ArrowDown, ArrowUpRight, Mail } from "lucide-react";
import CampusScene from "@/components/internship-fair/CampusScene";
import PageShell from "@/components/layout/PageShell";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import SectionLabel from "@/components/ui/SectionLabel";
import SplitText from "@/components/ui/SplitText";
import scroll from "@/components/ui/ScrollScenes.module.css";
import { fairEmail, fairEmailCC, hiringTimeline, pastRecruiters } from "@/data/internshipFair";
import { internshipFairStats } from "@/data/startupExpo";
import { ROUTES } from "@/lib/routes";
import styles from "./Fair.module.css";

export const metadata: Metadata = {
  alternates: { canonical: ROUTES.internshipFair },
  title: "Internship & Job Fair",
  description: "Meet past recruiters, check the screening and interview dates, and learn how to hire at IIT Roorkee’s E-Summit ’27 Internship & Job Fair.",
};

function FairHero() {
  return (
    <section aria-labelledby="fair-title" className={styles.hero}>
      <div className="relative z-[1] max-w-[580px]">
        <p className="font-geist-mono text-xs uppercase tracking-[0.12em] text-[#b3c7ff] sm:text-sm">
          29–31 January 2027 · IIT Roorkee
        </p>
        <h1 id="fair-title" className="mt-5 text-[clamp(3rem,8vw,6.5rem)] font-bold leading-[1.02] tracking-[-0.04em]">
          <SplitText text="Internship" onMount />
          <br />
          <SplitText text="& Job Fair" onMount delay={0.12} />
        </h1>
        <Reveal delay={0.18}>
          <p className="mt-6 max-w-[32rem] font-rubik text-base leading-relaxed text-[#cbd6ed] sm:text-lg">
            Meet startup teams hiring for summer internships, winter internships and full-time roles at E-Summit’27.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={ROUTES.passes} className="gap-2">
              View passes <ArrowUpRight aria-hidden="true" className="size-4" />
            </Button>
            <Button href="#for-recruiters" variant="outline" className="gap-2">
              Hire at the fair <ArrowDown aria-hidden="true" className="size-4" />
            </Button>
          </div>
        </Reveal>
      </div>
      <div className={styles.sky}><CampusScene /></div>
    </section>
  );
}

const highlights = [...internshipFairStats, { value: 15000, label: "Students reached across the summit" }];

function PastRecruiters() {
  return (
    <section aria-labelledby="past-recruiters" className="relative">
      <div className="flex flex-col gap-8 xl:flex-row xl:items-center xl:justify-between">
        <div>
          <SectionLabel>E-Summit ’26 highlights</SectionLabel>
          <h2 id="past-recruiters" className={styles.heading}><SplitText text="Past recruiters" /></h2>
        </div>
        <dl className="grid grid-cols-3 divide-x divide-white/15 xl:max-w-[660px]">
          {highlights.map(({ value, label }, i) => (
            <div key={label} className="flex flex-col gap-1 px-3 first:pl-0 last:pr-0 sm:px-7">
              <dt className="order-last font-rubik text-xs leading-normal text-[#b3c7ff] sm:text-sm">{label}</dt>
              <dd className="text-[clamp(1.4rem,6.5vw,2.75rem)] font-bold tracking-tight">
                <AnimatedCounter value={value} suffix="+" delay={i * 0.1} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
      <ul className="mt-9 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-5">
        {pastRecruiters.map(({ name, file, width }, i) => (
          <Reveal as="li" key={name} delay={(i % 5) * 0.04}
            className="relative flex aspect-[2.15] items-center justify-center overflow-hidden rounded-lg bg-white shadow-[0_8px_32px_#00071850]">
            <Image
              src={`/images/internship-fair/recruiters/${file}`}
              alt={name}
              width={420}
              height={200}
              sizes="(min-width: 1024px) 240px, 45vw"
              className={`absolute h-auto ${width} contrast-[1.09]`}
            />
          </Reveal>
        ))}
      </ul>
      <p className={`${styles.copy} mt-5`}>
        Last year, students received offers in AI and machine learning, software, product management,
        consulting, finance and marketing.
      </p>
    </section>
  );
}

function HiringTimeline() {
  return (
    <section aria-labelledby="fair-timeline" className={styles.section}>
      <SectionLabel>E-Summit ’27</SectionLabel>
      <h2 id="fair-timeline" className={styles.heading}><SplitText text="How the fair works" /></h2>
      <p className={`${styles.copy} mt-4 max-w-3xl`}>
        Explore roles in software and core engineering, product, design, AI and machine learning, data science, finance and business.
      </p>
      <div className="mt-10 grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div className={styles.photos}>
          <Reveal as="figure" className="col-span-2">
            <Image src="/images/internship-fair/conversations.jpg" alt="Students meeting the team at the StockBox booth" fill sizes="(min-width: 1024px) 560px, 92vw" />
          </Reveal>
          <Reveal as="figure" delay={0.06}>
            <Image src="/images/internship-fair/candidates.jpg" alt="Candidates visiting an exhibitor at the fair" fill sizes="(min-width: 1024px) 280px, 45vw" />
          </Reveal>
          <Reveal as="figure" delay={0.12}>
            <Image src="/images/internship-fair/recruiters.jpg" alt="Students talking to the VisaPrep team" fill sizes="(min-width: 1024px) 280px, 45vw" />
          </Reveal>
        </div>
        <ol className={styles.timeline}>
          {hiringTimeline.map(({ title, date, description }, i) => (
            <Reveal as="li" key={title} delay={i * 0.06}>
              <p className="font-geist-mono text-[13px] text-[#a9c9ff]">{date}</p>
              <h3 className="mt-2 text-2xl font-bold">{title}</h3>
              <p className={`${styles.copy} mt-2`}>{description}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

const benefits = [
  "Meet students from IIT Roorkee and other institutions across India.",
  "Interview shortlisted candidates in a dedicated space on campus.",
  "Introduce your team through E-Summit’s social media and campus campaigns.",
  "Host a workshop, an interactive session or a recruitment event.",
  "Connect with founders, corporate leaders, venture capitalists and other partners.",
];

function RecruiterGuide() {
  return (
    <section id="for-recruiters" aria-labelledby="recruiter-guide" className={`${styles.section} ${styles.guide}`}>
      <div>
        <SectionLabel>For recruiters</SectionLabel>
        <h2 id="recruiter-guide" className={styles.heading}><SplitText text="Hire at the fair" /></h2>
        <ul className="mt-7 divide-y divide-white/15">
          {benefits.map((benefit, i) => (
            <Reveal as="li" key={benefit} delay={i * 0.04} className={`${styles.copy} flex gap-4 py-4`}>
              <span aria-hidden="true" className="text-[#a9c9ff]">✦</span>{benefit}
            </Reveal>
          ))}
        </ul>
      </div>
      <Reveal className="rounded-xl border border-white/15 bg-gradient-to-br from-[#0d2663]/85 to-[#060e23]/95 p-6 sm:p-9">
        <h3 className="text-2xl font-bold">Company registration</h3>
        <p className="mt-2 text-sm font-medium text-[#b3c7ff]">Complete all three steps before 5 January 2027.</p>
        <ol className={`${styles.copy} mt-6 list-decimal space-y-4 pl-5 marker:text-[#a9c9ff]`}>
          <li>
            Pay E-Cell’s <strong className="text-white">₹5,000 logistics fee</strong>. You’ll receive a full refund if
            you hire at least five interns through the fair.
          </li>
          <li>
            Complete the company registration form with your organisation details, stipend range, location,
            summer or winter intake and payment confirmation. Specify the number and length of interviews
            and whether you can attend one or both days.
          </li>
          <li>
            Email your job and internship descriptions to{" "}
            <a href={`mailto:${fairEmail}?cc=${fairEmailCC}`}>{fairEmail}</a> and copy{" "}
            <a href={`mailto:${fairEmailCC}`}>{fairEmailCC}</a> so students can prepare for the right test.
          </li>
        </ol>
        <Button
          href={`mailto:${fairEmail}?cc=${fairEmailCC}&subject=E-Summit%202027%20-%20Company%20registration%20form%20request`}
          className="mt-7 gap-2"
          size="sm"
        >
          <Mail aria-hidden="true" className="size-4" /> Request the form
        </Button>
      </Reveal>
    </section>
  );
}

export default function InternshipFairPage() {
  return (
    <PageShell withHeaderOffset sparklesPage="startup-expo" footerClassName={scroll.finale}>
      <div className={`${styles.page} ${scroll.chapters}`}>
        <FairHero />
        <PastRecruiters />
        <HiringTimeline />
        <RecruiterGuide />
      </div>
    </PageShell>
  );
}
