import type { Metadata } from "next";
import { AdminLogin } from "@/components/AdminLogin";
import { PageShell } from "@/components/PageShell";
import { isAdminAuthorized } from "@/lib/admin";
import { hasDatabase } from "@/lib/db";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "System Tools | Case dei Nobili",
  robots: "noindex,nofollow,noarchive",
};

export default async function SystemToolsPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const params = await searchParams;
  const authorized = await isAdminAuthorized();
  const error = params.error === "1";

  if (!authorized) {
    return (
      <PageShell>
        <AdminLogin next="/admin/system-tools" error={error} />
      </PageShell>
    );
  }

  return (
    <PageShell>
      <div className="pt-32 pb-24 px-6 lg:px-12" style={{ background: "var(--stone-light)" }}>
        <div className="max-w-5xl mx-auto">
          <div className="flex items-start justify-between gap-6 mb-10">
            <div>
              <p className="text-xs tracking-widest uppercase mb-4" style={{ color: "var(--patina)" }}>
                Admin
              </p>
              <h1 className="font-display text-4xl font-light" style={{ color: "var(--ink)" }}>
                System tools
              </h1>
            </div>
            <form action="/api/admin/logout?next=/admin/system-tools" method="POST">
              <button className="text-xs tracking-widest uppercase px-4 py-2 border" style={{ color: "var(--ink)", borderColor: "rgba(184,149,107,0.3)" }}>
                Logout
              </button>
            </form>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {[
              ["Runtime", "Next.js on Vercel serverless functions"],
              ["Database", hasDatabase() ? "DATABASE_URL configured" : "DATABASE_URL missing"],
              ["Mail", process.env.SMTP_HOST ? "SMTP configured" : "SMTP missing"],
              ["Cache", "Vercel build/runtime cache"],
            ].map(([label, value]) => (
              <div className="p-6 border" style={{ borderColor: "rgba(184,149,107,0.2)", background: "rgba(255,255,255,0.65)" }} key={label}>
                <p className="text-xs tracking-widest uppercase mb-2" style={{ color: "var(--patina)" }}>
                  {label}
                </p>
                <p style={{ color: "var(--ink-soft)" }}>{value}</p>
              </div>
            ))}
          </div>

          <p className="mt-8 text-sm leading-relaxed" style={{ color: "var(--ink-soft)" }}>
            Laravel Artisan commands do not exist in the Next.js/Vercel runtime. The equivalent operational tasks are handled by Vercel deployments, Postgres schema
            scripts, and environment variables.
          </p>
        </div>
      </div>
    </PageShell>
  );
}

