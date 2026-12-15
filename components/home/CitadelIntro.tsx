"use client";

import { useEffect, useRef, useState } from "react";
import TrackingRunner from "./TrackingRunner";
import styles from "./CitadelIntro.module.css";

const GATE_LIGHT = "/images/home/gate-light.svg";
const PORTAL = "/images/home/citadel-gate.webp";
const CITY = "/images/home/citadel-side.webp";
const PORTRAIT = "/images/home/traveler-gate.webp";
const RUNNER = "/images/home/traveler-run.webp";
let played = false;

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

    // A refresh starts the film from the skyline, even after browser scroll restoration.
    if (reload || replay.current) {
      if (location.hash) history.replaceState(history.state, "", location.pathname + location.search);
      window.scrollTo({ top: 0, behavior: "instant" });
    }
    let cancelled = false;
    const finish = () => {
      setReady(false);
      setFinished(true);
    };
    const timeout = window.setTimeout(finish, 8500);
    screen.showModal();
    reduced.addEventListener("change", finish);
    window.addEventListener("hashchange", finish);
    const load = (src: string) => {
      const image = new Image();
      image.src = src;
      return image.decode();
    };
    Promise.all([CITY, RUNNER, PORTAL, GATE_LIGHT, PORTRAIT].map(load)).then(() => {
      if (!cancelled) {
        if (reload) window.scrollTo({ top: 0, behavior: "instant" });
        played = true;
        setReady(true);
      }
    }).catch(() => {
      if (!cancelled) finish();
    });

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
          <div className={styles.bridge} style={{ backgroundImage: `url(${CITY})` }} />
          <div className={styles.shade} />
          <div className={styles.beam} />
          <TrackingRunner />
          <div className={styles.theme}>
            <span>Reifying</span> Future Citadels
          </div>
          {/* Both layers share the painting's coordinates and cover crop. */}
          <div
            className={styles.doorway}
            style={{ backgroundImage: `url(${GATE_LIGHT}), url(${PORTAL})` }}
          />
          <div className={styles.closeUp} style={{ backgroundImage: `url(${PORTRAIT})` }} />
          <div className={styles.flash} />
        </div>
      )}
      <button type="button" className={styles.skip} onClick={skip}>
        Skip intro <span aria-hidden="true">&rarr;</span>
      </button>
    </dialog>
  );
}
