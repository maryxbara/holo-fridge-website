import Reveal from "../Reveal";
import StoreLink from "../StoreLink";
import { APP_STORE_URL } from "@/lib/site";
import { type Locale } from "@/lib/i18n";
import { homeV4 } from "@/lib/home-v4";
import { homeSystem } from "@/lib/home-system";

/** Monthly plans, one price everywhere. Every plan button opens the store. */
export default function PlansV4({ locale }: { locale: Locale }) {
  const c = homeV4(locale);
  const s = homeSystem(locale);
  const plans = [
    { name: c.freeName, price: c.p0, month: false, items: c.freeB, cta: c.ctaFree, best: false },
    { name: "Standard", price: c.p1, month: true, items: c.stdB, cta: c.ctaStd, best: false },
    { name: "Premium", price: c.p2, month: true, items: c.premB, cta: c.ctaPrem, best: true },
  ];
  return (
    <section id="plans" className="v4 relative px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-6xl text-center">
        <Reveal y={14}><p className="v4-kick center">{c.plansK}</p></Reveal>
        <Reveal delay={0.08} y={18}>
          <h2 className="v4-h2 mt-5">{c.plansT1} <span className="v4-grad">{c.plansT2}</span></h2>
        </Reveal>
        <Reveal delay={0.14} y={18}><p className="v4-lead mt-4">{c.plansLead}</p></Reveal>
      </div>
      <div className="mx-auto mt-16 grid max-w-[1060px] grid-cols-1 gap-5 md:grid-cols-3">
        {plans.map((p, i) => (
          <Reveal key={p.name} delay={0.08 * i} className="h-full">
            <div className={`v4-plan h-full${p.best ? " best" : ""}`}>
              <h3>
                {p.name}
                {p.best ? <span className="v4-tag">{c.best}</span> : null}
              </h3>
              {i === 0 ? <p className="v4-note mt-1.5" style={{ color: "var(--v4-tq)" }}>{s.freeNote}</p> : null}
              <div className="pr">
                {p.price}
                {p.month ? <small> {c.perMonth}</small> : null}
              </div>
              <ul>
                {p.items.map((it) => <li key={it}>{it}</li>)}
              </ul>
              <StoreLink href={APP_STORE_URL} store="app_store" className="v4-pbtn">{p.cta}</StoreLink>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
