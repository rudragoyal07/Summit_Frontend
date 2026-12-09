// Figma "Form / Input" (424:1315): label + glass field + optional right slot (e.g. "Send OTP", eye icon) + error text.
"use client";

import { useId, type ChangeEvent, type HTMLAttributes, type ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface InputProps {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  value?: string;
  onChange?: (e: ChangeEvent<HTMLInputElement>) => void;
  /** Error message; shows a red border + text and sets aria-invalid. */
  error?: string;
  className?: string;
  /** Optional element inside the field on the right (Figma "Action" button / eye icon). */
  rightSlot?: ReactNode;
  /** Optional explicit id (defaults to a generated one). */
  id?: string;
  required?: boolean;
  autoComplete?: string;
  inputMode?: HTMLAttributes<HTMLInputElement>["inputMode"];
  maxLength?: number;
  disabled?: boolean;
}

export default function Input({
  label,
  name,
  type = "text",
  placeholder,
  value,
  onChange,
  error,
  className,
  rightSlot,
  id,
  required,
  autoComplete,
  inputMode,
  maxLength,
  disabled,
}: InputProps) {
  const autoId = useId();
  const inputId = id ?? `${name}-${autoId}`;
  const errorId = `${inputId}-error`;

  return (
    <div className={cn("flex w-full flex-col items-start gap-[8px]", className)}>
      <label htmlFor={inputId} className="font-rubik text-[14px] font-medium leading-[normal] text-[rgba(255,255,255,0.9)]">
        {label}
        {required && <span className="sr-only"> (required)</span>}
      </label>
      <div
        className={cn(
          "flex min-h-[48px] w-full items-center gap-[10px] overflow-clip rounded-[4px] border border-solid bg-[rgba(255,255,255,0.04)] py-[8px] pl-[16px] pr-[8px] transition-colors duration-200",
          error
            ? "border-[rgba(255,107,107,0.8)]"
            : "border-[rgba(255,255,255,0.16)] hover:border-[rgba(255,255,255,0.28)] focus-within:border-[rgba(178,199,255,0.7)] focus-within:shadow-[0px_0px_0px_3px_rgba(30,116,255,0.18)]",
          disabled && "opacity-50",
        )}
      >
        <input
          id={inputId}
          name={name}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          required={required}
          autoComplete={autoComplete}
          inputMode={inputMode}
          maxLength={maxLength}
          disabled={disabled}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className="min-w-px flex-1 bg-transparent font-rubik text-[15px] font-normal leading-[normal] text-[rgba(255,255,255,0.9)] outline-none placeholder:text-[rgba(255,255,255,0.45)] [color-scheme:dark]"
        />
        {rightSlot}
      </div>
      <p id={errorId} aria-live="polite" className={cn("font-rubik text-[13px] leading-[normal] text-[#ff8a8a]", !error && "sr-only")}>
        {error ?? ""}
      </p>
    </div>
  );
}
