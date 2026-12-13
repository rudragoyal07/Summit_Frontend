// Page frame: floating header, background sparkles, optional top offset for subpages, main content, footer.
import type { ReactNode } from "react";
import BackgroundSparkles from "@/components/layout/BackgroundSparkles";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { cn } from "@/lib/cn";
import type { SparklesPage } from "@/data/sparkles";

export interface PageShellProps {
  children: ReactNode;
  showFooter?: boolean;
  showSparkles?: boolean;
  sparklesPage?: SparklesPage;
  footerClassName?: string;
  /** Add top clearance under the fixed floating header (true for non-full-bleed subpages). Default false. */
  withHeaderOffset?: boolean;
}

export default function PageShell({
  children,
  showFooter = true,
  showSparkles = true,
  sparklesPage = "home",
  footerClassName,
  withHeaderOffset = false,
}: PageShellProps) {
  return (
    <div className="relative isolate min-h-[100svh] w-full overflow-x-clip bg-[#000718]">
      {showSparkles && <BackgroundSparkles page={sparklesPage} />}
      <Header />
      <main className={cn("relative z-[1] w-full", withHeaderOffset && "pt-[86px] xl:pt-[96px]")}>{children}</main>
      {showFooter && (
        <div
          className={cn(
            "relative z-10 mx-auto mt-[72px] w-full max-w-[1344px] px-[16px] pb-[36px] min-[1440px]:px-0",
            footerClassName,
          )}
        >
          <Footer />
        </div>
      )}
    </div>
  );
}
