// Workshops page body (between header and footer): hero heading + interactive workshop grid (Figma 385:367).
import WorkshopGrid from "@/components/workshops/WorkshopGrid";
import WorkshopsHero from "@/components/workshops/WorkshopsHero";

export default function WorkshopsContent() {
  return (
    // Root starts at Figma y=104; at ≥1440 the default state is exactly 1911px tall (footer Wrapper at y=2015).
    // min-h (not h) so "Load more" can grow the page without overlapping the footer.
    <section
      aria-labelledby="workshops-title"
      className="relative mx-auto w-full max-w-[1440px] px-[20px] pt-[40px] sm:px-[32px] lg:px-[48px] lg:pt-[72px] min-[1440px]:min-h-[1911px] min-[1440px]:px-[80px] min-[1440px]:pb-[50px]"
    >
      <WorkshopsHero />
      <WorkshopGrid />
    </section>
  );
}
