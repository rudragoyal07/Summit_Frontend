// Main-column section with a top divider and Rubik 26px heading (Figma "Section / …" frames); rises in on scroll.
import type { ReactNode } from "react";
import Reveal from "@/components/ui/Reveal";

interface EventSectionProps {
  title: string;
  children: ReactNode;
}

export default function EventSection({ title, children }: EventSectionProps) {
  return (
    <Reveal as="section" y={24} className="flex w-full flex-col items-start gap-[16px] border-t border-solid border-[rgba(255,255,255,0.12)] pt-[24px]">
      <h2 className="font-rubik text-[22px] font-medium leading-[normal] text-white sm:text-[26px]">{title}</h2>
      {children}
    </Reveal>
  );
}
