import { ComparePage, compareMetadata } from "@/components/ComparePage";

const SLUG = "holo-vs-samsung-food" as const;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  return compareMetadata(params, SLUG);
}

export default function Page({ params }: { params: Promise<{ locale: string }> }) {
  return <ComparePage params={params} slug={SLUG} />;
}
