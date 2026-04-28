import { assetPath, guestSummary, Property } from "@/lib/properties";
import { ResponsiveImage } from "@/components/ResponsiveImage";

export function PropertyCard({
  property,
  delay = 1,
}: {
  property: Property;
  delay?: number;
}) {
  if (property.isComingSoon) {
    return (
      <div className="property-card h-96 lg:h-[500px] reveal reveal-delay-4" style={{ background: "var(--adriatic-deep)" }}>
        <div className="absolute inset-0 z-10 flex flex-col justify-center items-center text-center p-8">
          <span className="text-xs tracking-widest uppercase mb-6" style={{ color: "var(--patina)" }}>
            Coming Soon
          </span>
          <h3 className="font-display text-3xl lg:text-4xl font-light mb-4" style={{ color: "var(--stone-light)" }}>
            {property.name}
          </h3>
          <div className="w-12 h-px mb-4" style={{ background: "var(--patina)" }} />
          <p className="text-sm font-light max-w-xs" style={{ color: "var(--stone)", opacity: 0.6 }}>
            {property.description}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={`property-card h-96 lg:h-[500px] reveal reveal-delay-${delay} relative overflow-hidden group cursor-pointer`}>
      {property.imageUrl ? (
        <ResponsiveImage
          src={assetPath(property.imageUrl)}
          alt={property.name}
          className="property-image absolute inset-0 w-full h-full object-cover"
          sizes="(min-width: 1024px) 50vw, 100vw"
          widths={[480, 768, 1200, 1600]}
        />
      ) : null}

      <div className="absolute inset-0 z-10 flex flex-col justify-end p-8 lg:p-10">
        {property.century ? (
          <span className="century-badge mb-4 w-fit">
            <span>{property.century}</span>
          </span>
        ) : null}

        <h3 className="property-title font-display text-3xl lg:text-4xl font-light mb-2" style={{ color: "var(--stone-light)" }}>
          {property.name}
        </h3>
        <div className="property-line mb-4" />

        {property.tagline ? (
          <p className="text-sm font-light mb-4 max-w-xs" style={{ color: "var(--stone)", opacity: 0.8 }}>
            {property.tagline}
          </p>
        ) : null}

        {property.guests || property.bedrooms ? (
          <p className="text-xs tracking-widest uppercase mb-4" style={{ color: "var(--patina-light)" }}>
            {guestSummary(property)}
          </p>
        ) : null}

        <div className="flex gap-3 flex-wrap">
          <a
            href={`/properties/${property.slug}`}
            className="text-xs tracking-widest uppercase px-4 py-2 border"
            style={{ borderColor: "rgba(245,242,237,0.4)", color: "var(--stone-light)" }}
          >
            View property →
          </a>

          {property.airbnbUrl ? (
            <a
              href={`mailto:info@vongriesheim.com?subject=Booking%20Request%20${encodeURIComponent(property.name)}&body=Hello%2C%20I%27m%20requesting%20dates%20for%20a%20reservation%2C%20and%20the%20number%20of%20people%20is%20...`}
              target="_blank"
              rel="noopener"
              className="text-xs tracking-widest uppercase px-4 py-2"
              style={{ background: "var(--patina)", color: "var(--stone-light)" }}
            >
              Booking Request →
            </a>
          ) : null}
        </div>
      </div>
    </div>
  );
}

