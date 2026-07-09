// Fixed positions/timings (not Math.random()) so the animation never
// visibly "jumps" if this component re-renders.
const ORBS = [
  { color: "blue", size: 260, top: "8%", left: "10%", duration: 18, delay: 0 },
  { color: "red", size: 220, top: "60%", left: "78%", duration: 22, delay: 2 },
  { color: "blue", size: 180, top: "75%", left: "15%", duration: 16, delay: 4 },
  { color: "red", size: 300, top: "12%", left: "68%", duration: 24, delay: 1 },
  { color: "blue", size: 140, top: "42%", left: "45%", duration: 20, delay: 3 },
];

const GLYPHS = [
  { char: "X", color: "blue", top: "12%", left: "18%", size: 90, duration: 26, delay: 0 },
  { char: "O", color: "red", top: "70%", left: "8%", size: 70, duration: 30, delay: 3 },
  { char: "O", color: "red", top: "18%", left: "82%", size: 60, duration: 22, delay: 1 },
  { char: "X", color: "blue", top: "55%", left: "88%", size: 100, duration: 28, delay: 5 },
  { char: "X", color: "blue", top: "85%", left: "58%", size: 80, duration: 24, delay: 2 },
  { char: "O", color: "red", top: "35%", left: "4%", size: 55, duration: 20, delay: 4 },
];

export default function Background({ intense = false }) {
  return (
    <div className={`background-fx ${intense ? "intense" : ""}`} aria-hidden="true">
      <div className="grid-floor" />

      {ORBS.map((orb, i) => (
        <div
          key={`orb-${i}`}
          className={`bg-orb ${orb.color}`}
          style={{
            width: orb.size,
            height: orb.size,
            top: orb.top,
            left: orb.left,
            animationDuration: `${orb.duration}s`,
            animationDelay: `${orb.delay}s`,
          }}
        />
      ))}

      {GLYPHS.map((g, i) => (
        <span
          key={`glyph-${i}`}
          className={`bg-glyph ${g.color}`}
          style={{
            top: g.top,
            left: g.left,
            fontSize: g.size,
            animationDuration: `${g.duration}s`,
            animationDelay: `${g.delay}s`,
          }}
        >
          {g.char}
        </span>
      ))}
    </div>
  );
}