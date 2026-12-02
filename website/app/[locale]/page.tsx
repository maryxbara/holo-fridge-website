import type { Metadata } from "next";
import FeaturesSection from "@/components/FeaturesSection";
import Footer from "@/components/Footer";
import MeetHoloSection from "@/components/MeetHoloSection";
import Navbar from "@/components/Navbar";
import AdventBand from "@/components/v4/AdventBand";
import AppStrip from "@/components/v4/AppStrip";
import FinalV4 from "@/components/v4/FinalV4";
import HeroV4 from "@/components/v4/HeroV4";
import { LuxCards } from "@/components/v4/LuxCards";
import PlansV4 from "@/components/v4/PlansV4";
import Snow from "@/components/v4/Snow";
import { isValidLocale, type Locale } from "@/lib/i18n";
import { localeAlternates } from "@/lib/site";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isValidLocale(rawLocale) ? rawLocale : "en";

  return { alternates: localeAlternates(locale) };
}

// v4 (winter 2026), top to bottom: Hero → The app (#how-it-works) → Advent →
// What Holo does → Meet Holo → Plans → Final CTA (#download) → Footer (unchanged).
export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale: Locale = isValidLocale(rawLocale) ? rawLocale : "en";

  return (
    <>
      <Navbar locale={locale} />
      <Snow />
      <LuxCards arrive={false} selector=".v4-card, .v4-plan, .glass.group, .v4-adv" />
      <main className="relative">
        <HeroV4 locale={locale} />
        <AppStrip locale={locale} />
        <AdventBand locale={locale} />
        <FeaturesSection locale={locale} />
        <MeetHoloSection locale={locale} />
        <PlansV4 locale={locale} />
        <FinalV4 locale={locale} />
      </main>
      <Footer locale={locale} />
    </>
  );
}
