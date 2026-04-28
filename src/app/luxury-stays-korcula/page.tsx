import type { Metadata } from "next";
import { SeoLanding } from "@/components/SeoLanding";
import { seoPages } from "@/lib/seo-pages";

const page = seoPages["luxury-stays-korcula"];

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

export default function LuxuryStaysPage() {
  return <SeoLanding page={page} />;
}

