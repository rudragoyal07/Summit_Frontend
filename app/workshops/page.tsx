// Workshops page route.
import type { Metadata } from "next";
import PageShell from "@/components/layout/PageShell";
import WorkshopsContent from "@/components/workshops/WorkshopsContent";

export const metadata: Metadata = { title: "Workshops | E-Summit'27" };

export default function WorkshopsPage() {
  return (
    <PageShell sparklesPage="workshops" footerClassName="mt-[64px] min-[1440px]:mt-0 min-[1440px]:pb-[54px]">
      {/* Content starts below the 104px header (Figma y 104); its root height at ≥1440 is Wrapper.y − 104. */}
      <div className="pt-[76px] xl:pt-[104px]">
        <WorkshopsContent />
      </div>
    </PageShell>
  );
}
