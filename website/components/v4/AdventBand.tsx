import Image from "next/image";
import AdventDoors from "./AdventDoors";
import Reveal from "../Reveal";
import { type Locale } from "@/lib/i18n";
import { homeV4 } from "@/lib/home-v4";

export default function AdventBand({ locale }: { locale: Locale }) {
  const c = homeV4(locale);
  return (
    <section id="advent" className="v4 relative px-5 pb-24 sm:px-8 sm:pb-32">
      <Reveal className="mx-auto max-w-6xl">
        <div className="v4-adv flex flex-col gap-10 lg:flex-row lg:items-center lg:gap-16">
          <div className="flex-1">
            <p className="v4-kick">{c.advK}</p>
            <h2 className="mt-4 text-[34px] font-semibold leading-[1.05] tracking-[-0.03em] sm:text-[46px]">
              {c.advT1}
              <br />
              <span className="v4-grad">{c.advT2}</span>
            </h2>
            <p className="v4-lead mt-4 max-w-[440px] !text-base">{c.advBody}</p>
          </div>
          <div className="lg:mr-[130px]">
            <AdventDoors />
          </div>
          <Image className="v4-adv-holo" src="/v4/holo-winter.webp" alt="" width={720} height={957} sizes="140px" />
        </div>
      </Reveal>
    </section>
  );
}
