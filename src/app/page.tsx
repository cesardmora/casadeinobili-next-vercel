import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { PropertyCard } from "@/components/PropertyCard";
import { ResponsiveImage } from "@/components/ResponsiveImage";
import { publishedProperties } from "@/lib/properties";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: site.title,
  description: site.description,
  alternates: { canonical: "/" },
};

const features = [
  "Restored heritage residences",
  "Prime Old Town location",
  "Gothic & Renaissance architecture",
  "Premium interiors & antiques",
  "Underfloor heating & air conditioning",
  "High-speed WiFi & Smart TV",
  "Concierge & bespoke experiences",
  "Direct booking preferred",
];

const testimonials = [
  {
    quote:
      "We stayed at Ca Serenissima for two weeks and it was truly exceptional. The team arranged everything from airport pickup to restaurant recommendations. A rare sense of living inside history — we will absolutely return.",
    author: "Rizwan M.",
    role: "United Kingdom",
    property: "Ca Serenissima",
  },
  {
    quote:
      "Palazzo Veneto exceeded every expectation. The stonework, the vaulted ceilings, the silence of the old town at night — you simply cannot find this anywhere else in the Adriatic. An unforgettable two weeks.",
    author: "Sophie & Lukas B.",
    role: "Germany",
    property: "Palazzo Veneto",
  },
  {
    quote:
      "We hosted our wedding celebrations at Palazzino Nobile. The von Griesheim team coordinated everything with complete discretion and warmth. Our guests still talk about it.",
    author: "Charlotte & James R.",
    role: "Ireland",
    property: "Palazzino Nobile",
  },
  {
    quote:
      "Korčula is one of the most beautiful places I have ever visited, and Case dei Nobili gave us the keys to experience it like a local. The concierge service was impeccable from the very first message.",
    author: "Maarten V.",
    role: "Netherlands",
    property: "Ca Serenissima",
  },
];

const islandPanels = [
  {
    icon: "⚓",
    title: "History & Culture",
    image: "images/korcula_02.webp",
    alt: "Historic streets of Korčula",
    text:
      "Korčula is widely regarded as one of the Adriatic's most beautiful historic towns. Rising from the sea on a small peninsula, its medieval streets, Venetian façades and elegant squares create an atmosphere of timeless Mediterranean charm; small cafés opening onto quiet squares, the stone houses polished by centuries of footsteps, and the slow Mediterranean evenings when the entire town seems to gather along the waterfront.",
    highlights: [
      "Medieval walled town of Venetian heritage",
      "Town Walls & Towers",
      "Cathedral of St. Mark",
      "Bishop's Treasury",
      "Moreška performances",
      "Korkyra Baroque Festival",
    ],
  },
  {
    icon: "🍷",
    title: "Gastronomy & Wine",
    image: "images/Korcula_night.webp",
    alt: "Korčula dining and wine scene at night",
    text:
      "Food and wine are central to life on Korčula. Fresh Adriatic fish, olive oil, seasonal produce and traditional Dalmatian recipes define the local table, while the island and nearby Pelješac peninsula are known for some of Croatia's finest wines (Pošip and Grk).",
    highlights: [
      "Michelin-recommended dining",
      "Fresh Adriatic seafood",
      "Local olive oil",
      "Pošip & Grk wines",
      "Pelješac reds",
      "Private tastings on request",
    ],
  },
  {
    icon: "⛵",
    title: "Sailing & The Sea",
    image: "images/Badija.webp",
    alt: "Sailing around Korčula and nearby islands",
    text: "Crystal-clear waters, hidden coves, and direct connections to Hvar, Dubrovnik and the Dalmatian archipelago.",
    highlights: ["Private boat excursions", "Swimming & snorkeling", "Sunset cruises", "Seaside lunches", "Tailored private charters"],
  },
];

export default function Home() {
  return (
    <PageShell home>
      <section className="hero-section">
        <div className="hero-overlay" />
        <div className="hero-pattern" aria-hidden="true" />
        <ResponsiveImage
          src="images/Korcula_birds_eye_2.webp"
          alt="Case dei Nobili"
          className="hero-img-desktop"
          sizes="100vw"
          widths={[768, 1280, 1600, 2000]}
          loading="eager"
          fetchPriority="high"
        />

        <div className="relative z-10 h-full flex flex-col justify-center px-6 lg:px-12">
          <div className="max-w-7xl mx-auto w-full text-center">
            <div className="max-w-12xl">
              <p className="text-xs tracking-widest uppercase mb-8 opacity-60" style={{ color: "var(--stone)" }} data-i18n="hero_location">
                Korčula, Croatia
              </p>
              <div className="mb-8">
                <h1 className="sr-only">Case dei Nobili — Heritage Houses of Korčula's Noble Families</h1>
                <img
                  src="/images/case-dei-nobili-logo.svg"
                  alt="Case dei Nobili"
                  width={365}
                  height={41}
                  className="mx-auto w-auto max-w-[80%] md:max-w-[70%] lg:max-w-[60%] h-auto"
                  style={{ maxHeight: 160 }}
                  loading="eager"
                  decoding="async"
                  fetchPriority="high"
                />
              </div>
              <p
                className="text-lg md:text-xl font-light leading-relaxed mb-12 max-w-2xl mx-auto whitespace-pre-line"
                style={{ color: "var(--stone)" }}
                data-i18n="hero_subtitle"
              >
                Heritage Houses of Korčula’s Noble Families
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10">
              <a
                href="#collection"
                className="inline-block px-10 py-4 text-xs tracking-widest uppercase border transition-colors duration-300 bg-[var(--stone-bg)] hover:bg-[var(--stone-hover-bg)]"
                style={{ borderColor: "rgba(184,149,107,0.5)", color: "var(--stone-light)" }}
                data-i18n="hero_cta1"
              >
                Explore the Collection
              </a>
              <a
                href="#weddings"
                className="inline-block px-10 py-4 text-xs tracking-widest uppercase border transition-colors duration-300 bg-[var(--stone-bg)] hover:bg-[var(--stone-hover-bg)]"
                style={{ borderColor: "rgba(184,149,107,0.5)", color: "var(--stone-light)" }}
                data-i18n="hero_cta2"
              >
                Weddings & Events
              </a>
            </div>
          </div>
        </div>

        <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 z-10">
          <div className="flex flex-col items-center gap-4 opacity-50">
            <span className="text-xs tracking-widest uppercase" style={{ color: "var(--stone)" }} data-i18n="hero_scroll">
              Discover
            </span>
            <div className="w-px h-16 relative overflow-hidden" style={{ background: "rgba(245,242,237,0.3)" }}>
              <div className="absolute top-0 left-0 w-full h-1/2 animate-pulse" style={{ background: "var(--patina)" }} />
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="py-12 lg:py-24 px-6 lg:px-12 relative overflow-hidden" style={{ background: "var(--ink)" }}>
        <div className="max-w-12xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <div className="reveal order-2 lg:order-1">
              <div className="relative aspect-[4/5] overflow-hidden group cursor-pointer">
                <ResponsiveImage
                  src="images/korcula_CityEntry.webp"
                  alt="Korčula old town"
                  className="w-full h-full object-cover zoom-img"
                  sizes="(min-width: 1024px) 42vw, 100vw"
                  widths={[480, 768, 1200, 1600]}
                />
                <div className="absolute bottom-0 left-0 right-0 p-8" style={{ background: "linear-gradient(to top, rgba(13,31,40,0.8), transparent)" }}>
                  <p className="text-xs tracking-widest uppercase" style={{ color: "var(--patina-light)" }}>
                    Korčula, Croatia
                  </p>
                  <p className="font-display text-lg mt-1" style={{ color: "var(--stone-light)" }}>
                    Where history becomes home
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-center order-1 lg:order-2">
              <div className="reveal">
                <p className="text-xs tracking-widest uppercase mb-6" style={{ color: "var(--stone)" }} data-i18n="about_eyebrow">
                  Our Philosophy
                </p>
                <h2 className="font-display text-4xl md:text-5xl font-light leading-tight mb-8" style={{ color: "var(--stone)" }}>
                  <span data-i18n="about_title_1">CASE DEI </span>
                  <br />
                  <em className="italic" style={{ color: "var(--stone-light)" }} data-i18n="about_title_2">
                    NOBILI
                  </em>
                </h2>
              </div>

              <div className="reveal reveal-delay-2">
                <div className="w-24 h-px mb-8" style={{ background: "var(--patina)" }} />
                <p className="text-base lg:text-lg font-light leading-relaxed mb-6" style={{ color: "var(--stone)" }} data-i18n="about_text1">
                  Within the medieval walls of Korčula, Case dei Nobili is a curated collection of Gothic and Renaissance residences once belonging to the
                  island’s noble families. Carefully restored with respect for their architectural heritage, each house preserves the spirit of centuries past—stone
                  arches, vaulted ceilings, and noble proportions—while offering the comfort and refinement of contemporary living.
                </p>
                <p className="text-base lg:text-lg font-light leading-relaxed mb-8" style={{ color: "var(--stone)" }} data-i18n="about_text2">
                  Just steps from the Cathedral and the quiet rhythm of Korčula’s old town, these residences invite guests to experience the Adriatic not as
                  visitors, but as temporary residents of its history. Case dei Nobili is not a hotel collection, but a curated ensemble of historic homes for those
                  who value authenticity, heritage, and a rare sense of place.
                </p>
                <p className="text-base lg:text-lg font-light leading-relaxed mb-8" style={{ color: "var(--stone)" }} data-i18n="about_text3">
                  Case dei Nobili is not a hotel. It is a rare collection of private homes for those who value authenticity, beauty and a true sense of place.
                </p>

                <ul className="grid grid-cols-2 gap-x-6 gap-y-3 mb-8">
                  {features.map((feature) => (
                    <li className="flex items-start gap-2" key={feature}>
                      <span className="mt-1 shrink-0 w-1 h-1 rounded-full" style={{ background: "var(--patina)", marginTop: "0.45em" }} />
                      <span className="text-xs tracking-wider uppercase font-light leading-relaxed" style={{ color: "var(--stone)" }}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="reveal reveal-delay-3 grid grid-cols-2 md:grid-cols-4 gap-6 mb-10 pt-8 border-t" style={{ borderColor: "rgba(184,149,107,0.2)" }}>
                {[
                  ["XIV", "Century · Oldest property"],
                  ["4", "Noble Residences"],
                  ["130+", "m² · Gothic Palace"],
                  ["40m", "To the sea · KPK House"],
                ].map(([value, label]) => (
                  <div className="text-center" key={label}>
                    <p className="font-display text-3xl lg:text-4xl font-light mb-1" style={{ color: "var(--patina)" }}>
                      {value}
                    </p>
                    <p className="text-xs tracking-widest uppercase" style={{ color: "var(--stone)", opacity: 0.7 }}>
                      {label}
                    </p>
                  </div>
                ))}
              </div>

              <a href="/about" className="btn-editorial inline-block" data-i18n="hero_cta1">
                About us
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="collection" className="py-12 lg:py-24 px-6 lg:px-12" style={{ background: "var(--dark)" }}>
        <div className="max-w-7xl mx-auto">
          <div className="mb-8 lg:mb-12 reveal">
            <p className="text-xs tracking-widest uppercase mb-4" style={{ color: "var(--stone)" }}>
              The Properties
            </p>
            <div className="flex items-end justify-between gap-8">
              <h2 className="font-display text-4xl md:text-5xl font-light" style={{ color: "var(--stone)" }}>
                Four <em>extraordinary</em>
                <br />
                residences
              </h2>
              <div className="hidden md:block w-32 h-px" style={{ background: "var(--stone-light)" }} />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4 lg:gap-6">
            {publishedProperties.map((property, index) => (
              <PropertyCard key={property.id} property={property} delay={index + 1} />
            ))}
          </div>
        </div>
      </section>

      <section id="weddings" className="py-12 lg:py-24 px-6 lg:px-12 relative overflow-hidden" style={{ background: "var(--adriatic-deep)" }}>
        <div className="absolute top-0 right-0 w-1/2 h-full hidden lg:block" aria-hidden="true">
          <div className="chapter-number absolute top-1/2 right-12 transform -translate-y-1/2">W</div>
        </div>
        <div className="max-w-12xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <div className="reveal order-2 lg:order-1">
              <div className="relative aspect-[4/5] overflow-hidden group cursor-pointer">
                <ResponsiveImage
                  src="images/Sant_Markus_Sq.webp"
                  alt="Wedding ceremony"
                  className="w-full h-full object-cover zoom-img"
                  sizes="(min-width: 1024px) 42vw, 100vw"
                  widths={[480, 768, 1200, 1600]}
                />
                <div className="absolute bottom-0 left-0 right-0 p-6" style={{ background: "linear-gradient(to top, rgba(13,31,40,0.8), transparent)" }}>
                  <p className="text-xs tracking-widest uppercase" style={{ color: "var(--patina-light)" }}>
                    The Ceremony
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-center order-1 lg:order-2">
              <div className="reveal">
                <div className="inline-flex items-center gap-3 px-5 py-2 border mb-8" style={{ borderColor: "rgba(184,149,107,0.3)", borderRadius: 2 }}>
                  <span className="text-xs tracking-widest uppercase" style={{ color: "var(--patina)" }} data-i18n="wed_eyebrow">
                    Weddings & Celebrations
                  </span>
                </div>
                <h2 className="font-display text-4xl md:text-5xl font-light leading-tight mb-8" style={{ color: "var(--stone-light)" }} data-i18n="wed_title">
                  A setting for
                  <br />
                  <em style={{ color: "var(--patina-light)" }}>unforgettable vows</em>
                </h2>
              </div>
              <div className="reveal reveal-delay-2">
                <div className="w-24 h-px mb-8" style={{ background: "var(--patina)" }} />
                <p className="text-base lg:text-lg font-light leading-relaxed mb-10" style={{ color: "var(--stone)", opacity: 0.8 }} data-i18n="wed_text">
                  Beyond individual stays, the Case dei Nobili Collection can also be booked in combination, making it ideal for destination weddings, family
                  gatherings, or group celebrations. With a total of 7 bedrooms across three historic residences – the Gothic House, the Historic Apartment, and the
                  Noble Renaissance House – guests can enjoy privacy while celebrating together in the heart of Korčula’s Old Town. Early booking is recommended to
                  secure all properties simultaneously.
                </p>
              </div>
              <div className="reveal reveal-delay-3 space-y-6 mb-10">
                {[
                  ["Exclusive Property Hire", "The entire property — and its history — is yours alone."],
                  ["Curated Local Vendors", "Exclusive access to our network of caterers, florists, musicians and Dalmatian officiants."],
                  ["Multi-Day Celebrations", "From intimate rehearsal dinners to the reception and farewell brunch across multiple properties."],
                ].map(([title, text]) => (
                  <div className="flex items-start gap-4" key={title}>
                    <div className="w-8 h-8 flex-shrink-0 flex items-center justify-center border mt-1" style={{ borderColor: "var(--patina)" }} />
                    <div>
                      <p className="text-sm font-light tracking-wide mb-1" style={{ color: "var(--stone-light)" }}>
                        {title}
                      </p>
                      <p className="text-sm font-light" style={{ color: "var(--stone)", opacity: 0.6 }}>
                        {text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <a href="mailto:case.dei.nobili@vongriesheim.com?subject=Wedding%20Enquiry" className="btn-editorial inline-block" data-i18n="wed_btn">
                Wedding Enquiry
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="island" className="py-24 lg:py-32 px-6 lg:px-12" style={{ background: "var(--adriatic)" }}>
        <div className="max-w-12xl mx-auto">
          <div className="text-center mb-16 reveal">
            <p className="text-xs tracking-widest uppercase mb-4" style={{ color: "var(--patina)" }} data-i18n="isl_eyebrow">
              The Setting
            </p>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-light mb-6" style={{ color: "var(--stone-light)" }}>
              Korčula — <em style={{ color: "var(--patina-light)" }}>the island<br />refined by time</em>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-0 reveal">
            {islandPanels.map((panel) => (
              <div className="relative overflow-hidden group cursor-pointer" style={{ height: 720 }} key={panel.title}>
                <ResponsiveImage
                  src={panel.image}
                  alt={panel.alt}
                  className="absolute inset-0 w-full h-full object-cover zoom-bg"
                  sizes="(min-width: 768px) 33vw, 100vw"
                  widths={[480, 768, 1200, 1600]}
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors duration-500" />
                <div className="absolute inset-0 flex flex-col justify-end p-8 lg:p-10 z-10">
                  <div className="text-3xl mb-4">{panel.icon}</div>
                  <h3 className="font-display text-2xl font-light mb-3" style={{ color: "var(--stone-light)" }}>
                    {panel.title}
                  </h3>
                  <div className="w-8 h-px mb-4" style={{ background: "var(--patina)" }} />
                  <p className="text-sm font-light leading-relaxed" style={{ color: "var(--stone)", opacity: 0.8 }}>
                    {panel.text}
                  </p>
                  <ul className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-x-5 gap-y-2">
                    {panel.highlights.map((highlight) => (
                      <li className="flex items-start gap-2" key={highlight}>
                        <span className="shrink-0 rounded-full" style={{ width: 4, height: 4, marginTop: "0.4em", background: "var(--patina-light)" }} />
                        <span className="text-[10px] tracking-wider uppercase font-light leading-snug" style={{ color: "var(--stone)", opacity: 0.85 }}>
                          {highlight}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="guest" className="py-12 lg:py-24 px-6 lg:px-12" style={{ background: "var(--dark)" }}>
        <div className="max-w-7xl mx-auto">
          <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-16 md:mb-20">
              <p className="text-xs md:text-sm tracking-[0.3em] uppercase mb-4 font-medium" style={{ color: "#b8977e" }}>
                Guest Experiences
              </p>
              <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-light mb-6" style={{ color: "var(--stone-light)" }}>
                What — <em style={{ color: "var(--patina-light)" }}>Our Guests Say</em>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              {testimonials.map((testimonial, index) => (
                <div
                  className={`group reveal reveal-delay-${index + 1} flex flex-col p-8 transition-all duration-500 ease-out hover:-translate-y-1`}
                  style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(184,149,107,0.18)" }}
                  key={testimonial.author}
                >
                  <div className="flex gap-1 mb-6" aria-hidden="true">
                    {Array.from({ length: 5 }).map((_, star) => (
                      <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20" style={{ color: "var(--gold)" }} key={star}>
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <blockquote className="flex-1 mb-8">
                    <p className="font-display text-sm leading-relaxed font-light italic" style={{ color: "var(--stone)", opacity: 0.85 }}>
                      “{testimonial.quote}”
                    </p>
                  </blockquote>
                  <div className="pt-5" style={{ borderTop: "1px solid rgba(184,149,107,0.15)" }}>
                    <p className="text-xs tracking-wider uppercase font-light" style={{ color: "var(--stone-light)" }}>
                      {testimonial.author}
                    </p>
                    <p className="text-xs tracking-wider uppercase mt-1 font-light" style={{ color: "var(--patina)", opacity: 0.8 }}>
                      {testimonial.role} · {testimonial.property}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="py-32 lg:py-40 px-6 lg:px-12" style={{ background: "var(--ink)" }}>
        <div className="max-w-3xl mx-auto text-center reveal">
          <p className="text-xs tracking-widest uppercase mb-6" style={{ color: "var(--patina)" }} data-i18n="contact_eyebrow">
            Contact
          </p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-light mb-8" style={{ color: "var(--stone-light)" }} data-i18n="contact_title">
            Bookings & <em style={{ color: "var(--patina-light)" }}>Enquiries</em>
          </h2>
          <div className="w-16 h-px mx-auto mb-10" style={{ background: "var(--patina)" }} />
          <p className="text-base lg:text-lg font-light leading-relaxed mb-10 max-w-xl mx-auto" style={{ color: "var(--stone)", opacity: 0.7 }} data-i18n="contact_text">
            For bookings, availability enquiries, or information about weddings and private events, contact us directly.
          </p>
          <a href="mailto:case.dei.nobili@vongriesheim.com" className="inline-block font-display text-xl md:text-2xl font-light hover:underline mb-4" style={{ color: "var(--stone-light)" }}>
            case.dei.nobili@vongriesheim.com
          </a>
          <p className="text-sm font-light mb-4">
            <a href="tel:+34616969596" className="hover:underline" style={{ color: "var(--stone)", opacity: 0.7 }}>
              Curator: +34 616 969 596
            </a>
          </p>
          <p className="text-sm font-light mb-4">
            <a href="tel:+385996551938" className="hover:underline" style={{ color: "var(--stone)", opacity: 0.7 }}>
              Concierge: +385 996 551 938
            </a>
          </p>
          <p className="text-xs tracking-widest uppercase mt-2" style={{ color: "var(--patina)", opacity: 0.6 }} data-i18n="contact_note">
            Korčula, Croatia
          </p>
        </div>
      </section>
    </PageShell>
  );
}

