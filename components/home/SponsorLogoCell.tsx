// One sponsor cell in the home strip: consistent height & subdued art direction.
export interface SponsorLogoCellProps {
  name: string;
  logoSrc?: string;
}

export default function SponsorLogoCell({ name, logoSrc }: SponsorLogoCellProps) {
  return (
    <div className="group flex h-[56px] w-[168px] shrink-0 items-center justify-center border-r border-solid border-white/[0.1] px-4 sm:h-[72px] sm:w-[144px]">
      {logoSrc ? (
        // eslint-disable-next-line @next/next/no-img-element -- logo discovered from public/ at build time
        <img
          src={logoSrc}
          alt={name}
          decoding="async"
          className="max-h-[30px] max-w-[78%] object-contain opacity-80 transition-opacity duration-300 group-hover:opacity-100 sm:max-h-[36px]"
        />
      ) : (
        <p className="whitespace-nowrap font-satoshi text-[15px] font-semibold leading-[normal] text-white/65 transition-colors group-hover:text-white sm:text-[17px]">
          {name}
        </p>
      )}
    </div>
  );
}
