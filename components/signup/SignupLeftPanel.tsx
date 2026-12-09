// Signup left copy panel (Figma 422:2904 / 422:2925 / 422:2948): "Be a part of" + E-Summit'27 wordmark, intro, perks.
import Image from "next/image";
import { SIGNUP_PANEL, SIGNUP_STEPS } from "@/data/signup";
import { cn } from "@/lib/cn";
import type { SignupStep } from "@/lib/signupValidation";

export interface SignupLeftPanelProps {
  /** Current step: the panel copy is identical, only its Figma y-offset differs per step. */
  step: SignupStep;
}

export default function SignupLeftPanel({ step }: SignupLeftPanelProps) {
  return (
    <div
      className={cn(
        "mx-auto flex w-full max-w-[560px] flex-col items-start gap-[16px] lg:mx-0 lg:max-w-[480px] lg:flex-1 lg:gap-[20px] min-[1440px]:w-[480px] min-[1440px]:flex-none min-[1440px]:transition-[margin] min-[1440px]:duration-300 motion-reduce:transition-none",
        SIGNUP_STEPS[step].panelOffsetClass,
      )}
    >
      <div className="flex w-full flex-col items-start gap-[20px] lg:gap-[34px]">
        <h1 className="flex w-full max-w-[399px] flex-col items-start gap-[14px] lg:gap-[29px]">
          <span className="font-satoshi text-[36px] font-medium leading-[normal] tracking-[-0.72px] text-white sm:text-[44px] sm:tracking-[-0.88px] lg:text-[56px] lg:tracking-[-1.12px]">
            {SIGNUP_PANEL.titleLead}
          </span>
          {/* SVG is 423.6×122.452 incl. glow overflow around the 395×93.852 box (inset −15.24% −3.62%). */}
          <span className="relative block aspect-[395/93.852] w-[240px] sm:w-[300px] lg:w-full lg:max-w-[395px]">
            <Image
              src="/images/signup/esummit27-wordmark.svg"
              alt={SIGNUP_PANEL.wordmarkAlt}
              width={424}
              height={122}
              priority
              className="absolute -inset-x-[3.62%] -inset-y-[15.24%] block h-[130.48%] w-[107.24%] max-w-none"
            />
          </span>
        </h1>
        <p className="w-full font-rubik text-[16px] font-normal leading-[1.55] text-[rgba(255,255,255,0.75)] lg:text-[18px]">
          {SIGNUP_PANEL.description}
        </p>
      </div>
      <ul className="hidden flex-col items-start gap-[12px] pt-[8px] sm:flex">
        {SIGNUP_PANEL.perks.map((perk) => (
          <li key={perk} className="flex items-center gap-[10px]">
            <Image src="/icons/signup/icon-sparkle.svg" alt="" width={14} height={14} className="size-[14px] shrink-0" />
            <span className="font-rubik text-[15px] font-normal leading-[normal] text-[rgba(255,255,255,0.85)]">{perk}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
