// One countdown tile (Figma "Countdown / Unit"): glass card, Ciguatera digits with glow, Rubik label.
export interface CountdownUnitProps {
  value: string;
  label: string;
}

export default function CountdownUnit({ value, label }: CountdownUnitProps) {
  return (
    <div className="flex w-[104px] shrink-0 flex-col items-center justify-center gap-[4px] rounded-[12px] border border-solid border-[rgba(255,255,255,0.16)] bg-[rgba(255,255,255,0.12)] pb-[12px] pt-[14px] backdrop-blur-[8px] max-sm:w-[96px]">
      <span className="font-ciguatera text-[44px] leading-[50px] tabular-nums text-white [text-shadow:0px_0px_18px_rgba(140,178,255,0.6)] max-sm:text-[38px] max-sm:leading-[44px]">
        {value}
      </span>
      <span className="font-rubik text-[12px] font-medium leading-[14px] tracking-[2.16px] text-[#bfd4ff]">{label}</span>
    </div>
  );
}
