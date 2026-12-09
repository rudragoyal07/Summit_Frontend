// Full-bleed night-sky image (Figma 431:2990, 1491×1055 at −25.5/−36) + left-to-right dark Overlay (424:1332).
import Image from "next/image";

export default function SignupBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-clip">
      <div className="absolute -left-[25.5px] -right-[25.5px] -top-[36px] -bottom-[19px]">
        <Image
          src="/images/signup/night-sky-luminous-star.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-[rgba(0,7,24,0.55)] via-[rgba(0,7,24,0.6)] to-[rgba(0,7,24,0.85)] lg:bg-gradient-to-r lg:from-[rgba(0,7,24,0.85)] lg:via-[rgba(0,7,24,0.55)] lg:via-[45%] lg:to-[rgba(0,7,24,0.9)]" />
    </div>
  );
}
