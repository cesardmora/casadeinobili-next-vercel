import nodemailer from "nodemailer";
import { ContactPayload } from "@/lib/validation";

function canSendMail() {
  return Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS);
}

function transporter() {
  if (!canSendMail()) return null;

  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: process.env.SMTP_SECURE === "true",
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
}

export async function sendContactEmails(inquiry: ContactPayload) {
  const transport = transporter();
  if (!transport) return;

  const from = process.env.MAIL_FROM || process.env.SMTP_USER;
  const adminEmail = process.env.ADMIN_EMAIL || "gytiming@gmail.com";

  await transport.sendMail({
    from,
    to: adminEmail,
    replyTo: inquiry.email,
    subject: `New Case dei Nobili enquiry from ${inquiry.name}`,
    text: [
      `Name: ${inquiry.name}`,
      `Email: ${inquiry.email}`,
      `Phone: ${inquiry.phone || "-"}`,
      `Property ID: ${inquiry.propertyId || "-"}`,
      `Arrival: ${inquiry.arrivalDate || "-"}`,
      `Departure: ${inquiry.departureDate || "-"}`,
      `Guests: ${inquiry.guests || "-"}`,
      `Type: ${inquiry.inquiryType}`,
      "",
      inquiry.message,
    ].join("\n"),
  });

  await transport.sendMail({
    from,
    to: inquiry.email,
    subject: "Thank you for contacting Case dei Nobili",
    text: `Dear ${inquiry.name},\n\nWe have received your enquiry. We will contact you in less than 48 hours.\n\nCase dei Nobili`,
  });
}

