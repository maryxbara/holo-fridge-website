import IPhone from "./IPhone";
import Reveal from "../Reveal";
import StripMotion from "./StripMotion";
import type { CSSProperties } from "react";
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
      <StripMotion>
        {SCREENS.map((s, i) => {
          const k = i - (SCREENS.length - 1) / 2;
          const style = { "--k": k, "--d": Math.abs(k), "--alt": i % 2 ? 1 : -1 } as CSSProperties;
          return (
            <div key={s} className="v4-strip-i" style={style}>
              <div className="v4-strip-m">
                <IPhone src={`/v4/screens/${s}.webp`} alt={c.shots[i]![0]} sizes="210px" />
              </div>
              <b>{c.shots[i]![0]}</b>
              <small>{c.shots[i]![1]}</small>
            </div>
          );
        })}
      </StripMotion>
    </section>
  );
}
