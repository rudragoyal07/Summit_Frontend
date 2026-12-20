import { Check } from "lucide-react";
import type { PreviousWorkshop } from "@/data/previousWorkshops";

const logoSheets = {
  1: { src: "/images/workshops/workshop-logos-1.jpg", height: 663 },
  2: { src: "/images/workshops/workshop-logos-2.jpg", height: 730 },
};

export default function WorkshopCard({ workshop }: { workshop: PreviousWorkshop }) {
  const { logo, host, title, description, takeaways } = workshop;
  const sheet = logoSheets[logo.sheet];

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-lg border border-white/[.12] bg-[#0a1122] transition-[border-color,transform] duration-500 hover:border-[#b3c7ff]/50 motion-safe:hover:-translate-y-1.5 md:flex-row">
      <div
        aria-hidden="true"
        className="pointer-events-none relative grid shrink-0 place-items-center overflow-hidden bg-[#11234b] px-5 py-6 md:w-[34%] md:px-6 lg:px-9"
      >
        <div className="absolute inset-0 bg-[url('/images/home/hero-citadel-horizon.jpg')] bg-cover bg-left-bottom transition-transform duration-700 motion-safe:group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-b from-blue-600/10 via-blue-500/25 to-transparent" />
        <div className={`relative w-full max-w-[200px] overflow-hidden rounded-lg shadow-[0_8px_40px_#0d235d80] md:max-w-[296px] ${logo.fullBleed ? "" : "bg-white p-3"}`}>
          {/* Show only this host's logo within the shared artwork. */}
          <svg
            viewBox={`${logo.x} ${logo.y} 272 132`}
            width={272}
            height={132}
            className="block h-auto w-full overflow-hidden"
          >
            <image href={sheet.src} width={1080} height={sheet.height} />
          </svg>
        </div>
      </div>

      <div className="flex min-w-0 flex-1 flex-col justify-center p-5 sm:p-7 lg:p-9 xl:px-12">
        <p className="font-geist-mono text-xs leading-relaxed text-[#b3c7ff] sm:text-sm">
          Hosted by {host}
        </p>
        <h3 className="mt-2 font-rubik text-2xl font-medium leading-tight tracking-[-.02em] text-white lg:text-[32px]">
          {title}
        </h3>
        <p className="mt-3 max-w-[65ch] font-rubik text-sm leading-relaxed text-white/80 lg:text-base">
          {description}
        </p>
        <div className="mt-5 border-t border-white/10 pt-4 lg:mt-6 lg:pt-5">
          <h4 className="font-geist-mono text-xs font-medium uppercase tracking-[.12em] text-[#b3c7ff]">
            Key takeaways
          </h4>
          <ul className="mt-3 space-y-2 font-rubik text-sm leading-snug text-white/90 lg:text-[15px]">
            {takeaways.map(item => (
              <li key={item} className="flex items-start gap-2.5">
                <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-[#83aeff]" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}
