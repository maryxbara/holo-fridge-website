type IconName = "drop" | "euro";

type GlassFloatProps = {
  icon: IconName;
  kicker: string;
  title: string;
  sub: string;
  /** Big number instead of a title line. */
  big?: boolean;
  className?: string;
};

const PATHS: Record<IconName, JSX.Element> = {
  drop: <path d="M12 3.5c3 3.6 5.5 6.6 5.5 9.6a5.5 5.5 0 0 1-11 0c0-3 2.5-6 5.5-9.6z" />,
  euro: (
    <>
      <path d="M17 6.5a6.5 6.5 0 1 0 0 11" />
      <path d="M5 10.5h8M5 13.5h8" />
    </>
  ),
};

/** Glassmorphism card that floats over the edge of a phone. Decorative. */
export default function GlassFloat({ icon, kicker, title, sub, big = false, className = "" }: GlassFloatProps) {
  return (
    <div className={`v4-gc ${className}`} aria-hidden>
      <div className="v4-gc-ti">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          {PATHS[icon]}
        </svg>
      </div>
      <div>
        <div className="v4-gc-k"><i />{kicker}</div>
        <div className={big ? "v4-gc-v" : "v4-gc-t"}>{title}</div>
        <div className="v4-gc-s">{sub}</div>
      </div>
    </div>
  );
}
