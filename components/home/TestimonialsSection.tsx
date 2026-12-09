// Home "Testimonials" (Figma 410:2336): masonry of quote cards — 3 columns on desktop, 2 on tablet/small laptop, 1 on mobile.
import TestimonialCard from "@/components/home/TestimonialCard";
import { cn } from "@/lib/cn";
import { testimonialColumns, type Testimonial } from "@/data/testimonials";

/** Figma cards in reading order (row by row across the three columns). */
const readingOrder: Testimonial[] = Array.from(
  { length: Math.max(...testimonialColumns.map((column) => column.length)) },
  (_, row) => testimonialColumns.flatMap((column) => (column[row] ? [column[row]] : [])),
).flat();

/** Figma's three columns as-is; fewer columns deal the reading order round-robin. */
function toColumns(count: number): Testimonial[][] {
  if (count === testimonialColumns.length) return testimonialColumns;
  const columns: Testimonial[][] = Array.from({ length: count }, () => []);
  readingOrder.forEach((item, i) => columns[i % count].push(item));
  return columns;
}

const LAYOUTS = [
  { count: 1, className: "flex md:hidden" },
  { count: 2, className: "hidden md:flex xl:hidden" },
  { count: 3, className: "hidden xl:flex" },
];

export default function TestimonialsSection() {
  return (
    <section id="testimonials" aria-labelledby="testimonials-heading" className="relative w-full min-[1440px]:h-[1105px]">
      <div className="mx-auto w-full max-w-[1440px] px-[20px] pb-[56px] pt-[56px] sm:px-[40px] lg:px-[80px] lg:pb-[120px] lg:pt-[80px] min-[1440px]:pb-0">
        <h2
          id="testimonials-heading"
          className="font-satoshi text-[36px] font-bold leading-[normal] text-white sm:text-[44px] lg:text-[56px]"
        >
          Testimonials
        </h2>
        {LAYOUTS.map(({ count, className }) => (
          <div key={count} className={cn("mt-[32px] items-start gap-[16px] sm:gap-[25px] lg:mt-[44px]", className)}>
            {toColumns(count).map((column, c) => (
              <div key={c} className="flex min-w-0 flex-1 flex-col gap-[16px] sm:gap-[25px] min-[1440px]:w-[410px] min-[1440px]:flex-none">
                {column.map((testimonial, r) => (
                  <TestimonialCard key={testimonial.quote} testimonial={testimonial} delay={count === 1 ? 0 : (c + r) * 0.08} />
                ))}
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
