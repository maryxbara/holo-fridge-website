import NavbarClient from "./NavbarClient";
import { type Locale } from "@/lib/i18n";
import { homeV4 } from "@/lib/home-v4";
import { t } from "@/lib/translations";

type NavbarProps = {
  locale: Locale;
};

/** Server wrapper: resolves strings here so translations stay out of the client bundle. */
export default function Navbar({ locale }: NavbarProps) {
  return (
    <NavbarClient
      locale={locale}
      labels={{
        howItWorks: t(locale, "navHowItWorks"),
        meetHolo: t(locale, "navMeetHolo"),
        advent: homeV4(locale).navAdvent,
        plans: homeV4(locale).navPlans,
        coach: homeV4(locale).navCoach,
        support: t(locale, "navSupport"),
        getHolo: t(locale, "navGetHolo"),
        lightMode: t(locale, "lightMode"),
        darkMode: t(locale, "darkMode"),
        language: t(locale, "language"),
      }}
    />
  );
}
