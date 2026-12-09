// Startup Expo page route.
import type { Metadata } from "next";
import PageShell from "@/components/layout/PageShell";
import StartupExpoContent from "@/components/startup-expo/StartupExpoContent";

export const metadata: Metadata = { title: "Startup Expo | E-Summit'27" };

export default function StartupExpoPage() {
  return (
    <PageShell sparklesPage="startup-expo" footerClassName="mt-[64px] min-[1440px]:mt-0 min-[1440px]:pb-[32px]">
      {/* Content starts below the 104px header (Figma y 104); its root height at ≥1440 is Wrapper.y − 104. */}
      <div className="pt-[76px] xl:pt-[104px]">
        <StartupExpoContent />
      </div>
    </PageShell>
  );
}
