import { ContactForm } from "@/components/ContactForm";
import { PageShell } from "@/components/PageShell";
import { PropertyCard } from "@/components/PropertyCard";
import { ResponsiveImage } from "@/components/ResponsiveImage";
import { availableProperties } from "@/lib/properties";
import { SeoPage } from "@/lib/seo-pages";

export function SeoLanding({ page }: { page: SeoPage }) {
  return (
    <PageShell>
      <section className="hero-section">
        <div className="hero-bg" />
        <ResponsiveImage
          src={page.heroImage}
          alt={page.heroAlt}
          className="hero-img-desktop"
          sizes="100vw"
          widths={[768, 1280, 1600, 2000]}
          loading="eager"
          fetchPriority="high"
        />
        <div className="hero-overlay" />
        <div className="hero-pattern" aria-hidden="true" />
        <div className="relative z-10 h-full flex flex-col justify-center px-6 lg:px-12">
          <div className="max-w-7xl mx-auto w-full">
            <div className="max-w-4xl">
              <p className="text-xs tracking-widest uppercase mb-6 opacity-60" style={{ color: "var(--stone)" }}>
                {page.eyebrow}
              </p>
              <h1
                className="font-display text-5xl md:text-7xl lg:text-8xl font-light leading-tight mb-8"
                style={{ color: "var(--stone-light)" }}
                dangerouslySetInnerHTML={{ __html: page.headline }}
              />
              <p className="text-lg md:text-xl font-light leading-relaxed max-w-3xl" style={{ color: "var(--stone)", opacity: 0.86 }}>
                {page.intro}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 px-6 lg:px-12" style={{ background: "var(--stone-light)" }}>
        <div className="max-w-7xl mx-auto grid lg:grid-cols-[1.25fr_0.75fr] gap-12 lg:gap-16 items-start">
          <div className="reveal">
            <p className="text-xs tracking-widest uppercase mb-6" style={{ color: "var(--patina)" }}>
              {page.sectionTitle}
            </p>
            <div className="space-y-6" style={{ color: "var(--ink-soft)" }}>
              {page.body.map((paragraph) => (
                <p className="text-base lg:text-lg font-light leading-relaxed" key={paragraph}>
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <aside className="reveal reveal-delay-1">
            <div className="rounded-[28px] p-8 border" style={{ borderColor: "rgba(184,149,107,0.2)", background: "rgba(255,255,255,0.75)" }}>
              <p className="text-xs tracking-widest uppercase mb-5" style={{ color: "var(--patina)" }}>
                Highlights
              </p>
              <ul className="space-y-4">
                {page.highlights.map((highlight) => (
                  <li className="flex items-start gap-3" key={highlight}>
                    <span className="mt-2 w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: "var(--patina)" }} />
                    <span className="text-sm font-light leading-relaxed" style={{ color: "var(--ink-soft)" }}>
                      {highlight}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <section className="py-16 lg:py-24 px-6 lg:px-12" style={{ background: "var(--ink)" }}>
        <div className="max-w-7xl mx-auto">
          <div className="mb-10 reveal">
            <p className="text-xs tracking-widest uppercase mb-4" style={{ color: "var(--patina)" }}>
              Selected Residences
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-light" style={{ color: "var(--stone-light)" }}>
              The collection behind this <em>experience</em>
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-4 lg:gap-6">
            {availableProperties.map((property, index) => (
              <PropertyCard key={property.id} property={property} delay={index + 1} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 px-6 lg:px-12" style={{ background: "var(--stone-light)" }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12 reveal">
            <p className="text-xs tracking-widest uppercase mb-4" style={{ color: "var(--patina)" }}>
              Frequently Asked
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-light" style={{ color: "var(--ink)" }}>
              Questions
            </h2>
          </div>
          <div className="space-y-5">
            {page.faq.map((item) => (
              <article className="reveal rounded-[24px] border px-6 py-6" style={{ borderColor: "rgba(184,149,107,0.2)", background: "rgba(255,255,255,0.8)" }} key={item.q}>
                <h3 className="font-display text-2xl font-light mb-3" style={{ color: "var(--ink)" }}>
                  {item.q}
                </h3>
                <p className="text-sm lg:text-base font-light leading-relaxed" style={{ color: "var(--ink-soft)" }}>
                  {item.a}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="private-section py-20 lg:py-24 px-6 lg:px-12">
        <div className="max-w-3xl mx-auto relative z-10 reveal">
          <p className="text-xs tracking-widest uppercase mb-4" style={{ color: "var(--patina)" }}>
            Plan Your Stay
          </p>
          <h2 className="font-display text-4xl font-light mb-8" style={{ color: "var(--stone-light)" }}>
            Explore availability in Korčula
          </h2>
          <p className="text-base font-light leading-relaxed mb-8" style={{ color: "var(--stone)", opacity: 0.75 }}>
            If you are planning a heritage stay, a private group trip or a destination celebration in Korčula, send us your dates and preferences.
          </p>
          <ContactForm properties={availableProperties} inquiryType="rental" />
        </div>
      </section>
    </PageShell>
  );
}

