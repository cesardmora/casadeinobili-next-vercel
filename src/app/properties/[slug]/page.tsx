import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContactForm } from "@/components/ContactForm";
import { PageShell } from "@/components/PageShell";
import { ResponsiveImage } from "@/components/ResponsiveImage";
import { assetPath, getPropertyBySlug, guestSummary, publishedProperties } from "@/lib/properties";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return publishedProperties.map((property) => ({ slug: property.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const property = getPropertyBySlug(slug);

  if (!property) return {};

  return {
    title: `${property.name} | Case dei Nobili`,
    description: property.tagline || property.description || undefined,
    alternates: { canonical: `/properties/${property.slug}` },
    openGraph: {
      title: `${property.name} | Case dei Nobili`,
      description: property.tagline || property.description || undefined,
      images: property.imageUrl ? [assetPath(property.imageUrl)] : undefined,
    },
  };
}

function LongDescription({ text }: { text: string }) {
  return (
    <div className="prose-property">
      {text
        .split(/\n{2,}/)
        .map((paragraph) => paragraph.trim())
        .filter(Boolean)
        .map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
    </div>
  );
}

export default async function PropertyPage({ params }: PageProps) {
  const { slug } = await params;
  const property = getPropertyBySlug(slug);

  if (!property) notFound();

  return (
    <PageShell>
      <section className="hero-section">
        <div className="hero-bg" />
        {property.imageUrl ? (
          <ResponsiveImage
            src={property.imageUrl}
            alt={property.name}
            className="absolute inset-0 w-full h-full object-cover opacity-40"
            sizes="100vw"
            widths={[768, 1280, 1600, 2000]}
            loading="eager"
            fetchPriority="high"
          />
        ) : null}
        <div className="hero-overlay" />

        <div className="relative z-10 h-full flex flex-col justify-center px-6 lg:px-12">
          <div className="max-w-7xl mx-auto w-full">
            <div className="max-w-3xl">
              {property.century ? (
                <span className="century-badge mb-8 inline-flex">
                  <span>{property.century}</span>
                </span>
              ) : null}
              <h1 className="font-display text-5xl md:text-7xl font-light leading-tight mb-6" style={{ color: "var(--stone-light)" }}>
                {property.name}
              </h1>
              {property.tagline ? (
                <p className="text-xl font-light mb-8" style={{ color: "var(--patina-light)" }}>
                  {property.tagline}
                </p>
              ) : null}
              {guestSummary(property) ? (
                <p className="text-sm tracking-widest uppercase" style={{ color: "var(--stone)", opacity: 0.7 }}>
                  {guestSummary(property)}
                </p>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 lg:py-40 px-6 lg:px-12" style={{ background: "var(--stone-light)" }}>
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
            <div className="reveal">
              <p className="text-xs tracking-widest uppercase mb-6" style={{ color: "var(--patina)" }}>
                {property.tagline}
              </p>
              <div className="w-24 h-px mb-8 line-reveal" style={{ background: "var(--patina)" }} />
              {property.description ? (
                <p className="text-lg font-light leading-relaxed mb-6" style={{ color: "var(--ink-soft)" }}>
                  {property.description}
                </p>
              ) : null}
              {property.longDescription ? <LongDescription text={property.longDescription} /> : null}

              <div className="reveal reveal-delay-3">
                {property.airbnbUrl ? (
                  <a href={property.airbnbUrl} target="_blank" rel="noopener" className="airbnb-banner inline-flex items-center gap-3 mb-10">
                    <div className="airbnb-dot" />
                    <span className="text-sm font-light" style={{ color: "var(--stone)" }}>
                      Now available on Airbnb — {property.name}
                    </span>
                  </a>
                ) : null}
                <a href="https://wa.me/385996551938?text=Hola,%20me%20interesa%20consultar%20disponibilidad%20para%20fechas%20XXX" className="btn-editorial">
                  Check availability → WhatsApp
                </a>
              </div>
            </div>

            {property.amenities.length ? (
              <div className="reveal reveal-delay-2">
                <p className="text-xs tracking-widest uppercase mb-6" style={{ color: "var(--patina)" }}>
                  What's Included
                </p>
                <ul className="space-y-3">
                  {property.amenities.map((amenity) => (
                    <li className="flex items-center gap-3 text-sm font-light" style={{ color: "var(--ink-soft)" }} key={amenity}>
                      <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: "var(--patina)" }} />
                      {amenity}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </div>
      </section>

      {property.galleryImages.length > 1 ? (
        <section className="py-12 px-6 lg:px-12" style={{ background: "var(--stone)" }}>
          <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-2 gap-4">
            {property.galleryImages.map((image) => (
              <div className="aspect-[4/3] overflow-hidden reveal" key={image}>
                <ResponsiveImage
                  src={image}
                  alt={property.name}
                  className="w-full h-full object-cover property-image"
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  widths={[480, 768, 1200, 1600]}
                />
              </div>
            ))}
          </div>
        </section>
      ) : null}

      <section className="private-section py-24 lg:py-32 px-6 lg:px-12">
        <div className="max-w-3xl mx-auto relative z-[999]">
          <p className="text-xs tracking-widest uppercase mb-4" style={{ color: "var(--patina)" }}>
            Check Availability
          </p>
          <h2 className="font-display text-4xl font-light mb-8" style={{ color: "var(--stone-light)" }}>
            Book {property.name}
          </h2>
          <ContactForm properties={[property]} inquiryType="rental" />
        </div>
      </section>

      <div className="py-12 px-6 text-center" style={{ background: "var(--stone-light)" }}>
        <a href="/#collection" className="text-xs tracking-widest uppercase hover:underline" style={{ color: "var(--patina)" }}>
          ← Back to collection
        </a>
      </div>
    </PageShell>
  );
}

