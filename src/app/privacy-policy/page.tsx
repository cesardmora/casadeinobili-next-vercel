import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy | Case dei Nobili",
  description: "Privacy policy for Case dei Nobili — a private collection of historic residences in Korčula.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPage title="Privacy Policy">
      <p>This website is operated by von Griesheim S.L.</p>
      <h2 className="font-display text-2xl font-light" style={{ color: "var(--ink)" }}>
        We respect your privacy.
      </h2>
      <p>
        This website does not use cookies, tracking technologies, or analytics tools. No personal data is automatically collected when you visit this website.
        Personal information will only be processed if you voluntarily provide it to us, for example by contacting us via email.
      </p>
      <h2 className="font-display text-2xl font-light" style={{ color: "var(--ink)" }}>
        Any information you provide
      </h2>
      <p>will be used solely to respond to your inquiry and will not be shared with third parties unless required by law.</p>
      <h2 className="font-display text-2xl font-light" style={{ color: "var(--ink)" }}>
        Your rights
      </h2>
      <p>
        If you have any questions regarding privacy, please contact:{" "}
        <a href="mailto:info@casadeinobili.com" style={{ color: "var(--patina)" }}>
          georg@vonGriesheim.com
        </a>
        .
      </p>
    </LegalPage>
  );
}

