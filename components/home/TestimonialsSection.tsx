// Home "Testimonials": cleanly aligned equal-height cards on desktop/tablet (no horizontal drift) and readable equal-height marquee on mobile.
import TestimonialCard from "@/components/home/TestimonialCard";
import Marquee from "@/components/ui/Marquee";
import Reveal from "@/components/ui/Reveal";
import SplitText from "@/components/ui/SplitText";
import { testimonialColumns, type Testimonial } from "@/data/testimonials";

/** Cards in reading order across the columns. */
const readingOrder: Testimonial[] = Array.from(
  { length: Math.max(...testimonialColumns.map((column) => column.length)) },
  (_, row) => testimonialColumns.flatMap((column) => (column[row] ? [column[row]] : [])),
).flat();

const PER_ROW = 4;

export default function TestimonialsSection() {
  return (
    <section id="testimonials" aria-labelledby="testimonials-heading" className="relative w-full">
      <div className="mx-auto w-full max-w-[1440px] px-[20px] pb-[56px] pt-[56px] sm:px-[40px] lg:px-[80px] lg:pb-[120px] lg:pt-[80px]">
        <h2
          id="testimonials-heading"
          className="font-satoshi text-[36px] font-bold leading-[normal] text-white sm:text-[44px] lg:text-[56px]"
        >
          <SplitText text="Testimonials" />
        </h2>

        {/* Mobile (< md): full-bleed marquee with comfortable 280px cards and automatic equal-height stretch (no clipping). */}
        <Reveal className="-mx-[20px] mt-[28px] sm:-mx-[40px] md:hidden motion-reduce:hidden" y={18}>
          <Marquee speed={44} pauseOnHover={false} align="stretch">
            {readingOrder.map((testimonial) => (
              <div
                key={testimonial.quote}
                className="flex w-[280px] shrink-0 pr-[14px] sm:w-[316px]"
              >
                <TestimonialCard testimonial={testimonial} compact className="h-full" />
              </div>
            ))}
          </Marquee>
        </Reveal>

        {/* Tablet & Desktop (md+): uniform rows, identical card widths, equal height per row, centred final row. */}
        <div className="mt-[32px] hidden flex-wrap items-stretch justify-center gap-[20px] lg:mt-[44px] xl:gap-[24px] md:flex motion-reduce:flex">
          {readingOrder.map((testimonial, i) => (
            <div
              key={testimonial.quote}
              className="flex md:w-[calc((100%-20px)/2)] lg:w-[calc((100%-40px)/3)] xl:w-[calc((100%-72px)/4)]"
            >
              <TestimonialCard
                testimonial={testimonial}
                delay={(i % PER_ROW) * 0.06 + Math.floor(i / PER_ROW) * 0.08}
                className="h-full"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
