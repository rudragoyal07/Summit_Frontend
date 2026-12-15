import styles from "./CitadelIntro.module.css";

function Arm({ far = false }: { far?: boolean }) {
  return (
    <g transform={far ? "translate(122 185)" : "translate(71 198)"}>
      <g transform={far ? "rotate(-56)" : "rotate(14)"}>
        <g transform="scale(.52) translate(-351 -433)" clipPath="url(#intro-arm)">
          <image href="/images/home/traveler-gate.webp" width="1536" height="1024" />
        </g>
      </g>
    </g>
  );
}

function Leg({ far = false }: { far?: boolean }) {
  return (
    <g transform={far ? "translate(158 332)" : "translate(204 332)"} className={far ? styles.far : undefined}>
      <g transform={far ? "rotate(46)" : "rotate(-26)"}>
        <path d="M-41 0 H39 L26 173 Q20 197 0 196 Q-27 196 -27 171Z" fill="#191930" stroke="#3a3552" strokeWidth="3" />
        <path d="M-40 25 L-27 165" stroke="#d29c71" strokeWidth="3" />
        <g transform="translate(0 173)">
          <g transform={far ? "rotate(-59)" : "rotate(-28)"}>
            <path d="M-27 0 Q-24 -22 0 -22 Q24 -20 26 1 L31 45 L15 154 H-17Z" fill="#27243c" />
            <path d="M-26 38 L33 36 Q35 57 18 128 L20 168 L-19 170Z" fill="#19172a" stroke="#44374b" strokeWidth="3" />
            <path d="M-27 36 L33 34 L32 51 L-26 55Z M-21 131 L21 128 L21 142 L-20 147Z" fill="#47344a" stroke="#be9171" strokeWidth="2" />
            <path d="M-18 149 Q-30 173 -69 179 Q-83 183 -77 197 L-27 198 L-13 193 L-11 200 H19 L19 152Z" fill="#171526" stroke="#30283c" strokeWidth="3" />
            <path d="M-27 35 L-19 147 Q-27 170 -67 180 L-76 186 M-76 194 H-33 L-14 189 H18" fill="none" stroke="#ffc985" strokeWidth="3" opacity=".82" />
          </g>
        </g>
      </g>
    </g>
  );
}

export default function TrackingRunner() {
  return (
    <svg className={styles.runner} viewBox="-105 -20 760 610" focusable="false">
      <defs>
        {/* Follow the painted sleeve from the cuff up to the shoulder seam. */}
        <clipPath id="intro-arm">
          <path d="M0 335 H214 L242 482 L282 501 L297 455 Q313 434 318 413 Q363 389 404 402 L376 496 L403 556 L384 645 H0Z" />
        </clipPath>
        <clipPath id="intro-cape">
          <path d="M27 133 H134 L137 204 C129 183 90 189 70 202 Q42 209 39 223 H26Z" />
        </clipPath>
      </defs>
      <g className={styles.far}><Arm far /></g>
      <Leg far />
      <Leg />
      <image href="/images/home/traveler-run.webp" width="620" height="466" />
      <Arm />
      <image href="/images/home/traveler-run.webp" width="620" height="466" clipPath="url(#intro-cape)" />
    </svg>
  );
}
