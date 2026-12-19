import Image from "next/image";
import Reveal from "../Reveal";
import { type Locale } from "@/lib/i18n";
import { homeSystem } from "@/lib/home-system";

/** "Built into your day." — Holo in the centre, four glass lines around, the figures underneath (option C11, 19 Dec 2026). */
const ICONS: JSX.Element[] = [
  <><rect x="7" y="3" width="10" height="18" rx="2.5" /><path d="M11 18h2" /></>,
  <><circle cx="9" cy="8" r="3" /><circle cx="17" cy="9" r="2.3" /><path d="M3.5 19c.6-3.2 2.8-5 5.5-5s4.9 1.8 5.5 5M14.5 14.6c2.6-.5 5 .9 5.8 4.4" /></>,
  <path d="M12 3.5l2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.8l-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z" />,
  <path d="M4 20h16M7 16v-4M12 16V8M17 16v-6" />,
];

/** "5,000+ recipes" → ["5,000+", "Recipes"]; the third and fourth facts keep their own words. */
function figures(proof: string[]): [string, string][] {
  const cap = (s: string) => s.charAt(0).toLocaleUpperCase() + s.slice(1);
  const split = (s: string, fb: string): [string, string] => {
    const m = s.match(/^([\d\s.,\u00a0\u202f]*\d\+?)\s+(.+)$/);
    return m ? [m[1], cap(m[2])] : [fb, s];
  };
  const sys = proof[4].split(/\s+/).slice(1).join(" ");
  return [split(proof[0], "5,000+"), split(proof[1], "15"), ["3", proof[2]], ["2", proof[3]], ["1", cap(sys || proof[4])]];
}

export default function DayBand({ locale }: { locale: Locale }) {
  const c = homeSystem(locale);
  return (
    <section className="v4 v4-glow relative px-5 py-24 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl text-center">
        <Reveal y={14}><p className="v4-kick center">{c.dayK}</p></Reveal>
        <Reveal delay={0.08} y={18}>
          <h2 className="v4-h2 mt-5">{c.dayT1} <span className="v4-grad">{c.dayT2}</span></h2>
        </Reveal>
      </div>

      <div className="v4-day-stage">
        <span className="v4-day-aura" aria-hidden />
        <span className="v4-day-ring v4-day-r1" aria-hidden />
        <span className="v4-day-ring v4-day-r2" aria-hidden />
        <Reveal delay={0.12} y={18} className="v4-day-holo">
          <Image src="/v4/holo-day.webp" alt="" width={220} height={252} sizes="220px" />
        </Reveal>
        {c.day.map((s, i) => (
          <Reveal key={s} delay={0.2 + i * 0.1} y={18} className={`v4-day-chip v4-day-c${i}`}>
            <span className="v4-day-ic" aria-hidden>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">{ICONS[i]}</svg>
            </span>
            <span>{s}</span>
          </Reveal>
        ))}
      </div>

      <div className="v4-day-figs" role="list">
        {figures(c.proof).map(([n, l], i) => (
          <Reveal key={l} delay={0.1 + i * 0.08} y={14} className="v4-day-fig">
            <p role="listitem"><span className="v4-day-num">{n}</span><span className="v4-day-lab">{l}</span></p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
