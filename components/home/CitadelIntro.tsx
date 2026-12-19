"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./CitadelIntro.module.css";

const HERO_ART = "/images/home/hero-citadel-horizon.jpg";
let played = false;

export default function CitadelIntro() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [finished, setFinished] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const screen = dialog.current;
    if (!screen || finished) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const navigation = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
    const reload = navigation?.type === "reload";
    const deepLink = location.hash && location.hash !== "#hero";
    const resume = navigation?.type === "back_forward" || (!reload && (deepLink || window.scrollY > 0));
    if (reduced.matches || played || resume) {
      setFinished(true);
      return;
    }

    if (reload) {
      if (location.hash) history.replaceState(history.state, "", location.pathname + location.search);
      window.scrollTo({ top: 0, behavior: "instant" });
    }

    let cancelled = false;
    const finish = () => {
      setReady(false);
      setFinished(true);
    };

    const timeout = window.setTimeout(finish, 3400);
    screen.showModal();
    reduced.addEventListener("change", finish);
    window.addEventListener("hashchange", finish);

    const img = new Image();
    img.src = HERO_ART;
    const start = () => {
      if (cancelled) return;
      if (reload) window.scrollTo({ top: 0, behavior: "instant" });
      played = true;
      setReady(true);
    };

    if (img.complete) {
      start();
    } else {
      img.decode().then(start).catch(start);
    }

    return () => {
      cancelled = true;
      window.clearTimeout(timeout);
      reduced.removeEventListener("change", finish);
      window.removeEventListener("hashchange", finish);
      screen.close();
    };
  }, [finished]);

  const skip = () => {
    setReady(false);
    setFinished(true);
  };

  if (finished) {
    return null;
  }

  return (
    <dialog
      ref={dialog}
      data-intro-active={ready || undefined}
      className={styles.intro}
      data-lenis-prevent=""
      aria-label="Reifying Future Citadels"
      onCancel={skip}
    >
      {ready && (
        <div
          aria-hidden="true"
          className={styles.film}
          onAnimationEnd={(event) => {
            if (event.target === event.currentTarget) setFinished(true);
          }}
        >
          {/* Real painted citadel match-cut beneath opening cinema letterbox shutters */}
          <div
            className={styles.backdrop}
            style={{ backgroundImage: `url(${HERO_ART})` }}
          />
          <div className={styles.vignette} />

          {/* Matte architectural letterbox shutters parting vertically from center */}
          <div className={styles.shutterTop} />
          <div className={styles.shutterBottom} />

          {/* Crisp filmic title card — pure typography, zero glow */}
          <div className={styles.titleBlock}>
            <span className={styles.eyebrow}>E-Summit&apos;27 · IIT Roorkee</span>
            <span className={styles.theme}>Reifying Future Citadels</span>
          </div>
        </div>
      )}
      <button type="button" className={styles.skip} onClick={skip}>
        Skip <span aria-hidden="true">&rarr;</span>
      </button>
    </dialog>
  );
}
