// Sponsor logo with name fallback: renders the fallback until the logo file loads; a missing file keeps the fallback.
"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";

export interface SponsorLogoProps {
  src?: string;
  alt: string;
  fallback: ReactNode;
  className?: string;
}

export default function SponsorLogo({ src, alt, fallback, className }: SponsorLogoProps) {
  const ref = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const img = ref.current;
    setLoaded(Boolean(img?.complete && img.naturalWidth > 0));
  }, [src]);

  if (!src) return <>{fallback}</>;
  return (
    <>
      {!loaded && fallback}
      {/* eslint-disable-next-line @next/next/no-img-element -- optional local file; must fail silently when absent */}
      <img
        ref={ref}
        src={src}
        alt={alt}
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(false)}
        className={className}
        style={loaded ? undefined : { display: "none" }}
      />
    </>
  );
}
