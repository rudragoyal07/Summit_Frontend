// Signup step 1 fields (Figma 424:1386): full name, email + "Send OTP", OTP + "Verify", optional referral code.
"use client";

import Input from "@/components/ui/Input";
import { SIGNUP_COPY, SIGNUP_FIELDS, signupFieldId } from "@/data/signup";
import { cn } from "@/lib/cn";
import { digitsOnly, type SignupStepFieldsProps } from "@/lib/signupValidation";

export interface SignupStepOneProps extends SignupStepFieldsProps {
  otpSent: boolean;
  otpCooldown?: number;
  otpVerified: boolean;
  sendingOtp?: boolean;
  verifyingOtp?: boolean;
  otpNotice?: string;
  onSendOtp: () => void;
  onVerifyOtp: () => void;
}

interface FieldActionProps {
  label: string;
  onClick: () => void;
  done?: boolean;
  disabled?: boolean;
  ariaLabel: string;
}

/** Figma "Action" (424:1319): small periwinkle pill inside the input box. */
function FieldAction({ label, onClick, done = false, disabled = false, ariaLabel }: FieldActionProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className={cn(
        "flex shrink-0 items-center overflow-clip whitespace-nowrap rounded-[3px] border border-solid px-[12px] py-[7px] font-rubik text-[13px] font-medium leading-[normal] text-[#b3c7ff] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b3c7ff] disabled:opacity-55",
        done
          ? "border-[rgba(120,220,170,0.45)] bg-[rgba(60,200,140,0.14)] text-[#9ff0c8]"
          : "border-[rgba(178,199,255,0.4)] bg-[rgba(30,91,255,0.2)] hover:border-[rgba(178,199,255,0.6)] hover:bg-[rgba(30,91,255,0.32)]",
      )}
    >
      {done && <span aria-hidden="true">✓ </span>}
      {label}
    </button>
  );
}

export default function SignupStepOne({
  values,
  errors,
  setField,
  otpSent,
  otpCooldown = 0,
  otpVerified,
  sendingOtp = false,
  verifyingOtp = false,
  otpNotice,
  onSendOtp,
  onVerifyOtp,
}: SignupStepOneProps) {
  const f = SIGNUP_FIELDS;
  return (
    <div className="flex w-full flex-col items-start gap-[18px]">
      <Input
        id={signupFieldId("fullName")}
        name="fullName"
        label={f.fullName.label}
        placeholder={f.fullName.placeholder}
        autoComplete="name"
        required
        value={values.fullName}
        onChange={(e) => setField("fullName", e.target.value)}
        error={errors.fullName}
      />
      <Input
        id={signupFieldId("email")}
        name="email"
        type="email"
        label={f.email.label}
        placeholder={f.email.placeholder}
        autoComplete="email"
        inputMode="email"
        required
        value={values.email}
        onChange={(e) => setField("email", e.target.value)}
        error={errors.email}
        rightSlot={
          <FieldAction
            label={
              sendingOtp
                ? "Sending..."
                : otpCooldown > 0
                  ? `Resend (${otpCooldown}s)`
                  : otpSent
                    ? SIGNUP_COPY.resendOtp
                    : SIGNUP_COPY.sendOtp
            }
            ariaLabel={otpSent ? "Resend verification code" : "Send verification code"}
            disabled={sendingOtp || otpCooldown > 0}
            onClick={onSendOtp}
          />
        }
      />
      {otpNotice && !errors.email && (
        <p className="-mt-2.5 font-rubik text-[12.5px] text-[#9ff0c8]">{otpNotice}</p>
      )}
      <Input
        id={signupFieldId("otp")}
        name="otp"
        label={f.otp.label}
        placeholder={f.otp.placeholder}
        autoComplete="one-time-code"
        inputMode="numeric"
        maxLength={6}
        required
        value={values.otp}
        onChange={(e) => setField("otp", digitsOnly(e.target.value, 6))}
        error={errors.otp}
        rightSlot={
          <FieldAction
            label={verifyingOtp ? "Checking..." : otpVerified ? SIGNUP_COPY.verifiedOtp : SIGNUP_COPY.verifyOtp}
            ariaLabel={otpVerified ? "Code verified" : "Verify code"}
            done={otpVerified}
            disabled={verifyingOtp}
            onClick={onVerifyOtp}
          />
        }
      />
      <Input
        id={signupFieldId("referralCode")}
        name="referralCode"
        label={f.referralCode.label}
        placeholder={f.referralCode.placeholder}
        autoComplete="off"
        value={values.referralCode}
        onChange={(e) => setField("referralCode", e.target.value)}
        error={errors.referralCode}
      />
    </div>
  );
}
