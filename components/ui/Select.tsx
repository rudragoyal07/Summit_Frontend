// Figma "Form / Select" (424:1324): label + native select styled as the glass field with chevron + error text.
"use client";

import Image from "next/image";
import { useId, type ChangeEvent } from "react";
import { cn } from "@/lib/cn";

export interface SelectOption {
  label: string;
  value: string;
}

export interface SelectProps {
  label: string;
  name: string;
  options: SelectOption[];
  value?: string;
  onChange?: (e: ChangeEvent<HTMLSelectElement>) => void;
  /** Shown as the empty first option (value ""). */
  placeholder?: string;
  error?: string;
  className?: string;
  id?: string;
  required?: boolean;
  disabled?: boolean;
}

export default function Select({
  label,
  name,
  options,
  value,
  onChange,
  placeholder,
  error,
  className,
  id,
  required,
  disabled,
}: SelectProps) {
  const autoId = useId();
  const selectId = id ?? `${name}-${autoId}`;
  const errorId = `${selectId}-error`;
  const isEmpty = value === undefined || value === "";

  return (
    <div className={cn("flex w-full flex-col items-start gap-[8px]", className)}>
      <label htmlFor={selectId} className="font-rubik text-[14px] font-medium leading-[normal] text-[rgba(255,255,255,0.9)]">
        {label}
        {required && <span className="sr-only"> (required)</span>}
      </label>
      <div
        className={cn(
          "relative flex min-h-[48px] w-full items-center overflow-clip rounded-[4px] border border-solid bg-[rgba(255,255,255,0.04)] transition-colors duration-200",
          error
            ? "border-[rgba(255,107,107,0.8)]"
            : "border-[rgba(255,255,255,0.16)] hover:border-[rgba(255,255,255,0.28)] focus-within:border-[rgba(178,199,255,0.7)] focus-within:shadow-[0px_0px_0px_3px_rgba(30,116,255,0.18)]",
          disabled && "opacity-50",
        )}
      >
        <select
          id={selectId}
          name={name}
          value={value ?? ""}
          onChange={onChange}
          required={required}
          disabled={disabled}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className={cn(
            "min-h-[46px] w-full cursor-pointer appearance-none bg-transparent py-[8px] pl-[16px] pr-[44px] font-rubik text-[15px] font-normal leading-[normal] outline-none [color-scheme:dark]",
            isEmpty ? "text-[rgba(255,255,255,0.45)]" : "text-[rgba(255,255,255,0.9)]",
          )}
        >
          {placeholder !== undefined && (
            <option value="" disabled className="bg-[#0b1230] text-[rgba(255,255,255,0.45)]">
              {placeholder}
            </option>
          )}
          {options.map((o) => (
            <option key={o.value} value={o.value} className="bg-[#0b1230] text-white">
              {o.label}
            </option>
          ))}
        </select>
        <Image
          src="/icons/shared/icon-chevron-down.svg"
          alt=""
          width={18}
          height={18}
          className="pointer-events-none absolute right-[16px] top-1/2 size-[18px] -translate-y-1/2"
        />
      </div>
      <p id={errorId} aria-live="polite" className={cn("font-rubik text-[13px] leading-[normal] text-[#ff8a8a]", !error && "sr-only")}>
        {error ?? ""}
      </p>
    </div>
  );
}
