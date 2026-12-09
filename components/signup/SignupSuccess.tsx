// Signup success state (not drawn in Figma): on-brand confirmation shown inside the form card after "Create Account".
import Button from "@/components/ui/Button";
import CtaButton from "@/components/ui/CtaButton";
import { SIGNUP_COPY } from "@/data/signup";
import { ROUTES } from "@/lib/routes";

export interface SignupSuccessProps {
  name: string;
}

export default function SignupSuccess({ name }: SignupSuccessProps) {
  const firstName = name.trim().split(/\s+/)[0];
  return (
    <div className="flex w-full flex-col items-start gap-[22px]">
      <span
        aria-hidden="true"
        className="flex size-[48px] items-center justify-center rounded-full border border-solid border-[rgba(178,199,255,0.4)] bg-[rgba(30,91,255,0.2)] shadow-[0px_0px_18.1px_0px_rgba(31,92,255,0.46)]"
      >
        <svg viewBox="0 0 24 24" className="size-[22px]" fill="none">
          <path d="M5 12.5L10 17.5L19 7" stroke="#b3c7ff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <div className="flex flex-col items-start gap-[6px]">
        <h2 tabIndex={-1} id="signup-success-heading" className="font-satoshi text-[26px] font-bold leading-[normal] text-white outline-none sm:text-[30px]">
          {SIGNUP_COPY.successHeading}
        </h2>
        <p className="font-rubik text-[15px] font-normal leading-[1.5] text-[rgba(255,255,255,0.65)]">
          {firstName ? `${firstName}, ` : ""}
          {firstName ? SIGNUP_COPY.successBody.charAt(0).toLowerCase() + SIGNUP_COPY.successBody.slice(1) : SIGNUP_COPY.successBody}
        </p>
      </div>
      <div className="flex w-full flex-col gap-[12px] sm:flex-row">
        <CtaButton href={ROUTES.passes} className="sm:flex-1">
          {SIGNUP_COPY.successPrimary}
        </CtaButton>
        <Button variant="outline" href={ROUTES.home} className="sm:flex-1">
          {SIGNUP_COPY.successSecondary}
        </Button>
      </div>
    </div>
  );
}
