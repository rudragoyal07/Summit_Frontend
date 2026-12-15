"use client";
// Home "FAQs" section: clean two-column accordion layout.
import { useState } from "react";
import FaqItem from "@/components/home/FaqItem";
import Reveal from "@/components/ui/Reveal";
import SplitText from "@/components/ui/SplitText";
import { faqs } from "@/data/faqs";

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  return (
    <section id="faqs" aria-labelledby="faqs-heading" className="relative w-full py-[80px] lg:py-[120px]">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-[40px] px-[20px] sm:px-[40px] lg:flex-row lg:items-start lg:justify-between lg:gap-[64px] lg:px-[80px]">
        <div className="lg:w-[360px] lg:shrink-0">
          <h2
            id="faqs-heading"
            className="font-satoshi text-[36px] font-bold leading-[1.1] text-white sm:text-[44px] lg:text-[56px]"
          >
            <SplitText text="FAQs" />
          </h2>
          <p className="mt-4 max-w-[330px] font-rubik text-[15px] leading-[1.65] text-white/65">
            Answers on passes, on-campus accommodation, competitions, and logistics for 29–31 Jan 2027.
          </p>
          <a
            href="mailto:esummit@iitr.ac.in"
            className="mt-7 inline-flex items-center justify-center rounded-[4px] border border-white/25 bg-white/[0.04] px-[20px] py-[12px] font-satoshi text-[14px] font-semibold text-white transition-colors hover:border-[#b3c7ff]/60 hover:bg-white/[0.08]"
          >
            Contact E-Cell Team
          </a>
        </div>

        <div className="w-full border-t border-white/[0.12] lg:max-w-[760px]">
          {faqs.map((faq, i) => (
            <Reveal key={faq.question} delay={i * 0.03} y={12} blur={false}>
              <FaqItem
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
