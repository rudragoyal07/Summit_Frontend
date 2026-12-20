// Twinkling, slowly drifting star dots behind page content (Figma "BG sparkles" frames; coordinates in data/sparkles.ts).
import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";
import { SPARKLES, type SparklesPage } from "@/data/sparkles";

export interface BackgroundSparklesProps {
  /** Which page's dot layout to draw. Default "home". */
  page?: SparklesPage;
  className?: string;
}

/** Deterministic pseudo-random in [0,1) so server and client render identically. */
function rand(seed: number): number {
  const x = Math.sin(seed * 12.9898) * 43758.5453;
  return x - Math.floor(x);
}

export default function BackgroundSparkles({ page = "home", className }: BackgroundSparklesProps) {
  const dots = SPARKLES[page];
  // Startup Expo uses a livelier twinkle (opacity + slight scale flicker); other pages keep the gentle one.
  const twinkleCls = page === "startup-expo" ? "md:motion-safe:animate-flicker" : "md:motion-safe:animate-twinkle";
  return (
    <div aria-hidden="true" className={cn("pointer-events-none absolute inset-0 z-0 overflow-hidden", className)}>
      <div className="relative mx-auto h-full w-full max-w-[1440px]">
        {dots.map((d, i) => {
          const floatStyle = {
            left: `${(d.x / 1440) * 100}%`,
            top: `${d.y}px`,
            width: `${d.size}px`,
            height: `${d.size}px`,
            "--float-duration": `${10 + rand(i + 1) * 8}s`,
            animationDelay: `${-rand(i + 7) * 12}s`,
          } as CSSProperties;
          const twinkleStyle = {
            "--twinkle-duration": `${3 + rand(i + 3) * 3}s`,
            animationDelay: `${-rand(i + 11) * 5}s`,
          } as CSSProperties;
          return (
            <span key={`${d.x}-${d.y}-${i}`} style={floatStyle} className={cn("absolute", i % 7 !== 0 && "hidden md:block", d.kind === "dot" ? "md:sparkle-rise" : "md:motion-safe:animate-float")}>
              {d.kind === "dot" ? (
                <span
                  style={twinkleStyle}
                  className={cn("block size-full rounded-full bg-[#d9e6ff] opacity-[0.83] md:shadow-[0px_0px_10px_2px_rgba(153,191,255,0.9)]", twinkleCls)}
                />
              ) : (
                // Star SVG has a built-in glow margin of 63.16% on each side.
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src="/images/shared/sparkle-star.svg"
                  alt=""
                  style={twinkleStyle}
                  className={cn("absolute inset-[-63.16%] block size-[226.32%] max-w-none", twinkleCls)}
                />
              )}
            </span>
          );
        })}
      </div>
    </div>
  );
}
