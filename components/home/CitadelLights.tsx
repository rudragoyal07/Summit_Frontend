import motion from "@/components/ui/SceneMotion.module.css";

// Window and roof coordinates in the 1376 ? 768 citadel illustration.
const WINDOWS = [
  [162, 366, 9, 26], [183, 366, 7, 28],
  [248, 467, 6, 13], [268, 466, 6, 14], [287, 467, 6, 15], [304, 469, 6, 13],
  [1319, 317, 5, 28], [1335, 313, 7, 29], [1352, 308, 8, 31],
];

const EDGES = [
  "M0 292 L190 416",
  "M173 236 L173 289 M174 310 Q194 314 199 346",
  "M277 400 Q316 411 326 451",
  "M983 517 V485 C983 451 1012 431 1012 481 V503",
  "M1135 487 V395 C1135 298 1198 259 1198 360 V462",
  "M1275 384 Q1292 361 1376 346",
];

export default function CitadelLights() {
  return (
    <svg className={motion.overlay} viewBox="0 0 1376 768" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {WINDOWS.map(([x, y, width, height], index) => (
        <path
          key={x}
          className={motion.windows}
          style={{
            animationDelay: `-${index * 2.7}s`,
            fill: "#ffdc9b",
            filter: "drop-shadow(0 0 5px #ffa04d) drop-shadow(0 0 13px #ffb958)",
          }}
          d={`M${x} ${y + height}v-${height - 4}a${width / 2} 4 0 0 1 ${width} 0v${height - 4}Z`}
        />
      ))}
      <g color="#d0ddff" strokeWidth="1.6">
        {EDGES.map((path, index) => (
          <path
            key={path}
            className={motion.trace}
            style={{ animationDuration: "9s", animationDelay: `-${index * 1.6}s` }}
            d={path}
            pathLength="100"
          />
        ))}
      </g>
    </svg>
  );
}
