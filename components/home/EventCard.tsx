// Home event card (Figma "Event / Card"): image header, title, registered count + Register; pointer-driven 3D tilt.
"use client";

import Image from "next/image";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import type { PointerEvent } from "react";
import { useState } from "react";
import Button from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { ROUTES } from "@/lib/routes";
import type { Event } from "@/data/events";

const MAX_TILT = 10;
const SPRING = { stiffness: 220, damping: 20, mass: 0.6 };

export interface EventCardProps {
  event: Event;
}

export default function EventCard({ event }: EventCardProps) {
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(false);

  // Pointer position within the card, -0.5 … 0.5 on each axis.
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [MAX_TILT, -MAX_TILT]), SPRING);
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-MAX_TILT, MAX_TILT]), SPRING);
  const scale = useSpring(1, SPRING);

  const handleMove = (e: PointerEvent<HTMLDivElement>) => {
    if (reduceMotion || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - rect.left) / rect.width - 0.5);
    py.set((e.clientY - rect.top) / rect.height - 0.5);
    if (!active) {
      setActive(true);
      scale.set(1.02);
    }
  };

  const handleLeave = () => {
    px.set(0);
    py.set(0);
    scale.set(1);
    setActive(false);
  };

  return (
    <div className="[perspective:1000px]" onPointerMove={handleMove} onPointerLeave={handleLeave}>
      <motion.article
        style={{ rotateX, rotateY, scale, transformStyle: "preserve-3d" }}
        className={cn(
          "relative flex w-full flex-col overflow-clip rounded-[12px] border border-solid border-[rgba(255,255,255,0.12)] bg-[rgba(255,255,255,0.04)] transition-[box-shadow,border-color] duration-300 will-change-transform",
          active && "border-[rgba(179,199,255,0.28)] shadow-[0px_0px_28px_0px_rgba(31,92,255,0.38)]",
        )}
      >
        <div className="relative h-[230px] w-full shrink-0 overflow-clip">
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{ backgroundImage: "linear-gradient(157.08164399107255deg, rgb(13, 31, 102) 14.286%, rgb(89, 140, 255) 85.714%)" }}
          />
          <Image
            src={event.image}
            alt=""
            width={408}
            height={470}
            sizes="(min-width: 1280px) 410px, (min-width: 640px) 50vw, 100vw"
            className="pointer-events-none absolute left-0 top-[-110px] h-[470px] w-full max-w-none rounded-[8px] object-cover"
          />
        </div>
        <div className="flex w-full flex-col gap-[16px] px-[24px] pb-[24px] pt-[20px]">
          <h3 className="w-full font-satoshi text-[22px] font-medium leading-[normal] text-white">{event.title}</h3>
          <div className="flex w-full items-center justify-between gap-[12px]">
            <div className="flex min-w-0 items-center gap-[10px]">
              <Image src="/images/home/event-registered-avatars.svg" alt="" width={62} height={26} unoptimized className="h-[26px] w-[62px] shrink-0" />
              <p className="whitespace-nowrap font-satoshi text-[14px] font-normal leading-[normal] text-[rgba(178,199,255,0.9)]">
                {event.registered} registered
              </p>
            </div>
            <Button variant="primary" size="sm" href={ROUTES.event(event.slug)}>
              Register
              <span className="sr-only"> for {event.title}</span>
            </Button>
          </div>
        </div>
      </motion.article>
    </div>
  );
}
