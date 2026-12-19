import Image from "next/image";
import Reveal from "../Reveal";
import { type Locale } from "@/lib/i18n";
import { homeSystem } from "@/lib/home-system";

/** "Everything, in one place." — the six parts of the system on a lux panel, Holo at its edge (19 Dec 2026). */
const ICONS: JSX.Element[] = [
  <><rect x="6" y="3" width="12" height="18" rx="3" /><path d="M6 10h12M9 6v2M9 13v3" /></>,
  <path d="M5 11h14a7 7 0 0 1-14 0zM9 7c0-1 1-1.5 1-2.5M13 7c0-1 1-1.5 1-2.5" />,
  <><rect x="4" y="5" width="16" height="15" rx="3" /><path d="M4 10h16M9 3v4M15 3v4" /></>,
  <path d="M5 8h14l-1.5 11h-11zM9 8a3 3 0 0 1 6 0" />,
  <path d="M3 9l9-4 9 4-9 4zM7 11v4c3 2 7 2 10 0v-4" />,
  <path d="M5 6h14v9H10l-4 4v-4H5z" />,
];

export default function SystemPillars({ locale }: { locale: Locale }) {
  const c = homeSystem(locale);
  return (
    <section id="system" className="v4 v4-glow relative px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-6xl text-center">
        <Reveal y={14}><p className="v4-kick center">{c.pilK}</p></Reveal>
        <Reveal delay={0.08} y={18}>
          <h2 className="v4-h2 mt-5">{c.pilT1} <span className="v4-grad">{c.pilT2}</span></h2>
        </Reveal>
        <Reveal delay={0.14} y={18}><p className="v4-lead mt-4">{c.pilLead}</p></Reveal>
      </div>
      <Reveal delay={0.18} y={22} className="mx-auto mt-14 max-w-6xl">
        <div className="v4-adv v4-sys-panel">
          <span className="v4-sys-orbit" aria-hidden />
          <div className="relative grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {c.pillars.map(([name, line], i) => (
              <Reveal key={name} delay={0.08 + i * 0.07} y={22} className="h-full">
              <div className="v4-glass-tile h-full">
                <div className="v4-gc-ti" aria-hidden>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">{ICONS[i]}</svg>
                </div>
                <p className="v4-tile-n">0{i + 1}</p>
                <p className="mt-4 text-[22px] font-semibold tracking-tight">{name}</p>
                <p className="v4-lead mt-1.5 !text-base">{line}</p>
              </div>
              </Reveal>
            ))}
          </div>
          <Image className="v4-adv-holo v4-sys-holo" src="/v4/holo-winter.webp" alt="" width={720} height={952} sizes="150px" />
        </div>
      </Reveal>
    </section>
  );
}
