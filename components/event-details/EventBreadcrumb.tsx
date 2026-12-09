// Breadcrumb trail above the event (Figma 383:376): Home / Events / <event title>.
import Link from "next/link";
import { ROUTES } from "@/lib/routes";

interface EventBreadcrumbProps {
  title: string;
}

const linkCls =
  "rounded-[2px] font-satoshi font-normal text-[rgba(255,255,255,0.55)] transition-colors duration-200 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b3c7ff]";

function Separator() {
  return (
    <li aria-hidden="true" className="font-rubik font-normal text-[rgba(255,255,255,0.3)]">
      /
    </li>
  );
}

export default function EventBreadcrumb({ title }: EventBreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-[10px] text-[14px] leading-[normal]">
        <li>
          <Link href={ROUTES.home} className={linkCls}>
            Home
          </Link>
        </li>
        <Separator />
        <li>
          <Link href={ROUTES.events} className={linkCls}>
            Events
          </Link>
        </li>
        <Separator />
        <li aria-current="page" className="font-satoshi font-medium text-white">
          {title}
        </li>
      </ol>
    </nav>
  );
}
