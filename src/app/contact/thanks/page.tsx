import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";

export const metadata: Metadata = {
  title: "Thank you | Case dei Nobili",
  description: "Thank you for contacting Case dei Nobili.",
  robots: "noindex,follow",
};

export default function ContactThanksPage() {
  return (
    <PageShell>
      <section className="hero-section">
        <div className="hero-bg" />
        <div className="hero-overlay" />
        <div className="hero-pattern" aria-hidden="true" />
        <div className="relative z-10 h-full flex flex-col justify-center px-6 lg:px-12">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-xs tracking-widest uppercase mb-6" style={{ color: "var(--patina)" }}>
              Thank you
            </p>
            <h1 className="font-display text-5xl md:text-7xl font-light leading-tight mb-8" style={{ color: "var(--stone-light)" }}>
              We have received your enquiry
            </h1>
            <p className="text-lg font-light leading-relaxed" style={{ color: "var(--stone)", opacity: 0.8 }}>
              We will contact you in less than 48 hours.
            </p>
            <a href="/" className="btn-editorial inline-block mt-10">
              Back to home
            </a>
          </div>
        </div>
      </section>
    </PageShell>
  );
}

