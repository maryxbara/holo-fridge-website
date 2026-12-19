import Reveal from "../Reveal";
import { type Locale } from "@/lib/i18n";
import { homeSystem } from "@/lib/home-system";

/** One thin band of facts, nothing else on it (19 Dec 2026). */
export default function ProofLine({ locale }: { locale: Locale }) {
  const c = homeSystem(locale);
  return (
    <section className="v4 v4-proof px-5 sm:px-8" aria-label={c.finT2}>
      <Reveal y={16}>
      <p className="v4-proof-pill">
        {c.proof.map((p, i) => (
          <span key={p}>{i > 0 ? <i aria-hidden>·</i> : null}{p}</span>
        ))}
      </p>
      </Reveal>
    </section>
  );
}
