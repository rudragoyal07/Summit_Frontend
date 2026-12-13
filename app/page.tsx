// Home page: hero, partners, animated numbers, competitions, speakers, locked workshops, flagship experiences, entertainment nights, testimonials & FAQs.
import PageShell from "@/components/layout/PageShell";
import Hero from "@/components/home/Hero";
import SponsorStrip from "@/components/home/SponsorStrip";
import SummitScaleBento from "@/components/home/SummitScaleBento";
import EventsSection from "@/components/home/EventsSection";
import SpeakersSection from "@/components/home/SpeakersSection";
import WorkshopsSection from "@/components/home/WorkshopsSection";
import ExpoNetworkingBand from "@/components/home/ExpoNetworkingBand";
import EntertainmentSection from "@/components/home/EntertainmentSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import FaqSection from "@/components/home/FaqSection";

export default function HomePage() {
  return (
    <PageShell sparklesPage="home">
      <Hero />
      <SponsorStrip />
      <SummitScaleBento />
      <EventsSection />
      <SpeakersSection />
      <WorkshopsSection />
      <ExpoNetworkingBand />
      <EntertainmentSection />
      <TestimonialsSection />
      <FaqSection />
    </PageShell>
  );
}
