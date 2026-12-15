import motion from "@/components/ui/SceneMotion.module.css";

const LIGHTS = [[200, 154], [383, 154], [508, 136], [607, 117], [267, 169], [259, 297], [301, 336], [430, 270], [233, 377]];

export default function LoginSky() {
  return (
    <svg className={motion.overlay} viewBox="0 0 730 516.53" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <radialGradient id="login-starlight">
          <stop stopColor="#fff6c5" />
          <stop offset=".5" stopColor="#ffc575" stopOpacity=".46" />
          <stop offset="1" stopColor="#ff9864" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle className={motion.glint} cx="367" cy="419" r="155" fill="url(#login-starlight)" style={{ animationDuration: "6s" }} />
      <path className={motion.trace} pathLength="100" d="M478 269 Q393 202 267 169" color="#fff6d6" strokeWidth="1.9" />
      {LIGHTS.map(([x, y], index) => (
        <path
          key={x}
          className={motion.glint}
          style={{ animationDelay: `-${index * 1.4}s` }}
          color="#ffe7a1"
          fill="#fff5cf"
          d={`M${x} ${y - 6}l1 5 5 1-5 1-1 5-1-5-5-1 5-1Z`}
        />
      ))}
    </svg>
  );
}
