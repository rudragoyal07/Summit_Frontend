// Page frame: header (absolute), sparkles layer, page content, centred 1344px footer. Only app/**/page.tsx uses it.
import type { ReactNode } from "react";
import BackgroundSparkles from "@/components/layout/BackgroundSparkles";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { cn } from "@/lib/cn";
import type { SparklesPage } from "@/data/sparkles";

export interface PageShellProps {
  children: ReactNode;
  /** Render the footer card. Default true (Signup passes false). */
  showFooter?: boolean;
  /** Render the twinkling sparkles layer. Default true (Signup passes false). */
  showSparkles?: boolean;
  /** Which page's sparkle coordinates to use. Default "home". */
  sparklesPage?: SparklesPage;
  /** Extra classes for the footer wrapper — used for the per-page Figma offsets (e.g. "min-[1440px]:-mt-[72px]"). */
  footerClassName?: string;
}

export default function PageShell({
  children,
  showFooter = true,
  showSparkles = true,
  sparklesPage = "home",
  footerClassName,
}: PageShellProps) {
  return (
    <div className="relative isolate min-h-[100svh] w-full overflow-x-clip bg-[#000718]">
      {showSparkles && <BackgroundSparkles page={sparklesPage} />}
      <Header />
      <main className="relative z-[1] w-full">{children}</main>
      {showFooter && (
        <div className={cn("relative z-10 mx-auto w-full max-w-[1344px] px-[16px] pb-[24px] min-[1440px]:px-0", footerClassName)}>
          <Footer />
        </div>
      )}
    </div>
  );
}
