"use client";
// Home "FAQs" (Figma 410:2349): heading, intro and Contact button beside a one-open-at-a-time accordion.
import { useState } from "react";
import FaqItem from "@/components/home/FaqItem";
import { faqs } from "@/data/faqs";
import SplitText from "@/components/ui/SplitText";
import Reveal from "@/components/ui/Reveal";

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  return (
    <section id="faqs" aria-labelledby="faqs-heading" className="relative w-full min-[1440px]:h-[696px]">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-[32px] px-[20px] py-[56px] sm:px-[40px] lg:flex-row lg:items-start lg:justify-between lg:gap-[40px] lg:px-[80px] lg:pt-[80px] min-[1440px]:pb-0">
        <div className="lg:w-[360px] lg:shrink-0">
          <h2 id="faqs-heading" className="font-satoshi text-[36px] font-bold leading-[normal] text-white sm:text-[44px] lg:text-[56px]">
            <SplitText text="FAQs" />
          </h2>
          <p className="mt-[16px] max-w-[360px] font-rubik text-[15px] font-normal leading-[1.55] text-[rgba(255,255,255,0.7)] sm:text-[16px] lg:mt-[60px]">
            Everything you need to know about E-Summit&apos;27. Can&apos;t find an answer? Reach out to the team.
          </p>
          <a
            href="mailto:esummit@iitr.ac.in"
            className="mt-[24px] inline-flex items-center overflow-clip rounded-[4px] border border-solid border-[rgba(255,255,255,0.4)] bg-[rgba(255,255,255,0.04)] px-[20px] py-[12px] font-rubik text-[15px] font-medium leading-[normal] text-white transition-colors hover:bg-[rgba(255,255,255,0.1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b3c7ff] lg:mt-[28px]"
          >
            Contact us
          </a>
        </div>
        <div className="w-full border-t border-solid border-[rgba(255,255,255,0.12)] lg:max-w-[760px]">
          {faqs.map((faq, i) => (
            <Reveal key={faq.question} delay={i * 0.06} y={18} blur={false}>
            <FaqItem
              key={faq.question}
              id={`faq-${i}`}
              faq={faq}
              open={openIndex === i}
              onToggle={() => setOpenIndex((prev) => (prev === i ? null : i))}
            />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
