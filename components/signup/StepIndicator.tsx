// Signup stepper (Figma "Stepper" 424:1373): "STEP n OF 3", three progress bars and step labels (✓ when done).
import { SIGNUP_STEP_ORDER, SIGNUP_STEPS, SIGNUP_TOTAL_STEPS } from "@/data/signup";
import { cn } from "@/lib/cn";
import type { SignupStep } from "@/lib/signupValidation";

export interface StepIndicatorProps {
  step: SignupStep;
  /** All steps done (success state): every bar/label shows as completed. */
  complete?: boolean;
}

export default function StepIndicator({ step, complete = false }: StepIndicatorProps) {
  return (
    <div className="flex w-full flex-col items-start gap-[10px]">
      <p className="font-geist-mono text-[12px] font-medium leading-[normal] text-[rgba(178,199,255,0.85)]" aria-hidden="true">
        STEP {step} OF {SIGNUP_TOTAL_STEPS}
      </p>
      <ol aria-label={`Step ${step} of ${SIGNUP_TOTAL_STEPS}`} className="flex w-full items-start gap-[8px]">
        {SIGNUP_STEP_ORDER.map((s) => {
          const done = complete || s < step;
          const current = !complete && s === step;
          return (
            <li key={s} aria-current={current ? "step" : undefined} className="flex min-w-px flex-1 flex-col gap-[10px]">
              <span
                aria-hidden="true"
                className={cn(
                  "h-[3px] w-full transition-colors duration-300 motion-reduce:transition-none",
                  done ? "bg-[rgba(178,199,255,0.6)]" : current ? "bg-[#b3c7ff]" : "bg-[rgba(255,255,255,0.15)]",
                )}
              />
              <span
                className={cn(
                  "font-rubik text-[12px] leading-[normal] sm:text-[13px]",
                  done
                    ? "font-normal text-[rgba(255,255,255,0.7)]"
                    : current
                      ? "font-medium text-white"
                      : "font-normal text-[rgba(255,255,255,0.4)]",
                )}
              >
                {done && <span aria-hidden="true">✓ </span>}
                {SIGNUP_STEPS[s].label}
                {done && <span className="sr-only"> (completed)</span>}
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
