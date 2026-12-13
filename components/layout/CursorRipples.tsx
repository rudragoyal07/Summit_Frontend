"use client";

import { useEffect, useRef } from "react";

export default function CursorRipples() {
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = layerRef.current;
    if (!layer) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lastTime = -Infinity;
    let lastX = 0;
    let lastY = 0;

    const ripple = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || reducedMotion.matches) return;

      const pressed = event.type === "pointerdown";
      const { clientX: x, clientY: y, timeStamp: now } = event;
      if (!pressed && (now - lastTime < 60 || Math.hypot(x - lastX, y - lastY) < 8)) return;
      lastTime = now;
      lastX = x;
      lastY = y;

      const ring = document.createElement("span");
      ring.className = "absolute rounded-full border border-cyan-200/75 shadow-[0_0_5px_rgba(125,211,252,0.4),inset_0_0_4px_rgba(125,211,252,0.25)]";
      const diameter = pressed ? 48 : 20;
      ring.style.width = ring.style.height = `${diameter}px`;
      ring.style.left = `${x - diameter / 2}px`;
      ring.style.top = `${y - diameter / 2}px`;
      layer.appendChild(ring);
      const wave = ring.animate(
        [{ transform: "scale(0.2)", opacity: pressed ? 0.9 : 0.55 }, { transform: "scale(1)", opacity: 0 }],
        { duration: pressed ? 620 : 360, easing: "ease-out", fill: "forwards" },
      );
      wave.onfinish = () => ring.remove();
    };

    window.addEventListener("pointermove", ripple, { passive: true, capture: true });
    window.addEventListener("pointerdown", ripple, { passive: true, capture: true });
    return () => {
      window.removeEventListener("pointermove", ripple, true);
      window.removeEventListener("pointerdown", ripple, true);
      layer.replaceChildren();
    };
  }, []);

  return <div ref={layerRef} aria-hidden="true" className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden motion-reduce:hidden" />;
}
