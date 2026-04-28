import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Terms & Conditions | Case dei Nobili",
  description: "Terms and conditions for Case dei Nobili — a private collection of historic residences in Korčula.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms & Conditions">
      <p>The use of this website and the booking of our properties are subject to the following terms and conditions.</p>
      <h2 className="font-display text-2xl font-light" style={{ color: "var(--ink)" }}>
        Bookings
      </h2>
      <p>Bookings are confirmed upon payment of the agreed deposit. Case dei Nobili reserves the right to reject bookings that do not meet our guest profile requirements.</p>
      <h2 className="font-display text-2xl font-light" style={{ color: "var(--ink)" }}>
        Cancellations
      </h2>
      <p>Cancellation terms are specified in the individual contract for each property. As a general rule, cancellations with more than 60 days&apos; notice will receive a 50% refund of the deposit.</p>
      <h2 className="font-display text-2xl font-light" style={{ color: "var(--ink)" }}>
        Property Use
      </h2>
      <p>Guests agree to treat the properties with the respect due to their historical and heritage value. Any damage will be the responsibility of the guest.</p>
      <h2 className="font-display text-2xl font-light" style={{ color: "var(--ink)" }}>
        Contact
      </h2>
      <p>
        For any questions regarding these terms, please contact us at{" "}
        <a href="mailto:info@casadeinobili.com" style={{ color: "var(--patina)" }}>
          info@casadeinobili.com
        </a>
        .
      </p>
    </LegalPage>
  );
}

