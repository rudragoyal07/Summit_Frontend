// Event details route (/events/[slug]) supporting all E-Summit'27 competitions with full SEO & JSON-LD.
import type { Metadata } from "next";
import PageShell from "@/components/layout/PageShell";
import EventDetailsContent from "@/components/event-details/EventDetailsContent";
import { EVENTS } from "@/data/events";
import { getEventDetails } from "@/data/eventDetails";

interface EventPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams(): { slug: string }[] {
  return EVENTS.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: EventPageProps): Promise<Metadata> {
  const { slug } = await params;
  const event = getEventDetails(slug);
  const url = `/events/${slug}`;
  return {
    title: event.title,
    description: event.description,
    alternates: { canonical: url },
    openGraph: {
      title: `${event.title} | E-Summit'27 IIT Roorkee`,
      description: event.description,
      url: `https://esummit.in${url}`,
      type: "website",
      images: [
        {
          url: "/images/og-esummit27.jpg",
          width: 1200,
          height: 630,
          alt: `${event.title} at E-Summit'27 IIT Roorkee`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${event.title} | E-Summit'27 IIT Roorkee`,
      description: event.description,
      images: ["/images/og-esummit27.jpg"],
    },
  };
}

export default async function EventPage({ params }: EventPageProps) {
  const { slug } = await params;
  const event = getEventDetails(slug);
  const eventUrl = `https://esummit.in/events/${slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://esummit.in/" },
          { "@type": "ListItem", position: 2, name: "Competitions", item: "https://esummit.in/#events" },
          { "@type": "ListItem", position: 3, name: event.title, item: eventUrl },
        ],
      },
      {
        "@type": "Event",
        name: `${event.title} | E-Summit'27 IIT Roorkee`,
        description: event.description,
        startDate: "2027-01-29T09:00:00+05:30",
        endDate: "2027-01-31T20:00:00+05:30",
        eventAttendanceMode: "https://schema.org/MixedEventAttendanceMode",
        eventStatus: "https://schema.org/EventScheduled",
        url: eventUrl,
        image: ["https://esummit.in/images/og-esummit27.jpg"],
        location: {
          "@type": "Place",
          name: "IIT Roorkee",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Roorkee",
            addressRegion: "Uttarakhand",
            postalCode: "247667",
            addressCountry: "IN",
          },
        },
        organizer: {
          "@type": "Organization",
          name: "E-Cell IIT Roorkee",
          url: "https://esummit.in",
        },
      },
    ],
  };

  return (
    <PageShell withHeaderOffset sparklesPage="event-details">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <EventDetailsContent slug={slug} />
    </PageShell>
  );
}
