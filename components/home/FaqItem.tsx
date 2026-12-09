"use client";
// One "FAQ / Item" (Figma 349:309): accessible disclosure button with plus/minus icon and an animated-height answer.
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { Faq } from "@/data/faqs";

export interface FaqItemProps {
  faq: Faq;
  id: string;
  open: boolean;
  onToggle: () => void;
}

export default function FaqItem({ faq, id, open, onToggle }: FaqItemProps) {
  const reduceMotion = useReducedMotion();
  const buttonId = `${id}-button`;
  const panelId = `${id}-panel`;
  return (
    <div className="w-full border-b border-solid border-[rgba(255,255,255,0.12)] py-[24px]">
      <h3>
        <button
          id={buttonId}
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
          className="flex w-full items-center justify-between gap-[16px] rounded-[2px] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b3c7ff] focus-visible:ring-offset-4 focus-visible:ring-offset-[#000718]"
        >
          <span className="min-w-px flex-1 font-rubik text-[17px] font-medium leading-[normal] text-white sm:text-[20px]">{faq.question}</span>
          <Image
            src={open ? "/icons/home/faq-icon-minus.svg" : "/icons/home/faq-icon-plus.svg"}
            alt=""
            width={20}
            height={20}
            className="size-[20px] shrink-0"
          />
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            role="region"
            aria-labelledby={buttonId}
            key="panel"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.3, ease: [0.4, 0, 0.2, 1] }}
            className="overflow-hidden"
          >
            <p className="pt-[12px] font-rubik text-[15px] font-normal leading-[1.55] text-[rgba(255,255,255,0.7)] sm:text-[16px]">{faq.answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
