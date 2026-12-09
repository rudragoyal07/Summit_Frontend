// One sponsor cell in the home strip (Figma "Sponsor / Logo cell" 318:44): 228×72, right divider, Satoshi Bold 18.
export interface SponsorLogoCellProps {
  name: string;
}

export default function SponsorLogoCell({ name }: SponsorLogoCellProps) {
  return (
    <div className="flex h-[56px] w-[168px] shrink-0 items-center justify-center border-r border-solid border-[rgba(255,255,255,0.1)] sm:h-[72px] sm:w-[228px]">
      <p className="whitespace-nowrap font-satoshi text-[16px] font-bold leading-[normal] text-[rgba(255,255,255,0.7)] sm:text-[18px]">{name}</p>
    </div>
  );
}
