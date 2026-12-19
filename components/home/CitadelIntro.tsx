"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./CitadelIntro.module.css";

let played = false;

const INTRO_STARS: readonly { left: string; top: string; size: number; delay: string }[] = [
  { left: "11%", top: "14%", size: 2, delay: "0.2s" },
  { left: "21%", top: "24%", size: 1.5, delay: "0.7s" },
  { left: "31%", top: "11%", size: 2, delay: "0.4s" },
  { left: "42%", top: "19%", size: 1.5, delay: "1.1s" },
  { left: "58%", top: "13%", size: 2, delay: "0.5s" },
  { left: "69%", top: "22%", size: 1.5, delay: "0.9s" },
  { left: "78%", top: "12%", size: 2, delay: "0.3s" },
  { left: "88%", top: "27%", size: 1.5, delay: "0.8s" },
  { left: "16%", top: "41%", size: 1.5, delay: "1.0s" },
  { left: "84%", top: "44%", size: 2, delay: "0.6s" },
];

export default function CitadelIntro() {
  const replay = useRef(false);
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
    if (reduced.matches || (!replay.current && (played || resume))) {
      setFinished(true);
      return;
    }

    if (reload || replay.current) {
      if (location.hash) history.replaceState(history.state, "", location.pathname + location.search);
      window.scrollTo({ top: 0, behavior: "instant" });
    }

    const finish = () => {
      setReady(false);
      setFinished(true);
    };

    const timeout = window.setTimeout(finish, 4600);
    screen.showModal();
    reduced.addEventListener("change", finish);
    window.addEventListener("hashchange", finish);

    const raf = window.requestAnimationFrame(() => {
      if (reload) window.scrollTo({ top: 0, behavior: "instant" });
      played = true;
      setReady(true);
    });

    return () => {
      window.cancelAnimationFrame(raf);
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
    return (
      <button
        type="button"
        data-intro-active={ready || undefined}
        className={styles.replay}
        onClick={() => {
          replay.current = true;
          setReady(false);
          setFinished(false);
        }}
      >
        <span aria-hidden="true">&#9655;</span> Replay intro
      </button>
    );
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
          {/* Celestial obsidian sky & quiet starfield */}
          <div className={styles.sky} />
          <div className={styles.stars}>
            {INTRO_STARS.map((s) => (
              <span
                key={`${s.left}-${s.top}`}
                className={styles.star}
                style={{
                  left: s.left,
                  top: s.top,
                  width: `${s.size}px`,
                  height: `${s.size}px`,
                  animationDelay: s.delay,
                }}
              />
            ))}
          </div>

          {/* Lunar crest behind the monolith peak */}
          <div className={styles.crestGlow} />

          {/* Orbiting horizon rings in perspective */}
          <div className={styles.orbitStage}>
            <div className={`${styles.orbitRing} ${styles.orbitOuter}`}>
              <span className={styles.orbitNode} />
            </div>
            <div className={`${styles.orbitRing} ${styles.orbitInner}`}>
              <span className={`${styles.orbitNode} ${styles.orbitNodeWarm}`} />
            </div>
          </div>

          {/* Vertical ignition light seam & horizon hairline */}
          <div className={styles.axisBeam} />
          <div className={styles.horizonLine} />

          {/* Rising Citadel Monoliths — Left & Right wings part like monumental gates */}
          <div className={styles.citadelViewport}>
            <div className={`${styles.gateHalf} ${styles.gateLeft}`}>
              <div className={`${styles.monolith} ${styles.towerOuterL}`} />
              <div className={`${styles.monolith} ${styles.towerMidL}`} />
              <div className={`${styles.monolith} ${styles.towerInnerL}`} />
              <div className={`${styles.monolith} ${styles.towerCoreL}`} />
            </div>
            <div className={`${styles.gateHalf} ${styles.gateRight}`}>
              <div className={`${styles.monolith} ${styles.towerCoreR}`} />
              <div className={`${styles.monolith} ${styles.towerInnerR}`} />
              <div className={`${styles.monolith} ${styles.towerMidR}`} />
              <div className={`${styles.monolith} ${styles.towerOuterR}`} />
            </div>
          </div>

          {/* Ground reflection mist */}
          <div className={styles.horizonBase} />

          {/* Title lockup */}
          <div className={styles.titleBlock}>
            <span className={styles.eyebrow}>E-SUMMIT&apos;27 · IIT ROORKEE</span>
            <span className={styles.theme}>Reifying Future Citadels</span>
          </div>
        </div>
      )}
      <button type="button" className={styles.skip} onClick={skip}>
        Skip intro <span aria-hidden="true">&rarr;</span>
      </button>
    </dialog>
  );
}
