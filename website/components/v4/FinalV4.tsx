import Reveal from "../Reveal";
import StorePills from "./StorePills";
import { type Locale } from "@/lib/i18n";
import { homeV4 } from "@/lib/home-v4";

export default function FinalV4({ locale }: { locale: Locale }) {
  const c = homeV4(locale);
  return (
    <section id="download" className="v4 relative px-5 py-28 text-center sm:px-8 sm:py-36">
      <Reveal y={18}>
        <h2 className="v4-h2">{c.finT1} <span className="v4-grad">{c.finT2}</span></h2>
      </Reveal>
      <Reveal delay={0.08} y={18}><p className="v4-lead mt-4">{c.finLead}</p></Reveal>
      <Reveal delay={0.16} className="mt-10 flex justify-center">
        <StorePills locale={locale} className="justify-center" />
      </Reveal>
    </section>
  );
}
