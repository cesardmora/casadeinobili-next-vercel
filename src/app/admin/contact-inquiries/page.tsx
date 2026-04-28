import type { Metadata } from "next";
import { AdminLogin } from "@/components/AdminLogin";
import { PageShell } from "@/components/PageShell";
import { isAdminAuthorized } from "@/lib/admin";
import { hasDatabase, query } from "@/lib/db";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Contact Inquiries | Case dei Nobili",
  robots: "noindex,nofollow,noarchive",
};

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

type Inquiry = {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  property_id: number | null;
  property_name: string | null;
  arrival_date: string | null;
  departure_date: string | null;
  guests: number | null;
  message: string;
  inquiry_type: string;
  status: string;
  created_at: string;
};

function param(params: Record<string, string | string[] | undefined>, key: string) {
  const value = params[key];
  return Array.isArray(value) ? value[0] || "" : value || "";
}

export default async function ContactInquiriesPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const authorized = await isAdminAuthorized();

  if (!authorized) {
    return (
      <PageShell>
        <AdminLogin next="/admin/contact-inquiries" error={param(params, "error") === "1"} />
      </PageShell>
    );
  }

  if (!hasDatabase()) {
    return (
      <PageShell>
        <div className="pt-32 pb-24 px-6 lg:px-12" style={{ background: "var(--stone-light)" }}>
          <div className="max-w-4xl mx-auto">
            <h1 className="font-display text-4xl font-light mb-6" style={{ color: "var(--ink)" }}>
              Contact inquiries
            </h1>
            <p style={{ color: "var(--ink-soft)" }}>DATABASE_URL is not configured. Add a Postgres database in Vercel and run the schema/seed scripts.</p>
          </div>
        </div>
      </PageShell>
    );
  }

  const status = param(params, "status");
  const name = param(params, "name");
  const email = param(params, "email");
  const propertyId = param(params, "property_id");
  const page = Math.max(1, Number(param(params, "page") || 1));
  const offset = (page - 1) * 12;
  const clauses: string[] = [];
  const values: unknown[] = [];

  if (status) {
    values.push(status);
    clauses.push(`ci.status = $${values.length}`);
  }
  if (name) {
    values.push(`%${name}%`);
    clauses.push(`ci.name ilike $${values.length}`);
  }
  if (email) {
    values.push(`%${email}%`);
    clauses.push(`ci.email ilike $${values.length}`);
  }
  if (propertyId) {
    values.push(Number(propertyId));
    clauses.push(`ci.property_id = $${values.length}`);
  }

  const where = clauses.length ? `where ${clauses.join(" and ")}` : "";
  const stats = await query<{ status: string; count: string }>("select status, count(*) from contact_inquiries group by status");
  const totalResult = await query<{ count: string }>(`select count(*) from contact_inquiries ci ${where}`, values);
  const propertiesResult = await query<{ id: number; name: string }>("select id, name from properties order by name");
  const rows = await query<Inquiry>(
    `select ci.*, p.name as property_name
     from contact_inquiries ci
     left join properties p on p.id = ci.property_id
     ${where}
     order by ci.created_at desc, ci.id desc
     limit 12 offset $${values.length + 1}`,
    [...values, offset],
  );

  const counts = Object.fromEntries(stats.rows.map((row) => [row.status, Number(row.count)]));
  const total = Number(totalResult.rows[0]?.count || 0);

  return (
    <PageShell>
      <div className="pt-32 pb-24 px-6 lg:px-12" style={{ background: "var(--stone-light)" }}>
        <div className="max-w-7xl mx-auto">
          <div className="flex items-start justify-between gap-6 mb-10">
            <div>
              <p className="text-xs tracking-widest uppercase mb-4" style={{ color: "var(--patina)" }}>
                Admin
              </p>
              <h1 className="font-display text-4xl font-light" style={{ color: "var(--ink)" }}>
                Contact inquiries
              </h1>
            </div>
            <form action="/api/admin/logout?next=/admin/contact-inquiries" method="POST">
              <button className="text-xs tracking-widest uppercase px-4 py-2 border" style={{ color: "var(--ink)", borderColor: "rgba(184,149,107,0.3)" }}>
                Logout
              </button>
            </form>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {[
              ["Total", total],
              ["Pending", counts.pending || 0],
              ["Replied", counts.replied || 0],
              ["Closed", counts.closed || 0],
            ].map(([label, value]) => (
              <div className="p-5 border" style={{ borderColor: "rgba(184,149,107,0.2)", background: "rgba(255,255,255,0.6)" }} key={label}>
                <p className="text-xs tracking-widest uppercase mb-2" style={{ color: "var(--patina)" }}>
                  {label}
                </p>
                <p className="font-display text-3xl" style={{ color: "var(--ink)" }}>
                  {value}
                </p>
              </div>
            ))}
          </div>

          <form className="grid md:grid-cols-5 gap-3 mb-8">
            <select name="status" defaultValue={status} className="px-4 py-3 border">
              <option value="">All statuses</option>
              <option value="pending">Pending</option>
              <option value="replied">Replied</option>
              <option value="closed">Closed</option>
            </select>
            <input name="name" defaultValue={name} placeholder="Name" className="px-4 py-3 border" />
            <input name="email" defaultValue={email} placeholder="Email" className="px-4 py-3 border" />
            <select name="property_id" defaultValue={propertyId} className="px-4 py-3 border">
              <option value="">All properties</option>
              {propertiesResult.rows.map((property) => (
                <option key={property.id} value={property.id}>
                  {property.name}
                </option>
              ))}
            </select>
            <button className="btn-editorial">Filter</button>
          </form>

          <div className="space-y-4">
            {rows.rows.map((inquiry) => (
              <article id={`inquiry-${inquiry.id}`} className="p-6 border" style={{ borderColor: "rgba(184,149,107,0.2)", background: "rgba(255,255,255,0.75)" }} key={inquiry.id}>
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
                  <div>
                    <h2 className="font-display text-2xl font-light" style={{ color: "var(--ink)" }}>
                      {inquiry.name}
                    </h2>
                    <p className="text-sm" style={{ color: "var(--ink-soft)" }}>
                      {inquiry.email} {inquiry.phone ? `· ${inquiry.phone}` : ""}
                    </p>
                    <p className="text-xs tracking-widest uppercase mt-2" style={{ color: "var(--patina)" }}>
                      {inquiry.property_name || "No property"} · {inquiry.inquiry_type} · {new Date(inquiry.created_at).toLocaleDateString("en-GB")}
                    </p>
                  </div>
                  <form action={`/api/admin/contact-inquiries/${inquiry.id}/status`} method="POST" className="flex gap-2">
                    <select name="status" defaultValue={inquiry.status} className="px-3 py-2 border">
                      <option value="pending">Pending</option>
                      <option value="replied">Replied</option>
                      <option value="closed">Closed</option>
                    </select>
                    <button className="text-xs tracking-widest uppercase px-4 py-2 border" style={{ color: "var(--ink)", borderColor: "rgba(184,149,107,0.3)" }}>
                      Save
                    </button>
                  </form>
                </div>
                <p className="text-sm leading-relaxed whitespace-pre-wrap" style={{ color: "var(--ink-soft)" }}>
                  {inquiry.message}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </PageShell>
  );
}

