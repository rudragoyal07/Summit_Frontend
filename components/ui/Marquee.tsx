// Seamless infinite horizontal auto-scroll. Children are rendered twice; the track slides by exactly one copy.
import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface MarqueeProps {
  /** Items in one copy of the loop. Give items their own right margin/padding for spacing (not a parent gap) so the loop stays seamless. */
  children: ReactNode;
  /** Seconds per full loop. Default 30. */
  speed?: number;
  /** Scroll direction. Default "left". */
  direction?: "left" | "right";
  /** Pause while hovered (and while an item has keyboard focus). Default true. */
  pauseOnHover?: boolean;
  /** Allow hover on the repeated copy when the items contain no focusable controls. */
  allowDuplicateHover?: boolean;
  /** Cross-axis alignment for loop tracks. Use "stretch" for equal-height cards. Default "center". */
  align?: "center" | "stretch";
  className?: string;
}

export default function Marquee({ children, speed = 30, direction = "left", pauseOnHover = true, allowDuplicateHover = false, align = "center", className }: MarqueeProps) {
  const trackAlign = align === "stretch" ? "items-stretch" : "items-center";
  const style = { "--marquee-duration": `${speed}s` } as CSSProperties;
  return (
    <div className={cn("group/marquee relative flex w-full overflow-hidden", className)}>
      <div
        style={style}
        className={cn(
          "flex w-max shrink-0 motion-reduce:animate-none",
          direction === "left" ? "animate-marquee" : "animate-marquee-reverse",
          pauseOnHover && "group-hover/marquee:[animation-play-state:paused] group-focus-within/marquee:[animation-play-state:paused]",
        )}
      >
        <div className={cn("flex shrink-0", trackAlign)}>{children}</div>
        <div className={cn("flex shrink-0", trackAlign)} aria-hidden="true" inert={!allowDuplicateHover}>
          {children}
        </div>
      </div>
    </div>
  );
}
