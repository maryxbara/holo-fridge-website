import Image from "next/image";
import IPhone from "./IPhone";
import Reveal from "../Reveal";
import { type Locale } from "@/lib/i18n";
import { homeSystem } from "@/lib/home-system";

/**
 * "One system. Two sides." (19 Dec 2026) — Holo Fridge for you, LEGRAM Coach for your trainer.
 */
export default function TwoSides({ locale }: { locale: Locale }) {
  const c = homeSystem(locale);
  return (
    <section id="two-sides" className="v4 v4-glow relative px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-6xl text-center">
        <Reveal y={14}><p className="v4-kick center">{c.twoK}</p></Reveal>
        <Reveal delay={0.08} y={18}>
          <h2 className="v4-h2 mt-5">{c.twoT1} <span className="v4-grad">{c.twoT2}</span></h2>
        </Reveal>
      </div>
      <Reveal delay={0.14} y={22}>
        <div className="v4-two mx-auto mt-14 max-w-6xl">
          <span className="v4-two-link" aria-hidden />
          <div className="v4-two-side">
            <p className="v4-gc-k"><i />{c.youK}</p>
            <p className="v4-two-name">Holo Fridge</p>
            <p className="v4-lead">{c.youBody}</p>
            <div className="v4-two-phone">
              <span className="v4-two-aura" aria-hidden />
              <IPhone src="/v4/screens/home.webp" alt="Holo Fridge" sizes="230px" />
              <Image className="v4-two-holo" src="/v4/holo-winter.webp" alt="" width={720} height={952} sizes="120px" />
            </div>
          </div>
          <div className="v4-two-side alt">
            <p className="v4-gc-k"><i />{c.trainerK}</p>
            <p className="v4-two-name">LEGRAM Coach</p>
            <p className="v4-lead">{c.trainerBody}</p>
            <div className="v4-two-phone">
              <span className="v4-two-aura" aria-hidden />
              <div className="v4-phone">
                <div className="v4-phone-bz">
                  <div className="v4-phone-scr v4-phone-scr-legram">
                    <Image src="/v4/legram-screen.webp" alt="LEGRAM Coach" fill sizes="230px" className="object-cover object-top" />
                    <span className="v4-phone-isl" aria-hidden />
                    <span className="v4-phone-gl" aria-hidden />
                  </div>
                </div>
              </div>
              <Image className="v4-two-char" src="/v4/legram-char.webp" alt="" width={481} height={520} sizes="130px" />
            </div>
          </div>
        </div>
      </Reveal>
      <Reveal delay={0.2} y={18}>
        <p className="v4-lead mt-10 text-center text-base">
          {c.under}
          <span className="mx-3 opacity-40">·</span>
          {c.codeLine}
          <span className="mx-3 opacity-40">·</span>
          <a href="https://legramcoach.com/?from=holofridge" className="v4-grad font-medium" rel="noopener">{c.forTrainers} → legramcoach.com</a>
        </p>
      </Reveal>
    </section>
  );
}
