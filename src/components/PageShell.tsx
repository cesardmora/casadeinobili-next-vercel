import { Footer } from "@/components/Footer";
import { Navigation } from "@/components/Navigation";

export function PageShell({
  children,
  home = false,
}: {
  children: React.ReactNode;
  home?: boolean;
}) {
  return (
    <>
      <div className="grain" aria-hidden="true" />
      <Navigation home={home} />
      <main>{children}</main>
      <Footer />
    </>
  );
}

