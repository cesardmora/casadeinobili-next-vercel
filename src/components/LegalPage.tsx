import { PageShell } from "@/components/PageShell";

export function LegalPage({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <PageShell>
      <div className="pt-32 pb-24 px-6 lg:px-12" style={{ background: "var(--stone-light)" }}>
        <div className="max-w-3xl mx-auto">
          <p className="text-xs tracking-widest uppercase mb-6" style={{ color: "var(--patina)" }}>
            Legal
          </p>
          <h1 className="font-display text-4xl md:text-5xl font-light mb-12" style={{ color: "var(--ink)" }}>
            {title}
          </h1>
          <div className="prose prose-lg font-light space-y-8" style={{ color: "var(--ink-soft)" }}>
            {children}
          </div>
          <div className="mt-16">
            <a href="/" className="text-xs tracking-widest uppercase hover:underline" style={{ color: "var(--patina)" }}>
              ← Back to home
            </a>
          </div>
        </div>
      </div>
    </PageShell>
  );
}

