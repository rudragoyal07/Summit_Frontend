// Home "Testimonials" (Figma 410:2336): quote cards in two aligned, centred rows on desktop (4 + 3), 2 per row on tablet, a continuous auto-scrolling carousel on mobile.
import TestimonialCard from "@/components/home/TestimonialCard";
import Marquee from "@/components/ui/Marquee";
import Reveal from "@/components/ui/Reveal";
import SplitText from "@/components/ui/SplitText";
import { testimonialColumns, type Testimonial } from "@/data/testimonials";

/** Figma cards in reading order (row by row across the three Figma columns). */
const readingOrder: Testimonial[] = Array.from(
  { length: Math.max(...testimonialColumns.map((column) => column.length)) },
  (_, row) => testimonialColumns.flatMap((column) => (column[row] ? [column[row]] : [])),
).flat();

/** Cards per desktop row. */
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
        {/* Mobile: full-bleed, never-pausing marquee (~2 cards on screen). Fixed card height keeps every card aligned. */}
        <Reveal className="-mx-[20px] mt-[32px] sm:-mx-[40px] md:hidden motion-reduce:hidden" y={20} blur={false}>
          <Marquee speed={40} pauseOnHover={false}>
            {readingOrder.map((testimonial) => (
              <div key={testimonial.quote} className="flex h-[320px] w-[46vw] min-[390px]:h-[300px] min-[430px]:h-[280px] sm:h-[240px] min-w-[168px] max-w-[260px] shrink-0 pr-[12px]">
                <TestimonialCard testimonial={testimonial} compact className="h-full" />
              </div>
            ))}
          </Marquee>
        </Reveal>
        {/* Flex lines stretch, so every card in a row shares one top, one height and one author baseline; a short last row is centred. */}
        <div className="mt-[32px] hidden flex-wrap justify-center gap-[16px] sm:gap-[25px] md:flex lg:mt-[44px] motion-reduce:flex">
          {readingOrder.map((testimonial, i) => (
            <TestimonialCard
              key={testimonial.quote}
              testimonial={testimonial}
              delay={(i % PER_ROW) * 0.09 + Math.floor(i / PER_ROW) * 0.12}
              className="md:w-[calc((100%-25px)/2)] xl:w-[calc((100%-75px)/4)]"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
