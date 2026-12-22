// Home page: hero, partners, animated numbers, events, speakers, workshops, flagship experiences, entertainment nights, testimonials, travel/calendar & FAQs.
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
import TravelAndCalendarBand from "@/components/home/TravelAndCalendarBand";
import FaqSection from "@/components/home/FaqSection";
import WhatsAppFloat from "@/components/layout/WhatsAppFloat";
import StickyMobileCta from "@/components/layout/StickyMobileCta";
import { faqs } from "@/data/faqs";

const HOME_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://esummit.in/#organization",
      name: "Entrepreneurship Cell, IIT Roorkee",
      alternateName: "E-Cell IIT Roorkee",
      url: "https://esummit.in",
      logo: "https://esummit.in/images/og-esummit27.jpg",
      email: "esummit@iitr.ac.in",
      telephone: "+91-70698-30117",
      sameAs: [
        "https://www.instagram.com/ecelliitr/",
        "https://www.linkedin.com/company/ecelliitr/",
        "https://www.youtube.com/@ECellIITRoorkee",
        "https://x.com/ecell_iitr",
      ],
    },
    {
      "@type": "Event",
      "@id": "https://esummit.in/#event",
      name: "E-Summit'27 IIT Roorkee: Reifying Future Citadels",
      description:
        "North India's flagship entrepreneurship summit by E-Cell IIT Roorkee featuring speaker keynotes, ₹15L+ competitions, hands-on workshops, Startup Expo, Internship Fair, and Networking Lounge.",
      startDate: "2027-01-29T09:00:00+05:30",
      endDate: "2027-01-31T22:00:00+05:30",
      eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
      eventStatus: "https://schema.org/EventScheduled",
      image: ["https://esummit.in/images/og-esummit27.jpg"],
      url: "https://esummit.in",
      location: {
        "@type": "Place",
        name: "Indian Institute of Technology (IIT) Roorkee",
        address: {
          "@type": "PostalAddress",
          streetAddress: "IIT Roorkee Campus",
          addressLocality: "Roorkee",
          addressRegion: "Uttarakhand",
          postalCode: "247667",
          addressCountry: "IN",
        },
      },
      organizer: { "@id": "https://esummit.in/#organization" },
      offers: [
        {
          "@type": "Offer",
          name: "Standard Student Pass",
          price: "1799",
          priceCurrency: "INR",
          availability: "https://schema.org/InStock",
          url: "https://esummit.in/passes",
        },
        {
          "@type": "Offer",
          name: "Premium Student Pass",
          price: "2999",
          priceCurrency: "INR",
          availability: "https://schema.org/InStock",
          url: "https://esummit.in/passes",
        },
        {
          "@type": "Offer",
          name: "Professional Pass",
          price: "3999",
          priceCurrency: "INR",
          availability: "https://schema.org/InStock",
          url: "https://esummit.in/passes",
        },
        {
          "@type": "Offer",
          name: "Startup Expo Exhibitor Pass",
          price: "19999",
          priceCurrency: "INR",
          availability: "https://schema.org/InStock",
          url: "https://esummit.in/passes",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": "https://esummit.in/#faq",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: f.answer,
        },
      })),
    },
  ],
};

export default function HomePage() {
  return (
    <PageShell sparklesPage="home" footerClassName={scroll.finale}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(HOME_JSON_LD) }}
      />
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
        <TravelAndCalendarBand />
        <FaqSection />
      </div>
      {/* Pin both actions to the viewport until the end of main, clear of the footer. */}
      <div className="pointer-events-none sticky bottom-0 z-40 -mt-16 flex flex-col items-end gap-3 md:pb-6">
        <WhatsAppFloat />
        <StickyMobileCta />
      </div>
    </PageShell>
  );
}
