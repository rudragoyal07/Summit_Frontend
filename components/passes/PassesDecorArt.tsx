// Figma 386:1771 / 386:1772: the two cloud-swirl artworks flanking the hero (right one mirrored), clipped to the viewport width.
import Image from "next/image";
import motion from "@/components/ui/SceneMotion.module.css";

export default function PassesDecorArt() {
  return (
    // Starts at Figma y = −224, i.e. 328px above the content root (which begins at y = 104).
    <div aria-hidden="true" className={`${motion.cloudFrame} pointer-events-none absolute inset-x-0 top-[-328px] hidden h-[936px] overflow-hidden md:block`}>
      <div className="relative mx-auto h-full w-full max-w-[1440px]">
        <Image
          src="/images/passes/decor-cloud-swirl.webp"
          alt=""
          width={526}
          height={936}
          className={`${motion.swirl} absolute left-[-300px] top-[120px] h-auto w-[380px] lg:left-[-245px] lg:top-[60px] lg:w-[460px] min-[1440px]:left-[-195px] min-[1440px]:top-0 min-[1440px]:h-[936px] min-[1440px]:w-[526px]`}
        />
        <Image
          src="/images/passes/decor-cloud-swirl.webp"
          alt=""
          width={526}
          height={936}
          className={`${motion.swirl} absolute right-[-312px] top-[120px] h-auto w-[380px] -scale-x-100 lg:right-[-257px] lg:top-[60px] lg:w-[460px] min-[1440px]:right-[-207px] min-[1440px]:top-0 min-[1440px]:h-[936px] min-[1440px]:w-[526px]`}
        />
      </div>
    </div>
  );
}
