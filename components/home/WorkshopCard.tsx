import Image from "next/image";
import { BriefcaseBusiness, ChartNoAxesCombined, Cpu, PenTool } from "lucide-react";
import Button from "@/components/ui/Button";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import type { Workshop } from "@/data/workshops";

const hostIcons = {
  "AI & Tech": Cpu,
  "Fundraising & Finance": ChartNoAxesCombined,
  "Product & Design": PenTool,
  "Strategy & Growth": BriefcaseBusiness,
};

const caption = "font-geist-mono text-[11px] leading-normal text-[#b3c7ff]/80 sm:text-xs";

export default function WorkshopCard({ workshop }: { workshop: Workshop }) {
  const Icon = hostIcons[workshop.track];
  const stats = [
    { label: "Duration", value: workshop.duration },
    { label: "Seats", value: workshop.seatsTotal },
    { label: "Schedule", value: `Day ${workshop.day}` },
  ];

  return (
    <article className="group flex h-full flex-col gap-3 rounded-md border border-white/[.12] bg-[#0a1122] p-3 transition-[border-color,transform] duration-500 hover:border-[#b3c7ff]/50 motion-safe:hover:-translate-y-1.5 sm:p-4 md:flex-row md:gap-4 md:pr-0">
      <div className="relative h-[132px] shrink-0 overflow-hidden rounded bg-gradient-to-br from-[#6b8cff] to-[#142473] sm:h-[200px] md:h-auto md:min-h-[325px] md:w-1/4 xl:min-h-[366px]">
        <Image src={workshop.image} alt="" fill sizes="(min-width: 768px) 330px, 100vw" draggable={false} className="pointer-events-none scale-[1.13] object-cover transition-transform duration-700 motion-safe:group-hover:scale-[1.18]" />
      </div>

      <div className="flex min-w-0 flex-1 flex-col divide-y divide-white/10">
        <div className="flex items-center gap-3 pb-4 sm:gap-4 md:p-5 xl:p-6">
          <div className="grid size-10 shrink-0 place-items-center rounded border border-white/15 bg-white/5 text-[#bfd0ff] sm:size-14">
            <Icon aria-hidden="true" className="size-5 sm:size-6" strokeWidth={1.5} />
          </div>
          <div>
            <p className={caption}>Hosted by {workshop.host}</p>
            <h3 className="mt-1 font-rubik text-xl font-medium leading-tight tracking-[-.02em] text-white sm:text-2xl lg:text-[30px] xl:text-[32px]">
              {workshop.title}
            </h3>
          </div>
        </div>
        <p className="py-4 font-rubik text-sm leading-relaxed text-white/85 md:px-5 lg:text-base xl:px-6">
          {workshop.description}
        </p>
        <dl className="grid grid-cols-3 divide-x divide-white/10">
          {stats.map((stat, index) => (
            <div key={stat.label} className="flex flex-col-reverse items-center justify-center gap-1 whitespace-nowrap py-4">
              <dt className={caption}>{stat.label}</dt>
              <dd className="font-rubik text-xl font-medium leading-tight text-white sm:text-2xl lg:text-[30px]">
                <AnimatedCounter value={stat.value} duration={1.1} delay={index * .1} />
              </dd>
            </div>
          ))}
        </dl>
        <div className="flex flex-1 flex-col justify-between gap-4 pt-4 sm:flex-row sm:items-center md:p-5 xl:px-6">
          <div>
            <p className={caption}>You will learn</p>
            <ul className="mt-2 space-y-1 font-rubik text-sm leading-snug text-white/90 lg:text-[15px]">
              {workshop.takeaways.slice(0, 2).map(item => <li key={item}>{item}</li>)}
            </ul>
          </div>
          <Button href={workshop.registerHref} size="sm" className="h-[42px] sm:w-[104px]">
            Register<span className="sr-only"> for {workshop.title}</span>
          </Button>
        </div>
      </div>
    </article>
  );
}
