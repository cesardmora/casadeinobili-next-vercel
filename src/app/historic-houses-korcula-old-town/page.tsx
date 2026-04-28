import type { Metadata } from "next";
import { SeoLanding } from "@/components/SeoLanding";
import { seoPages } from "@/lib/seo-pages";

const page = seoPages["historic-houses-korcula-old-town"];

export const metadata: Metadata = {
  title: page.title,
  description: page.metaDescription,
  alternates: { canonical: page.path },
  openGraph: {
    title: page.title,
    description: page.metaDescription,
    images: [{ url: `/${page.heroImage}`, alt: page.heroAlt }],
  },
};

export default function HistoricHousesPage() {
  return <SeoLanding page={page} />;
}

