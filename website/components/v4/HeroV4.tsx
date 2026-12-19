import Image from "next/image";
import FilmButton from "./FilmButton";
import GlassFloat from "./GlassFloat";
import IPhone from "./IPhone";
import StorePills from "./StorePills";
import { type Locale } from "@/lib/i18n";
import { homeV4 } from "@/lib/home-v4";

/** Winter 2026 hero: copy on the left, Holo in a scarf + titanium phone + two glass cards on the right. */
export default function HeroV4({ locale }: { locale: Locale }) {
  const c = homeV4(locale);
  return (
    <section id="top" className="v4 v4-hero relative w-full pb-20 pt-32 sm:pt-40 lg:pb-28 lg:pt-44">
      <div className="relative mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-6">
        <div className="relative z-10 lg:col-span-6">
          <p className="v4-kick hero-in">{c.kicker}</p>
          <h1 className="v4-h1 hero-in mt-7" style={{ animationDelay: "80ms" }}>
            {c.h1a}
            <br />
            <span className="v4-grad">{c.h1b}</span>
          </h1>
          <p className="v4-calm hero-in mt-7 max-w-[540px]" style={{ animationDelay: "130ms" }}>
            {c.calm}
          </p>
          <p className="v4-lead hero-in mt-5 max-w-[540px] sm:text-[19px]" style={{ animationDelay: "180ms" }}>
            {c.also} {c.sub}
          </p>
          <div className="hero-in mt-10" style={{ animationDelay: "240ms" }}>
            <StorePills locale={locale} />
          </div>
          <div className="hero-in mt-8" style={{ animationDelay: "320ms" }}>
            <FilmButton label={c.film} sub={c.filmSub} closeLabel={c.close} />
          </div>
          <p className="v4-note hero-in mt-8" style={{ animationDelay: "380ms" }}>
            {c.noteFree} · <b>Standard {c.p1}</b> · <b>Premium {c.p2}</b> {c.noteMonth}
          </p>
          <p className="v4-note hero-in mt-2" style={{ animationDelay: "420ms" }}>
            <a href={`/${locale}#two-sides`} style={{ color: "inherit", textDecoration: "none", borderBottom: "1px solid var(--v4-tq)" }}>{c.noteCoach}</a>
          </p>
        </div>

        <div className="relative lg:col-span-6">
          <div className="v4-stage">
            <span className="v4-aura" aria-hidden />
            <span className="v4-orbit" aria-hidden />
            <span className="v4-orbit o2" aria-hidden />
            <div className="v4-phone-wrap">
              <IPhone src="/v4/screens/home.webp" alt={c.phoneAlt} priority sizes="(max-width: 640px) 52vw, 310px" />
            </div>
            <Image className="v4-holo" src="/v4/holo-winter.webp" alt="" width={720} height={952} priority sizes="(max-width: 640px) 40vw, 260px" />
            <GlassFloat className="v4-gc-a" icon="drop" kicker={c.c1k} title={c.c1t} sub={c.c1s} />
            <GlassFloat className="v4-gc-b" icon="euro" kicker={c.c2k} title={c.c2v} sub={c.c2s} big />
          </div>
        </div>
      </div>
    </section>
  );
}
