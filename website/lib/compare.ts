// Honest comparison pages: /best-fridge-app, /food-expiry-tracker, /holo-vs-samsung-food.
// Copy lives in website/content/compare/<locale>.ts.
//
// RULES for these pages:
// - Competitor facts come only from SOURCES below and carry the "as of" date.
// - Holo Fridge facts mirror the app (frontend/src/features/subscription/plans.ts)
//   and the plan prices on the homepage (lib/home-v4.ts).
// - No ratings, review counts or invented numbers. A cell we cannot source says so.

import type { Locale } from "./i18n";

export const COMPARE_SLUGS = ["best-fridge-app", "food-expiry-tracker", "holo-vs-samsung-food"] as const;
export type CompareSlug = (typeof COMPARE_SLUGS)[number];

/** When the competitor details were last checked against the sources. */
export const COMPARE_AS_OF = "2026-12-07";

export const COMPARE_SOURCES = [
  { id: 1, title: "Wellstockd — Best fridge inventory app", url: "https://www.wellstockd.com/blog/best-fridge-inventory-app" },
  { id: 2, title: "Fango — Best food expiry tracker app for iPhone (2026)", url: "https://fango.fi/en/blog/best-food-expiry-tracker-app-iphone-2026/" },
  { id: 3, title: "Android Authority — Samsung Food", url: "https://www.androidauthority.com/samsung-food-3517054/" },
  { id: 4, title: "JustUseApp — Samsung Food: Meal Planner", url: "https://justuseapp.com/en/app/1133637674/samsung-food-meal-planner/reviews" },
] as const;

export type CompareValueKey =
  | "no" | "na" | "iosAndroid"
  | "holoFocus" | "holoFree" | "holoPaid" | "holoExpiry" | "holoAi"
  | "samsungFocus" | "samsungFree" | "samsungPaid" | "samsungAds"
  | "nowasteFocus" | "nowastePaid"
  | "kitchenpalFocus" | "kitchenpalFree";

export type CompareRowKey = "focus" | "free" | "paid" | "ads" | "expiry" | "ai" | "platforms";

export type CompareVocab = {
  kicker: string;
  updated: string;
  disclosure: string;
  asOf: string;
  pricesNote: string;
  sources: string;
  questions: string;
  cta: string;
  more: string;
  home: string;
  rows: Record<CompareRowKey, string>;
  v: Record<CompareValueKey, string>;
};

export type ComparePageCopy = {
  metaTitle: string;
  title: string;
  description: string;
  /** Short link label used in "More comparisons". */
  short: string;
  intro: string[];
  tableCaption: string;
  faq: { q: string; a: string }[];
  closing: string;
};

export type CompareLocale = {
  vocab: CompareVocab;
  pages: Record<CompareSlug, ComparePageCopy>;
};

type Column = { name: string; holo?: boolean };
type Table = { columns: Column[]; rows: [CompareRowKey, CompareValueKey[]][]; sources: number[] };

const HOLO: Column = { name: "Holo Fridge", holo: true };
const SAMSUNG: Column = { name: "Samsung Food" };
const NOWASTE: Column = { name: "NoWaste" };
const KITCHENPAL: Column = { name: "KitchenPal" };

export const COMPARE_TABLES: Record<CompareSlug, Table> = {
  "best-fridge-app": {
    columns: [HOLO, SAMSUNG, NOWASTE, KITCHENPAL],
    rows: [
      ["focus", ["holoFocus", "samsungFocus", "nowasteFocus", "kitchenpalFocus"]],
      ["free", ["holoFree", "samsungFree", "na", "kitchenpalFree"]],
      ["paid", ["holoPaid", "samsungPaid", "nowastePaid", "na"]],
      ["ads", ["no", "samsungAds", "na", "na"]],
    ],
    sources: [1, 2, 3, 4],
  },
  "food-expiry-tracker": {
    columns: [HOLO, NOWASTE, KITCHENPAL],
    rows: [
      ["focus", ["holoFocus", "nowasteFocus", "kitchenpalFocus"]],
      ["expiry", ["holoExpiry", "na", "na"]],
      ["free", ["holoFree", "na", "kitchenpalFree"]],
      ["paid", ["holoPaid", "nowastePaid", "na"]],
    ],
    sources: [1, 2],
  },
  "holo-vs-samsung-food": {
    columns: [HOLO, SAMSUNG],
    rows: [
      ["focus", ["holoFocus", "samsungFocus"]],
      ["free", ["holoFree", "samsungFree"]],
      ["paid", ["holoPaid", "samsungPaid"]],
      ["ads", ["no", "samsungAds"]],
      ["expiry", ["holoExpiry", "na"]],
      ["ai", ["holoAi", "na"]],
      ["platforms", ["iosAndroid", "iosAndroid"]],
    ],
    sources: [3, 4],
  },
};

import { compare as en } from "@/content/compare/en";
import { compare as uk } from "@/content/compare/uk";
import { compare as ro } from "@/content/compare/ro";
import { compare as pl } from "@/content/compare/pl";
import { compare as de } from "@/content/compare/de";
import { compare as es } from "@/content/compare/es";
import { compare as it } from "@/content/compare/it";
import { compare as fr } from "@/content/compare/fr";
import { compare as ru } from "@/content/compare/ru";
import { compare as lt } from "@/content/compare/lt";
import { compare as nl } from "@/content/compare/nl";
import { compare as sv } from "@/content/compare/sv";
import { compare as da } from "@/content/compare/da";
import { compare as fi } from "@/content/compare/fi";
import { compare as pt } from "@/content/compare/pt";

const COMPARE: Record<Locale, CompareLocale> = { en, uk, ro, pl, de, es, it, fr, ru, lt, nl, sv, da, fi, pt };

export function getCompare(locale: Locale): CompareLocale {
  return COMPARE[locale] ?? en;
}
