import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { ResponsiveImage } from "@/components/ResponsiveImage";

export const metadata: Metadata = {
  title: "About | Case dei Nobili",
  description: "Learn the history and team behind Case dei Nobili — a private collection of historic residences in Korčula, Croatia.",
  alternates: { canonical: "/about" },
};

const team = [
  {
    name: "Tatjana von Griesheim-Radović & Georg von Griesheim",
    role: "Founder & Director",
    bio: "Over 20 years restoring historical heritage on the Dalmatian coast. Passionate about medieval architecture and the soul of every stone.",
    image: "images/about_us_01.webp",
  },
];

export default function AboutPage() {
  return (
    <PageShell>
      <section className="hero-section">
        <div className="hero-bg" />
        <ResponsiveImage
          src="images/Korcula_night.webp"
          alt="About Us"
          className="hero-img-desktop"
          sizes="100vw"
          widths={[768, 1280, 1600, 1800]}
          loading="eager"
          fetchPriority="high"
        />
        <div className="hero-overlay" />
        <div className="hero-pattern" aria-hidden="true" />
        <div className="relative z-10 h-full flex flex-col justify-center px-6 lg:px-12">
          <div className="max-w-7xl mx-auto w-full">
            <div className="max-w-3xl">
              <p className="text-xs tracking-widest uppercase mb-6 opacity-60" style={{ color: "var(--stone)" }} data-i18n="about_eyebrow">
                Our Philosophy
              </p>
              <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-light leading-tight mb-8" style={{ color: "var(--stone-light)" }}>
                Preserve to
                <br />
                <em style={{ color: "var(--patina-light)" }}>inhabit</em>
              </h1>
              <p className="text-lg font-light leading-relaxed max-w-xl" style={{ color: "var(--stone)", opacity: 0.8 }}>
                Every restoration is an act of reverence. We work with local artisans, using centuries-old techniques and island materials, so each house maintains
                its authentic soul.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 lg:py-40 px-6 lg:px-12" style={{ background: "var(--stone-light)" }}>
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <div className="reveal">
              <p className="text-xs tracking-widest uppercase mb-6" style={{ color: "var(--patina)" }}>
                About Us
              </p>
              <h2 className="font-display text-4xl md:text-5xl font-light leading-tight mb-8" style={{ color: "var(--ink)" }}>
                Through TCG Unique
                <br />
                <em className="italic" style={{ color: "var(--adriatic)" }}>
                  Properties d.o.o.
                </em>
              </h2>
              <div className="w-24 h-px mb-8 line-reveal" style={{ background: "var(--patina)" }} />
              <p className="text-base lg:text-lg font-light leading-relaxed mb-8" style={{ color: "var(--ink-soft)" }}>
                Tatjana von Griesheim-Radović, a landscape architect with Montenegrin roots, and Georg von Griesheim, of German descent, born in Colombia and formerly
                an investment banker and publisher, share a long-standing passion for exceptional properties - often in historic or culturally significant locations.
                <br />
                <br />
                What began as a personal interest gradually evolved into a professional venture focused on the careful restoration and development of distinctive
                residences. Working with historic buildings requires time, dedication, and respect for their original character; every project is therefore unique.
                <br />
                <br />
                <em>
                  Through TCG Unique Properties d.o.o. (Croatia) and TCG Sustainable Investments S.L. (Spain), the group develops and manages a select portfolio of
                  high-quality residential properties.
                </em>
              </p>
            </div>

            <div className="reveal reveal-delay-2">
              <div className="relative aspect-[4/5]">
                <ResponsiveImage
                  src="images/Korcula_night.webp"
                  alt="Historia vonGriesheim"
                  className="w-full h-full object-cover"
                  sizes="(min-width: 1024px) 42vw, 100vw"
                  widths={[480, 768, 1200, 1600]}
                  loading="eager"
                  fetchPriority="high"
                />
                <div className="absolute bottom-0 left-0 right-0 p-8" style={{ background: "linear-gradient(to top, rgba(13,31,40,0.8), transparent)" }}>
                  <p className="text-xs tracking-widest uppercase" style={{ color: "var(--patina-light)" }}>
                    Korčula, Croatia
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 lg:py-40 px-6 lg:px-12" style={{ background: "var(--stone-light)" }}>
        <div className="max-w-7xl mx-auto">
          <div className="mb-16 reveal">
            <p className="text-xs tracking-widest uppercase mb-4" style={{ color: "var(--patina)" }}>
              Team
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-light" style={{ color: "var(--ink)" }}>
              The <em className="italic" style={{ color: "var(--adriatic)" }}>Team</em>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-12 lg:gap-16">
            {team.map((member, index) => (
              <div className={`reveal reveal-delay-${index + 1}`} key={member.name}>
                <div className="aspect-[3/4] overflow-hidden mb-6">
                  <ResponsiveImage
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover property-image"
                    sizes="(min-width: 768px) 33vw, 100vw"
                    widths={[480, 768, 1200]}
                  />
                </div>
                <p className="text-xs tracking-widest uppercase mb-2" style={{ color: "var(--patina)" }}>
                  {member.role}
                </p>
                <h3 className="font-display text-2xl font-light mb-3" style={{ color: "var(--ink)" }}>
                  {member.name}
                </h3>
                <div className="w-8 h-px mb-4" style={{ background: "var(--patina)" }} />
                <p className="text-sm font-light leading-relaxed" style={{ color: "var(--ink-soft)" }}>
                  {member.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-6 lg:px-12 private-section">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              ["4", "Residences"],
              ["V", "Centuries of History"],
              ["+10", "Years of Restoration"],
              ["1", "Unique Island"],
            ].map(([value, label], index) => (
              <div className={`reveal reveal-delay-${index}`} key={label}>
                <p className="font-display text-5xl lg:text-7xl font-light mb-2" style={{ color: "var(--patina-light)" }}>
                  {value}
                </p>
                <p className="text-xs tracking-widest uppercase" style={{ color: "var(--stone)", opacity: 0.6 }}>
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-6 text-center" style={{ background: "var(--stone-light)" }}>
        <div className="max-w-2xl mx-auto reveal">
          <p className="text-xs tracking-widest uppercase mb-6" style={{ color: "var(--patina)" }}>
            Ready to step into history?
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-light mb-8" style={{ color: "var(--ink)" }}>
            Explore the <em className="italic" style={{ color: "var(--adriatic)" }}>collection</em>
          </h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/#collection" className="btn-editorial inline-block">
              View properties
            </a>
            <a href="/#contact" className="inline-block px-10 py-4 text-xs tracking-widest uppercase border" style={{ borderColor: "rgba(184,149,107,0.4)", color: "var(--ink)" }}>
              Contact
            </a>
          </div>
        </div>
      </section>
    </PageShell>
  );
}

