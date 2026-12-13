import styles from "./HeroSky.module.css";

export default function HeroTraveler() {
  return (
    <div aria-hidden="true" className={styles.foreground}>
      <div className={styles.ledge} />
      <svg className={styles.traveler} viewBox="0 0 538 850" focusable="false">
        <defs>
          {/* The two motion fields animate the reach, windblown fabric and bent knee around a planted boot. */}
          <filter id="hero-traveler-wind" colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" x="-30" y="-30" width="598" height="910">
            <feFlood floodColor="#808080" result="neutral" />
            <feImage href="/images/home/hero-wind-a.png" x="0" y="0" width="538" height="850" preserveAspectRatio="none" result="fieldA" />
            <feComposite in="fieldA" in2="neutral" operator="over" result="windA" />
            <feImage href="/images/home/hero-wind-b.png" x="0" y="0" width="538" height="850" preserveAspectRatio="none" result="fieldB" />
            <feComposite in="fieldB" in2="neutral" operator="over" result="windB" />
            <feDisplacementMap in="SourceGraphic" in2="windA" xChannelSelector="R" yChannelSelector="G" result="sway">
              <animate attributeName="scale" values="0;54;0;-54;0" dur="3.6s" repeatCount="indefinite" calcMode="spline" keyTimes="0;.25;.5;.75;1" keySplines=".33 .52 .65 1;.35 0 .67 .48;.33 .52 .65 1;.35 0 .67 .48" />
            </feDisplacementMap>
            <feDisplacementMap in="sway" in2="windB" xChannelSelector="R" yChannelSelector="G">
              <animate attributeName="scale" values="54;0;-54;0;54" dur="3.6s" repeatCount="indefinite" calcMode="spline" keyTimes="0;.25;.5;.75;1" keySplines=".35 0 .67 .48;.33 .52 .65 1;.35 0 .67 .48;.33 .52 .65 1" />
            </feDisplacementMap>
          </filter>
        </defs>
        <image className={styles.fabric} href="/images/home/hero-traveler.webp" width="538" height="850" />
      </svg>
    </div>
  );
}
