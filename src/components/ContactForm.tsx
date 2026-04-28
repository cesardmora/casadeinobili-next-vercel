import { Property } from "@/lib/properties";

export function ContactForm({
  properties,
  inquiryType,
}: {
  properties: Property[];
  inquiryType?: "rental" | "wedding" | "dossier" | "other";
}) {
  return (
    <form action="/api/contact" method="POST" className="space-y-6" noValidate>
      {inquiryType ? <input type="hidden" name="inquiry_type" value={inquiryType} /> : null}

      <div className="grid sm:grid-cols-2 gap-4">
        <input
          type="text"
          name="name"
          placeholder="Your name *"
          required
          className="w-full px-6 py-4 text-sm font-light border focus:outline-none"
          style={{ background: "transparent", borderColor: "rgba(184,149,107,0.3)", color: "var(--stone-light)" }}
        />
        <input
          type="email"
          name="email"
          placeholder="Your email *"
          required
          className="w-full px-6 py-4 text-sm font-light border focus:outline-none"
          style={{ background: "transparent", borderColor: "rgba(184,149,107,0.3)", color: "var(--stone-light)" }}
        />
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <input
          type="tel"
          name="phone"
          placeholder="Phone"
          className="w-full px-6 py-4 text-sm font-light border focus:outline-none"
          style={{ background: "transparent", borderColor: "rgba(184,149,107,0.3)", color: "var(--stone-light)" }}
        />
        <select
          name="property_id"
          className="w-full px-6 py-4 text-sm font-light border focus:outline-none appearance-none"
          style={{ background: "var(--adriatic-deep)", borderColor: "rgba(184,149,107,0.3)", color: "var(--stone-light)" }}
        >
          <option value="">Property of interest</option>
          {properties
            .filter((property) => !property.isComingSoon)
            .map((property) => (
              <option key={property.id} value={property.id}>
                {property.name}
              </option>
            ))}
        </select>
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        <input
          type="date"
          name="arrival_date"
          className="w-full px-6 py-4 text-sm font-light border focus:outline-none"
          style={{ background: "transparent", borderColor: "rgba(184,149,107,0.3)", color: "var(--stone-light)", colorScheme: "dark" }}
        />
        <input
          type="date"
          name="departure_date"
          className="w-full px-6 py-4 text-sm font-light border focus:outline-none"
          style={{ background: "transparent", borderColor: "rgba(184,149,107,0.3)", color: "var(--stone-light)", colorScheme: "dark" }}
        />
        <input
          type="number"
          name="guests"
          placeholder="Number of guests"
          min="1"
          max="30"
          className="w-full px-6 py-4 text-sm font-light border focus:outline-none"
          style={{ background: "transparent", borderColor: "rgba(184,149,107,0.3)", color: "var(--stone-light)" }}
        />
      </div>

      <textarea
        name="message"
        rows={5}
        placeholder="Your message *"
        required
        className="w-full px-6 py-4 text-sm font-light border focus:outline-none resize-none"
        style={{ background: "transparent", borderColor: "rgba(184,149,107,0.3)", color: "var(--stone-light)" }}
      />

      <button type="submit" className="btn-editorial">
        Send Inquiry
      </button>
    </form>
  );
}

