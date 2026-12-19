import GlassFloat from "./GlassFloat";
import IPhone from "./IPhone";
import Reveal from "../Reveal";
import { type Locale } from "@/lib/i18n";
import { homeSystem } from "@/lib/home-system";

/** "Point. Holo knows." — photo, barcode, receipt, plate, on the same stage as the hero (19 Dec 2026). */
export default function ScanBand({ locale }: { locale: Locale }) {
  const c = homeSystem(locale);
  return (
    <section id="scan" className="v4 v4-glow v4-glow-l relative px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="relative lg:col-span-6">
          <div className="v4-stage v4-stage-sm">
            <span className="v4-aura" aria-hidden />
            <span className="v4-orbit" aria-hidden />
            <span className="v4-orbit o2" aria-hidden />
            <div className="v4-phone-wrap">
              <IPhone src="/v4/screens/fridge.webp" alt={c.scanCardT} sizes="(max-width: 640px) 52vw, 290px" />
            </div>
            <GlassFloat className="v4-gc-a" icon="drop" kicker={c.scanCardK} title={c.scanCardT} sub={c.scanCardS} />
          </div>
        </div>
        <div className="relative z-10 lg:col-span-6">
          <Reveal y={14}><p className="v4-kick">{c.scanK}</p></Reveal>
          <Reveal delay={0.08} y={18}>
            <h2 className="v4-h2 mt-5">{c.scanT1} <span className="v4-grad">{c.scanT2}</span></h2>
          </Reveal>
          <div className="v4-scan-list mt-9">
            {c.scan.map(([a, b], i) => (
              <Reveal key={a} delay={0.12 + i * 0.06} y={14}>
                <p><span className="v4-scan-dot" aria-hidden /><b>{a}</b> <span>{b}</span></p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
