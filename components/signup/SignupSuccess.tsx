// Signup success state: on-brand confirmation showing the delegate's newly issued E-Summit'27 ID, with checkout for a pass chosen before signup.
"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import Button from "@/components/ui/Button";
import CtaButton from "@/components/ui/CtaButton";
import { SIGNUP_COPY } from "@/data/signup";
import { getCheckoutPass, passLoginHref, passPaymentUrl, requireDelegateSession } from "@/lib/checkout";
import { ROUTES } from "@/lib/routes";

export interface SignupSuccessProps {
  name: string;
  esummitId?: string;
  /** Pass picked before signup (`/signup?pass=premium`); the new delegate is already signed in, so checkout continues from here. */
  passId?: string | null;
}

const CONTINUE_GRADIENT =
  "linear-gradient(152.6244608866956deg, rgb(0, 66, 168) 14.222%, rgb(0, 97, 253) 53.384%, rgb(125, 173, 255) 85.774%), linear-gradient(201.83024754536584deg, rgb(0, 7, 255) 2.6253%, rgb(0, 85, 255) 97.395%)";

export default function SignupSuccess({ name, esummitId, passId }: SignupSuccessProps) {
  const router = useRouter();
  const pendingPass = getCheckoutPass(passId);
  const [redirecting, setRedirecting] = useState(false);
  const firstName = name.trim().split(/\s+/)[0];

  const continueToPayment = async () => {
    if (!pendingPass) return;
    setRedirecting(true);
    const session = await requireDelegateSession();
    const paymentUrl = session ? passPaymentUrl(pendingPass, session) : null;
    if (!paymentUrl) {
      setRedirecting(false);
      router.push(passLoginHref(pendingPass.id));
      return;
    }
    window.location.href = paymentUrl;
  };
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
      {esummitId && (
        <div className="w-full rounded-[4px] border border-[#b3c7ff]/30 bg-[#1e74ff]/12 px-4 py-3">
          <p className="font-geist-mono text-[10.5px] uppercase tracking-[0.16em] text-[#b3c7ff]">Your E-Summit&apos;27 ID</p>
          <p className="mt-1 font-geist-mono text-[20px] font-semibold tracking-[0.12em] text-white">{esummitId}</p>
        </div>
      )}
      <div className="flex w-full flex-col gap-[12px] sm:flex-row">
        {pendingPass ? (
          <button
            type="button"
            disabled={redirecting}
            onClick={() => void continueToPayment()}
            style={{ backgroundImage: CONTINUE_GRADIENT }}
            className="inline-flex items-center justify-center whitespace-nowrap rounded-[4px] px-[22px] py-[12px] font-satoshi text-[16px] font-bold leading-[normal] text-white shadow-[0px_0px_18.1px_0px_rgba(31,92,255,0.46)] transition-[filter,box-shadow] duration-200 hover:brightness-110 hover:shadow-[0px_0px_26px_0px_rgba(31,92,255,0.7)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b3c7ff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#000718] disabled:opacity-65 sm:flex-1"
          >
            {redirecting ? "Taking you to payment..." : `Pay for ${pendingPass.name} · ${pendingPass.price}`}
          </button>
        ) : (
          <CtaButton href={ROUTES.passes} className="sm:flex-1">
            {SIGNUP_COPY.successPrimary}
          </CtaButton>
        )}
        <Button variant="outline" href={ROUTES.home} className="sm:flex-1">
          {SIGNUP_COPY.successSecondary}
        </Button>
      </div>
    </div>
  );
}
