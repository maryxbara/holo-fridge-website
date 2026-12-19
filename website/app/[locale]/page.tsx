import type { Metadata } from "next";
import FeaturesSection from "@/components/FeaturesSection";
import Footer from "@/components/Footer";
import MeetHoloSection from "@/components/MeetHoloSection";
import Navbar from "@/components/Navbar";
import AdventBand from "@/components/v4/AdventBand";
import AppStrip from "@/components/v4/AppStrip";
import CoachBand from "@/components/v4/CoachBand";
import DayBand from "@/components/v4/DayBand";
import ScanBand from "@/components/v4/ScanBand";
import SystemPillars from "@/components/v4/SystemPillars";
import TwoSides from "@/components/v4/TwoSides";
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
// What Holo does → With your coach (#coach) → Meet Holo → Plans → Final CTA (#download) → Footer (unchanged).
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
      <LuxCards arrive={false} selector=".v4-card, .v4-plan, .glass.group, .v4-adv, .v4-two, .v4-glass-tile" />
      <main className="relative">
        <HeroV4 locale={locale} />
        <SystemPillars locale={locale} />
        <ScanBand locale={locale} />
        <AppStrip locale={locale} />
        <AdventBand locale={locale} />
        <FeaturesSection locale={locale} />
        <CoachBand locale={locale} />
        <MeetHoloSection locale={locale} />
        <TwoSides locale={locale} />
        <DayBand locale={locale} />
        <PlansV4 locale={locale} />
        <FinalV4 locale={locale} />
      </main>
      <Footer locale={locale} />
    </>
  );
}
