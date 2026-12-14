"use client";

import { animate, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, type CSSProperties } from "react";
import styles from "./AnimatedCounter.module.css";

export interface AnimatedCounterProps {
  value: number | string;
  prefix?: string;
  suffix?: string;
  duration?: number;
  delay?: number;
}

const formatter = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 });

export default function AnimatedCounter({
  value,
  prefix = "",
  suffix = "",
  duration = 1.6,
  delay = 0,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const digits = useRef<HTMLSpanElement>(null);
  const counted = useRef<number | null>(null);
  const inView = useInView(ref, { amount: 0.6 });
  const reduce = useReducedMotion();
  // Keep labels such as "Day 2" and "3 hrs" in place while the digits count up.
  const [, start, number, end] = /^([^0-9]*)([0-9,]+)(.*)$/.exec(String(value)) ?? [];
  const total = Number(number?.replaceAll(",", ""));
  const formatted = formatter.format(total);

  useEffect(() => {
    const node = digits.current;
    if (!inView || !node || reduce || !Number.isFinite(total) || counted.current === total) return;
    counted.current = total;
    node.textContent = "0";
    const counter = animate(0, total, {
      delay,
      duration,
      ease: [0.25, 0.75, 0.2, 1],
      onUpdate: current => { node.textContent = formatter.format(current); },
    });
    return () => {
      counter.stop();
      node.textContent = formatted;
    };
  }, [inView, total, formatted, reduce, duration, delay]);

  if (!Number.isFinite(total)) return <span>{prefix}{value}{suffix}</span>;
  return (
    <span
      ref={ref}
      className={styles.metric}
      data-visible={inView || undefined}
      style={{ "--shine-delay": `${delay + duration * .65}s` } as CSSProperties}
    >
      <span className={styles.size}>{prefix}{start}{formatted}{end}{suffix}</span>
      <span className={styles.face} aria-hidden="true">
        {prefix}{start}<span ref={digits}>{formatted}</span>{end}{suffix}
      </span>
    </span>
  );
}
