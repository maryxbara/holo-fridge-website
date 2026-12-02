/**
 * Falling snow, the same feel as the app's winter mode: many small flakes, a
 * few larger ones, slow and uneven. Pure CSS, positions from a seeded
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

export default function Snow({ count = 110 }: { count?: number }) {
  const rnd = seeded(20261201);
  const flakes = Array.from({ length: count }, (_, i) => {
    const r = rnd();
    const size = 2 + r * r * 6;
    return {
      key: i,
      style: {
        left: `${(rnd() * 100).toFixed(2)}%`,
        width: `${size.toFixed(1)}px`,
        height: `${size.toFixed(1)}px`,
        opacity: Number((0.35 + r * 0.6).toFixed(2)),
        animationDuration: `${(11 + rnd() * 16 - r * 4).toFixed(1)}s`,
        animationDelay: `-${(rnd() * 26).toFixed(1)}s`,
        ["--sway" as string]: `${((rnd() - 0.5) * 40).toFixed(0)}px`,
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
