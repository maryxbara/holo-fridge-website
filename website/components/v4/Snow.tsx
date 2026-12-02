/**
 * Soft falling snow, the app's winter mode: mostly tiny, faint flakes, a few
 * larger out-of-focus ones drifting slower. Pure CSS, positions from a seeded
 * generator so server and client render the same markup. Hidden for
 * prefers-reduced-motion (see v4.css).
 */
function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export default function Snow({ count = 80 }: { count?: number }) {
  const rnd = seeded(20261201);
  const flakes = Array.from({ length: count }, (_, i) => {
    const r = rnd();
    const near = r > 0.86; // a few close, soft-focus flakes
    const size = near ? 4 + rnd() * 3 : 1.4 + r * r * 2.8;
    return {
      key: i,
      style: {
        left: `${(rnd() * 100).toFixed(2)}%`,
        width: `${size.toFixed(1)}px`,
        height: `${size.toFixed(1)}px`,
        opacity: Number((near ? 0.35 + rnd() * 0.2 : 0.25 + r * 0.5).toFixed(2)),
        animationDuration: `${(near ? 26 + rnd() * 12 : 18 + rnd() * 16).toFixed(1)}s`,
        animationDelay: `-${(rnd() * 36).toFixed(1)}s`,
        ["--sway" as string]: `${((rnd() - 0.5) * 70).toFixed(0)}px`,
        ["--blur" as string]: near ? "1.2px" : "0px",
      } as React.CSSProperties,
    };
  });
  return (
    <div className="v4-snow" aria-hidden>
      {flakes.map((f) => (
        <i key={f.key} style={f.style} />
      ))}
    </div>
  );
}
