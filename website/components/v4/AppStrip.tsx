import IPhone from "./IPhone";
import Reveal from "../Reveal";
import { type Locale } from "@/lib/i18n";
import { homeV4 } from "@/lib/home-v4";

const SCREENS = ["dinner", "winter", "fridge", "challenge", "shopping"];

/** "Calm control, screen by screen." — five real app screens in titanium frames. */
export default function AppStrip({ locale }: { locale: Locale }) {
  const c = homeV4(locale);
  return (
    <section id="how-it-works" className="v4 relative px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-6xl text-center">
        <Reveal y={14}><p className="v4-kick center">{c.appKicker}</p></Reveal>
        <Reveal delay={0.08} y={18}>
          <h2 className="v4-h2 mt-5">{c.appT1} <span className="v4-grad">{c.appT2}</span></h2>
        </Reveal>
        <Reveal delay={0.14} y={18}><p className="v4-lead mt-4">{c.appLead}</p></Reveal>
      </div>
      <div className="v4-strip mx-auto mt-16 max-w-[1200px]">
        {SCREENS.map((s, i) => (
          <Reveal key={s} delay={0.06 * i} className="v4-strip-i">
            <IPhone src={`/v4/screens/${s}.webp`} alt={c.shots[i]![0]} sizes="210px" />
            <b>{c.shots[i]![0]}</b>
            <small>{c.shots[i]![1]}</small>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
