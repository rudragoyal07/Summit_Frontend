// Signup step 3 fields (Figma 424:1608): password + confirm (eye toggles) and the Terms checkbox.
"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import Input from "@/components/ui/Input";
import { SIGNUP_COPY, SIGNUP_FIELDS, signupFieldId } from "@/data/signup";
import { cn } from "@/lib/cn";
import { ROUTES } from "@/lib/routes";
import type { SignupStepFieldsProps } from "@/lib/signupValidation";

interface EyeToggleProps {
  visible: boolean;
  onToggle: () => void;
  controls: string;
}

/** Figma "icon/eye" (424:1321) as a show/hide toggle; a slash appears while the password is visible. */
function EyeToggle({ visible, onToggle, controls }: EyeToggleProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={visible ? "Hide password" : "Show password"}
      aria-pressed={visible}
      aria-controls={controls}
      className="relative flex size-[28px] shrink-0 items-center justify-center rounded-[3px] transition-opacity duration-200 hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b3c7ff]"
    >
      <Image src="/icons/shared/icon-eye.svg" alt="" width={20} height={20} className="size-[20px]" />
      {visible && (
        <span aria-hidden="true" className="absolute left-1/2 top-1/2 h-[1.5px] w-[22px] -translate-x-1/2 -translate-y-1/2 -rotate-45 rounded-full bg-[#b3c7ff]" />
      )}
    </button>
  );
}

export default function SignupStepThree({ values, errors, setField }: SignupStepFieldsProps) {
  const f = SIGNUP_FIELDS;
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const termsId = signupFieldId("acceptTerms");
  const termsErrorId = `${termsId}-error`;

  return (
    <div className="flex w-full flex-col items-start gap-[18px]">
      <Input
        id={signupFieldId("password")}
        name="password"
        type={showPassword ? "text" : "password"}
        label={f.password.label}
        placeholder={f.password.placeholder}
        autoComplete="new-password"
        required
        value={values.password}
        onChange={(e) => setField("password", e.target.value)}
        error={errors.password}
        rightSlot={<EyeToggle visible={showPassword} onToggle={() => setShowPassword((v) => !v)} controls={signupFieldId("password")} />}
      />
      <Input
        id={signupFieldId("confirmPassword")}
        name="confirmPassword"
        type={showConfirm ? "text" : "password"}
        label={f.confirmPassword.label}
        placeholder={f.confirmPassword.placeholder}
        autoComplete="new-password"
        required
        value={values.confirmPassword}
        onChange={(e) => setField("confirmPassword", e.target.value)}
        error={errors.confirmPassword}
        rightSlot={<EyeToggle visible={showConfirm} onToggle={() => setShowConfirm((v) => !v)} controls={signupFieldId("confirmPassword")} />}
      />
      <div className="flex flex-col items-start gap-[6px]">
        <div className="flex items-start gap-[10px] sm:items-center">
          <span className="relative flex size-[18px] shrink-0 items-center justify-center">
            <input
              id={termsId}
              name="acceptTerms"
              type="checkbox"
              checked={values.acceptTerms}
              onChange={(e) => setField("acceptTerms", e.target.checked)}
              aria-invalid={errors.acceptTerms ? true : undefined}
              aria-describedby={errors.acceptTerms ? termsErrorId : undefined}
              className="peer absolute inset-0 m-0 size-full cursor-pointer appearance-none rounded-[3px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b3c7ff]"
            />
            {/* Figma checkbox frame 424:1628: 13.5px rounded square, 1.2px #B3C7FF/70 stroke. */}
            <span
              aria-hidden="true"
              className={cn(
                "pointer-events-none flex size-[13.5px] items-center justify-center rounded-[2.25px] border-[1.2px] border-solid transition-colors duration-150",
                values.acceptTerms
                  ? "border-[#1e74ff] bg-[#1e74ff]"
                  : errors.acceptTerms
                    ? "border-[rgba(255,107,107,0.8)]"
                    : "border-[rgba(179,199,255,0.7)] peer-hover:border-[#b3c7ff]",
              )}
            >
              {values.acceptTerms && (
                <svg viewBox="0 0 12 12" className="size-[10px]" fill="none">
                  <path d="M2.5 6.2L4.9 8.5L9.5 3.5" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </span>
          </span>
          <div className="font-rubik text-[14px] leading-normal">
            <label htmlFor={termsId} className="cursor-pointer text-white/70">
              {SIGNUP_COPY.termsLead}
              <span className="sr-only"> {SIGNUP_COPY.termsLink}</span>
            </label>{" "}
            <Link
              href={ROUTES.terms}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-sm font-medium text-[#b3c7ff] underline underline-offset-4 hover:text-white focus-visible:outline-[#b3c7ff]"
            >
              {SIGNUP_COPY.termsLink}
              <span className="sr-only"> (opens in a new tab)</span>
            </Link>
          </div>
        </div>
        <p id={termsErrorId} aria-live="polite" className={cn("font-rubik text-[13px] leading-[normal] text-[#ff8a8a]", !errors.acceptTerms && "sr-only")}>
          {errors.acceptTerms ?? ""}
        </p>
      </div>
    </div>
  );
}
