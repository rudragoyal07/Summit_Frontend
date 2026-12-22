import styles from "./CampusScene.module.css";

// The building cutout and path lights share the brochure photo's 800 × 533 frame.
export default function CampusScene() {
  return (
    <div className={styles.scene} aria-hidden="true">
      <div className={styles.moon} />
      <div className={styles.comet} />
      <div className={styles.campus} />
      <svg className={styles.light} viewBox="0 0 800 533" fill="none">
        <defs>
          <radialGradient id="fair-lantern">
            <stop stopColor="#fffce3" />
            <stop offset=".16" stopColor="#ffdd9a" />
            <stop offset=".45" stopColor="#ffb247" stopOpacity=".36" />
            <stop offset="1" stopColor="#ffab4d" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="fair-road" x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="#ffc881" stopOpacity=".54" />
            <stop offset="1" stopColor="#95ccff" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M397 354h20l62 101H322Z" fill="url(#fair-road)" />
        <g stroke="#ffdda8" strokeWidth="1.4">
          <path className={styles.trail} pathLength="100" d="M313 455L399 353" />
          <path className={styles.trail} pathLength="100" d="M493 455L416 353" />
        </g>
        <g fill="url(#fair-lantern)">
          <circle cx="407" cy="341" r="25" className={styles.glow} />
          {[0, 1, 2, 3, 4].map(i => (
            <g key={i} className={styles.glow} style={{ animationDelay: `-${i * 0.64}s` }}>
              <circle cx={391 - i * i * 5} cy={359 + i * i * 5} r={5 + i * 2} />
              <circle cx={424 + i * i * 4.6} cy={359 + i * i * 5} r={5 + i * 2} />
            </g>
          ))}
        </g>
      </svg>
      <div className={styles.mist} />
    </div>
  );
}
