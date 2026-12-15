// Event details route (/events/[slug]) supporting all 10 E-Summit'27 competitions.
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
  return {
    title: event.title,
    description: event.description,
  };
}

export default async function EventPage({ params }: EventPageProps) {
  const { slug } = await params;
  return (
    <PageShell withHeaderOffset sparklesPage="event-details">
      <EventDetailsContent slug={slug} />
    </PageShell>
  );
}
