// Sponsors page route.
import type { Metadata } from "next";
import PageShell from "@/components/layout/PageShell";
import SponsorsContent from "@/components/sponsors/SponsorsContent";

export const metadata: Metadata = { title: "Sponsors | E-Summit'27" };

export default function SponsorsPage() {
  return (
    <PageShell sparklesPage="sponsors" footerClassName="mt-[64px] min-[1440px]:mt-0 min-[1440px]:pb-[50px]">
      {/* Content starts below the 104px header (Figma y 104); its root height at ≥1440 is Wrapper.y − 104. */}
      <div className="pt-[76px] xl:pt-[104px]">
        <SponsorsContent />
      </div>
    </PageShell>
  );
}
