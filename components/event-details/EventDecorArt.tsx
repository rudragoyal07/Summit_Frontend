// Decorative kite-in-night-sky artwork (Figma 386:1789) under the right column, with navy edge fades. lg+ only.
import Image from "next/image";

export default function EventDecorArt() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute left-[calc(50%+208px)] top-[778px] z-0 hidden h-[977px] w-[736px] lg:block"
    >
      <div className="absolute inset-0 overflow-hidden">
        <Image
          src="/images/event-details/decor-kite-night-sky.jpg"
          alt=""
          width={736}
          height={1308}
          sizes="736px"
          className="absolute left-0 top-0 h-[133.88%] w-full max-w-none"
        />
      </div>
      {/* Fades into the page bg: bottom, top, left (Figma rectangles 6868/6870/6869) + right (for >1440px viewports) */}
      <div className="absolute left-0 top-[774px] h-[203px] w-full bg-gradient-to-t from-[#000718] to-[rgba(0,7,24,0)]" />
      <div className="absolute left-[12px] top-[-3px] h-[203px] w-[calc(100%-12px)] bg-gradient-to-b from-[#000718] to-[rgba(0,7,24,0)]" />
      <div className="absolute left-0 top-[-3px] h-[976px] w-[213px] bg-gradient-to-r from-[#000718] to-[rgba(0,7,24,0)]" />
      <div className="absolute right-0 top-0 h-full w-[200px] bg-gradient-to-l from-[#000718] to-[rgba(0,7,24,0)]" />
    </div>
  );
}
