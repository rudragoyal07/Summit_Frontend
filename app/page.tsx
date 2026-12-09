// Home page: stacks the home sections with the exact Figma overlaps at ≥1440px (y-coordinates from frame 410:2032).
import PageShell from "@/components/layout/PageShell";
import Hero from "@/components/home/Hero";
import SponsorStrip from "@/components/home/SponsorStrip";
import EventsSection from "@/components/home/EventsSection";
import SpeakersSection from "@/components/home/SpeakersSection";
import WorkshopsSection from "@/components/home/WorkshopsSection";
import ECellNetworkSection from "@/components/home/ECellNetworkSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import FaqSection from "@/components/home/FaqSection";

export default function HomePage() {
  return (
    <PageShell sparklesPage="home" footerClassName="mt-[48px] min-[1440px]:-mt-[72px] min-[1440px]:pb-[51px]">
      <Hero />
      {/* y 970 */}
      <div className="relative min-[1440px]:-mt-[35px]">
        <SponsorStrip />
      </div>
      {/* y 1165 */}
      <div className="relative min-[1440px]:-mt-[31px]">
        <EventsSection />
      </div>
      {/* y 2235 */}
      <div className="relative min-[1440px]:mt-[29px]">
        <SpeakersSection />
      </div>
      {/* y 3720 */}
      <div className="relative min-[1440px]:mt-[20px]">
        <WorkshopsSection />
      </div>
      {/* y 4520 */}
      <ECellNetworkSection />
      {/* y 5200 */}
      <TestimonialsSection />
      {/* y 6267 */}
      <div className="relative min-[1440px]:-mt-[38px]">
        <FaqSection />
      </div>
    </PageShell>
  );
}
