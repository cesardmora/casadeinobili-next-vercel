import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { PageShell } from "@/components/PageShell";
import { PropertyCard } from "@/components/PropertyCard";
import { publishedProperties } from "@/lib/properties";

export const metadata: Metadata = {
  title: "Properties | Case dei Nobili",
  description: "Explore our collection of historic residences in Korčula — Gothic, Renaissance, and Baroque palaces restored to modern luxury.",
  alternates: { canonical: "/properties" },
};

export default function PropertiesPage() {
  return (
    <PageShell>
      <section className="hero-section">
        <div className="hero-bg" />
        <div className="hero-overlay" />
        <div className="hero-pattern" aria-hidden="true" />
        <div className="relative z-10 h-full flex flex-col justify-center px-6 lg:px-12">
          <div className="max-w-7xl mx-auto w-full text-center">
            <p className="text-xs tracking-widest uppercase mb-8 opacity-60" style={{ color: "var(--stone)" }}>
              The Collection
            </p>
            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-light leading-tight mb-8" style={{ color: "var(--stone-light)" }}>
              Our <em style={{ color: "var(--patina-light)" }}>Properties</em>
            </h1>
            <p className="text-lg md:text-xl font-light leading-relaxed mb-12 max-w-2xl mx-auto" style={{ color: "var(--stone)" }}>
              Four historic residences spanning five centuries of Dalmatian heritage.
            </p>
          </div>
        </div>
      </section>

      <section className="py-24 lg:py-32 px-6 lg:px-12" style={{ background: "var(--dark)" }}>
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-4 lg:gap-6">
            {publishedProperties.map((property, index) => (
              <PropertyCard key={property.id} property={property} delay={index + 1} />
            ))}
          </div>
        </div>
      </section>

      <section className="private-section py-24 lg:py-32 px-6 lg:px-12">
        <div className="max-w-3xl mx-auto relative z-10 reveal">
          <p className="text-xs tracking-widest uppercase mb-4" style={{ color: "var(--patina)" }}>
            Get in Touch
          </p>
          <h2 className="font-display text-4xl font-light mb-8" style={{ color: "var(--stone-light)" }}>
            Interested in a property?
          </h2>
          <p className="text-base font-light leading-relaxed mb-8" style={{ color: "var(--stone)", opacity: 0.7 }}>
            Contact us to check availability and receive a personalized proposal for your stay in Korčula.
          </p>
          <ContactForm properties={publishedProperties} inquiryType="rental" />
        </div>
      </section>
    </PageShell>
  );
}

