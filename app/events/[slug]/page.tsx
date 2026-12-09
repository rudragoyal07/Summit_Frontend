// Event details route (/events/[slug]); unknown slugs fall back to the default event content.
import type { Metadata } from "next";
import PageShell from "@/components/layout/PageShell";
import EventDetailsContent from "@/components/event-details/EventDetailsContent";

interface EventPageProps {
  params: Promise<{ slug: string }>;
}

const EVENT_SLUGS = ["startup-pitch-arena", "ideathon", "bid-and-build", "case-study-challenge", "b-plan-competition", "product-teardown"];

export function generateStaticParams(): { slug: string }[] {
  return EVENT_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: EventPageProps): Promise<Metadata> {
  const { slug } = await params;
  const name = slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
  return { title: `${name} | E-Summit'27` };
}

export default async function EventPage({ params }: EventPageProps) {
  const { slug } = await params;
  return (
    <PageShell sparklesPage="event-details" footerClassName="mt-[64px] min-[1440px]:mt-0 min-[1440px]:pb-[47px]">
      {/* Content starts below the 104px header (Figma y 104); root height at ≥1440 = 1885 − 104 = 1781. */}
      <div className="pt-[76px] xl:pt-[104px]">
        <EventDetailsContent slug={slug} />
      </div>
    </PageShell>
  );
}
