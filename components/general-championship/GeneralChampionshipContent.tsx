// General Championship (/general-championship): calm, architectural page detailing inter-college contingent competition, points matrix, scoring arenas & registration.
"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import Button from "@/components/ui/Button";
import CtaButton from "@/components/ui/CtaButton";
import Reveal, { EASE_OUT_EXPO } from "@/components/ui/Reveal";
import SplitText from "@/components/ui/SplitText";
import { EVENTS } from "@/data/events";
import {
  GC_HOW_IT_WORKS,
  GC_METRICS,
  GC_OVERVIEW,
  GC_POINTS_MATRIX,
  GC_RULES,
} from "@/data/generalChampionship";
import { ACCOMMODATION_NOTE, SUMMIT_DATES_LABEL, SUMMIT_VENUE_LABEL } from "@/data/siteConfig";
import { ROUTES } from "@/lib/routes";

export default function GeneralChampionshipContent() {
  const reduce = useReducedMotion();

  return (
    <div className="relative w-full pb-[88px]">
      <div className="mx-auto w-full max-w-[1440px] px-[20px] sm:px-[40px] lg:px-[80px]">
        {/* Hero */}
        <section className="pt-[40px] lg:pt-[64px]">
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
            className="font-geist-mono text-[11px] uppercase tracking-[0.2em] text-[#b3c7ff]"
          >
            {GC_OVERVIEW.eyebrow}
          </motion.p>

          <h1 className="mt-4 max-w-[820px] font-satoshi text-[40px] font-bold leading-[1.08] tracking-[-0.025em] text-white sm:text-[56px] lg:text-[68px]">
            <SplitText text={GC_OVERVIEW.title} onMount delay={0.12} />
          </h1>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.22, ease: EASE_OUT_EXPO }}
            className="mt-6 max-w-[720px] font-rubik text-[16px] leading-[1.7] text-white/70 sm:text-[18px]"
          >
            {GC_OVERVIEW.subtitle}
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.32, ease: EASE_OUT_EXPO }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <CtaButton href={ROUTES.passes} className="h-[48px] px-7 text-[15px]">
              Get Summit Passes
            </CtaButton>
            <Button variant="outline" size="md" href={ROUTES.events} className="h-[48px] px-6">
              View All Competitions
            </Button>
          </motion.div>

          {/* Key metrics strip */}
          <dl className="mt-14 grid grid-cols-2 gap-y-8 border-y border-white/[0.1] py-10 sm:grid-cols-4">
            {GC_METRICS.map((m, i) => (
              <Reveal key={m.label} delay={i * 0.06}>
                <dd className="font-satoshi text-[clamp(24px,8vw,34px)] font-bold leading-none text-white sm:text-[clamp(28px,4.4vw,42px)]">
                  <AnimatedCounter value={m.value} delay={i * .12} />
                </dd>
                <dt className="mt-2 font-geist-mono text-[11px] uppercase tracking-[0.16em] text-[#b3c7ff]/80">
                  {m.label}
                </dt>
              </Reveal>
            ))}
          </dl>
        </section>

        {/* How it works */}
        <section aria-labelledby="gc-how-heading" className="pt-[72px] lg:pt-[104px]">
          <h2
            id="gc-how-heading"
            className="font-satoshi text-[32px] font-bold leading-[1.15] text-white sm:text-[40px]"
          >
            <SplitText text="How Contingents Compete" />
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-x-12 gap-y-2 md:grid-cols-2">
            {GC_HOW_IT_WORKS.map((step, i) => (
              <Reveal key={step.index} delay={i * 0.06}>
                <div className="border-t border-white/[0.1] py-7">
                  <span className="font-geist-mono text-[11px] uppercase tracking-[0.18em] text-[#b3c7ff]">
                    STEP {step.index}
                  </span>
                  <h3 className="mt-2.5 font-satoshi text-[22px] font-bold text-white">{step.title}</h3>
                  <p className="mt-2 font-rubik text-[15px] leading-[1.68] text-white/65">{step.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Scoring Matrix */}
        <section aria-labelledby="gc-points-heading" className="pt-[72px] lg:pt-[104px]">
          <div className="max-w-[620px]">
            <h2
              id="gc-points-heading"
              className="font-satoshi text-[32px] font-bold leading-[1.15] text-white sm:text-[40px]"
            >
              <SplitText text="Points & Standings" />
            </h2>
            <p className="mt-3 font-rubik text-[15px] leading-[1.65] text-white/60">
              Points are awarded per competition tier and tallied across the summit to determine the overall champion contingent.
            </p>
          </div>

          <Reveal delay={0.08} className="mt-10 overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="border-y border-white/[0.12] font-geist-mono text-[11px] uppercase tracking-[0.16em] text-[#b3c7ff]/85">
                  <th className="py-4 pr-6 font-normal">Competition Tier</th>
                  <th className="px-4 py-4 font-normal">1st Place</th>
                  <th className="px-4 py-4 font-normal">2nd Place</th>
                  <th className="px-4 py-4 font-normal">3rd Place</th>
                  <th className="py-4 pl-4 font-normal">Finalist</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.08] font-rubik text-[15px]">
                {GC_POINTS_MATRIX.map((row) => (
                  <tr key={row.tier} className="transition-colors hover:bg-white/[0.02]">
                    <td className="py-5 pr-6 font-satoshi font-semibold text-white">{row.tier}</td>
                    <td className="px-4 py-5 font-geist-mono text-[#b3c7ff]">{row.first}</td>
                    <td className="px-4 py-5 font-geist-mono text-white/80">{row.second}</td>
                    <td className="px-4 py-5 font-geist-mono text-white/70">{row.third}</td>
                    <td className="py-5 pl-4 font-geist-mono text-white/55">{row.finalist}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
        </section>

        {/* Scoring Arenas Directory */}
        <section aria-labelledby="gc-arenas-heading" className="pt-[72px] lg:pt-[104px]">
          <h2
            id="gc-arenas-heading"
            className="font-satoshi text-[32px] font-bold leading-[1.15] text-white sm:text-[40px]"
          >
            <SplitText text="Scoring Competitions" />
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-x-14 md:grid-cols-2">
            {EVENTS.map((ev, i) => (
              <Reveal key={ev.slug} delay={i * 0.03} y={12} blur={false}>
                <Link
                  href={ROUTES.event(ev.slug)}
                  className="group flex items-baseline justify-between gap-4 border-b border-white/[0.08] py-5 transition-colors hover:border-[#b3c7ff]/45"
                >
                  <div>
                    <h3 className="font-satoshi text-[19px] font-semibold text-white transition-colors group-hover:text-[#b3c7ff]">
                      {ev.title}
                    </h3>
                    <p className="mt-1 font-geist-mono text-[11px] uppercase tracking-[0.14em] text-white/45">
                      {ev.track} · {ev.prizePool}
                    </p>
                  </div>
                  <ArrowUpRight className="size-4 shrink-0 text-white/35 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#b3c7ff]" />
                </Link>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Guidelines & Contingent Support */}
        <section aria-labelledby="gc-rules-heading" className="pt-[72px] lg:pt-[104px]">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1fr)_400px]">
            <div>
              <h2
                id="gc-rules-heading"
                className="font-satoshi text-[32px] font-bold leading-[1.15] text-white sm:text-[40px]"
              >
                <SplitText text="Contingent Guidelines" />
              </h2>
              <ul className="mt-8 divide-y divide-white/[0.08] border-y border-white/[0.08]">
                {GC_RULES.map((rule, idx) => (
                  <li key={rule} className="flex items-baseline gap-4 py-4 font-rubik text-[15px] leading-[1.65] text-white/75">
                    <span className="font-geist-mono text-[11px] text-[#b3c7ff]">0{idx + 1}</span>
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Reveal delay={0.1}>
              <aside className="flex flex-col justify-between rounded-[6px] border border-white/[0.12] bg-gradient-to-b from-[#0f1d59]/80 to-[#060c22] p-8">
                <div>
                  <p className="font-geist-mono text-[11px] uppercase tracking-[0.16em] text-[#b3c7ff]">
                    {SUMMIT_DATES_LABEL} · {SUMMIT_VENUE_LABEL}
                  </p>
                  <h3 className="mt-3 font-satoshi text-[24px] font-bold text-white">Bring Your College Contingent</h3>
                  <p className="mt-3 font-rubik text-[14.5px] leading-[1.65] text-white/65">
                    {ACCOMMODATION_NOTE} Register your team members and nominate your Contingent Leader through our portal.
                  </p>
                </div>

                <div className="mt-8 flex flex-col gap-3">
                  <CtaButton href={ROUTES.signup} className="h-[46px] w-full text-[15px]">
                    Register Your Contingent
                  </CtaButton>
                  <a
                    href="mailto:esummit@iitr.ac.in?subject=General%20Championship%20Contingent%20Enquiry"
                    className="flex h-[44px] w-full items-center justify-center rounded-[4px] border border-white/20 font-satoshi text-[14px] font-medium text-white/85 transition-colors hover:border-[#b3c7ff]/55 hover:text-white"
                  >
                    Contact Contingent Desk
                  </a>
                </div>
              </aside>
            </Reveal>
          </div>
        </section>
      </div>
    </div>
  );
}
