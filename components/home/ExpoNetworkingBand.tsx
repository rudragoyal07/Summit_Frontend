"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import CampusScene from "@/components/internship-fair/CampusScene";
import { EASE_OUT_EXPO } from "@/components/ui/Reveal";
import SplitText from "@/components/ui/SplitText";
import { ROUTES } from "@/lib/routes";

interface ExperienceCardData {
  id: string;
  title: string;
  description: string;
  image?: string;
  imagePosition?: string;
  href?: string;
  ctaLabel?: string;
}

const EXPERIENCES: ExperienceCardData[] = [
  {
    id: "startup-expo",
    title: "Startup Expo",
    description:
      "Explore live demos from 120+ startups, one-to-one investor pitches and the on-campus Internship & Job Fair.",
    image: "/images/startup-expo/hero-expo-spire.webp",
    imagePosition: "object-right",
    href: ROUTES.startupExpo,
    ctaLabel: "Explore Startup Expo",
  },
  {
    id: "general-championship",
    title: "General Championship",
    description:
      "College contingents compete across E-Summit'27 competitions, rewarding sustained excellence, consistency, and all-round team performance.",
    image: "/images/home/experiences/general-championship.jpg",
    imagePosition: "object-right",
    href: ROUTES.generalChampionship,
    ctaLabel: "Explore General Championship",
  },
  {
    id: "internship-fair",
    title: "Internship & Job Fair",
    description:
      "Meet teams hiring for summer and winter internships and full-time roles. See past recruiters and find out how screening and interviews work.",
    href: ROUTES.internshipFair,
    ctaLabel: "Explore the fair",
  },
  {
    id: "networking-lounge",
    title: "Networking Lounge",
    description:
      "A dedicated campus lounge where founders, venture capitalists, IIT Roorkee alumni, and operators meet for investor speed-dating, mixers, and 1-on-1 mentor conversations.",
    image: "/images/home/experiences/networking-lounge.jpg",
    imagePosition: "object-right",
  },
  {
    id: "pitch-in-the-car",
    title: "Pitch on Wheels",
    description:
      "Skip the formal stage and step into a moving car across IIT Roorkee with active angels and VCs. You get one ride to pitch your startup, take candid feedback, and spark funding talks.",
    image: "/images/home/experiences/pitch-in-car.jpg",
    imagePosition: "object-right",
  },
];

function CardBackdrop({ image, imagePosition }: { image?: string; imagePosition?: string }) {
  if (!image) {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute right-[-18%] top-1/2 w-[105%] -translate-y-1/2 opacity-40 sm:right-[-10%] sm:w-[80%] sm:opacity-60 lg:right-[-3%] lg:w-[58%] lg:opacity-100">
          <CampusScene />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#050b1f] via-[#050b1f]/50 to-transparent lg:via-[#050b1f]/10" />
      </div>
    );
  }

  return (
    <>
      <Image
        src={image}
        alt=""
        fill
        sizes="(min-width: 1024px) 50vw, 100vw"
        className={`pointer-events-none object-cover ${imagePosition ?? "object-center"} opacity-65 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]`}
      />
      {/* Seamless left-to-right & bottom-to-top dark navy scrim so artwork blends naturally with crystal-clear text */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#050b1f] via-[#050b1f]/82 to-[#050b1f]/20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050b1f]/90 via-transparent to-[#050b1f]/30"
      />
    </>
  );
}

export default function ExpoNetworkingBand() {
  const reduce = useReducedMotion();

  return (
    <section
      id="experiences"
      aria-labelledby="experiences-heading"
      className="relative w-full scroll-mt-[96px] py-[72px] lg:py-[112px]"
    >
      <div className="mx-auto w-full max-w-[1440px] px-[20px] sm:px-[40px] lg:px-[80px]">
        <div className="max-w-[540px]">
          <h2
            id="experiences-heading"
            className="font-satoshi text-[36px] font-bold leading-[1.1] text-white sm:text-[48px] lg:text-[56px]"
          >
            <SplitText text="Flagship Experiences" />
          </h2>
          <p className="mt-3 font-rubik text-[15.5px] leading-[1.6] text-white/60">
            Five signature experiences across the IIT Roorkee campus during E-Summit&apos;27.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {EXPERIENCES.map((item, i) => {
            const motionProps = reduce
              ? {}
              : {
                  initial: { opacity: 0, y: 16 },
                  whileInView: { opacity: 1, y: 0 },
                  viewport: { once: true, amount: 0.08 },
                  transition: { duration: 0.45, delay: i * 0.04, ease: EASE_OUT_EXPO },
                };

            if (item.href) {
              return (
                <motion.div key={item.id} {...motionProps} className={item.id === "internship-fair" ? "h-full lg:col-span-2" : "h-full"}>
                  <Link
                    href={item.href}
                    className="group relative flex h-full min-h-[320px] flex-col justify-between overflow-hidden rounded-[6px] border border-white/[0.1] bg-[#050b1f] p-8 transition-[border-color,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-[#b3c7ff]/45 sm:p-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b3c7ff]"
                  >
                    <CardBackdrop image={item.image} imagePosition={item.imagePosition} />

                    <div className="relative z-[1] max-w-[420px]">
                      <h3 className="font-satoshi text-[28px] font-bold leading-[1.15] text-white transition-colors duration-300 group-hover:text-[#b3c7ff] sm:text-[34px]">
                        {item.title}
                      </h3>
                      <p className="mt-3.5 font-rubik text-[15px] leading-[1.68] text-white/75">
                        {item.description}
                      </p>
                    </div>

                    <span className="relative z-[1] mt-10 inline-flex items-center gap-1.5 font-satoshi text-[15px] font-semibold text-white transition-colors group-hover:text-[#b3c7ff]">
                      {item.ctaLabel}
                      <ArrowUpRight className="size-4 text-[#b3c7ff] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  </Link>
                </motion.div>
              );
            }

            return (
              <motion.article
                key={item.id}
                {...motionProps}
                className="group relative flex h-full min-h-[320px] flex-col justify-end overflow-hidden rounded-[6px] border border-white/[0.1] bg-[#050b1f] p-8 transition-[border-color,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-white/25 sm:p-10"
              >
                <CardBackdrop image={item.image} imagePosition={item.imagePosition} />

                <div className="relative z-[1] max-w-[440px]">
                  <h3 className="font-satoshi text-[28px] font-bold leading-[1.15] text-white sm:text-[34px]">
                    {item.title}
                  </h3>
                  <p className="mt-3.5 font-rubik text-[15px] leading-[1.68] text-white/75">
                    {item.description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
