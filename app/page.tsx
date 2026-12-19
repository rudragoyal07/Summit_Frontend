// Home page: hero, partners, animated numbers, events, speakers, workshops, flagship experiences, entertainment nights, testimonials & FAQs.
import PageShell from "@/components/layout/PageShell";
import scroll from "@/components/ui/ScrollScenes.module.css";
import styles from "@/components/home/Story.module.css";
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
import WhatsAppFloat from "@/components/layout/WhatsAppFloat";

export default function HomePage() {
  return (
    <PageShell sparklesPage="home" footerClassName={scroll.finale}>
      <Hero />
      <div className={`${styles.story} ${scroll.chapters}`}>
        <SponsorStrip />
        <SummitScaleBento />
        <EventsSection />
        <SpeakersSection />
        <WorkshopsSection />
        <ExpoNetworkingBand />
        <div className={styles.concert} aria-hidden="true"><div /></div>
        <EntertainmentSection />
        <TestimonialsSection />
        <FaqSection />
      </div>
      <WhatsAppFloat />
    </PageShell>
  );
}
