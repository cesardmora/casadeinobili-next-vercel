export function AdminLogin({
  next,
  error,
}: {
  next: string;
  error?: boolean;
}) {
  return (
    <div className="pt-32 pb-24 px-6 lg:px-12" style={{ background: "var(--stone-light)", minHeight: "70vh" }}>
      <div className="max-w-md mx-auto">
        <p className="text-xs tracking-widest uppercase mb-6" style={{ color: "var(--patina)" }}>
          Admin
        </p>
        <h1 className="font-display text-4xl font-light mb-8" style={{ color: "var(--ink)" }}>
          Access required
        </h1>
        {error ? (
          <p className="text-sm mb-4" style={{ color: "#9f1239" }}>
            Clave incorrecta.
          </p>
        ) : null}
        <form action={`/api/admin/login?next=${encodeURIComponent(next)}`} method="POST" className="space-y-4">
          <input
            type="password"
            name="access_key"
            placeholder="Access key"
            className="w-full px-5 py-4 border"
            style={{ borderColor: "rgba(184,149,107,0.3)", color: "var(--ink)" }}
            required
          />
          <button type="submit" className="btn-editorial">
            Enter
          </button>
        </form>
      </div>
    </div>
  );
}

