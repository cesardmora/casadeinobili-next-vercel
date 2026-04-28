import { NextRequest, NextResponse } from "next/server";
import { query } from "@/lib/db";
import { sendContactEmails } from "@/lib/mail";
import { parseContactForm } from "@/lib/validation";

export async function POST(request: NextRequest) {
  const formData = await request.formData();
  const parsed = parseContactForm(formData);

  if (!parsed.data) {
    return NextResponse.json({ errors: parsed.errors }, { status: 422 });
  }

  try {
    await query(
      `insert into contact_inquiries
        (name, email, phone, property_id, arrival_date, departure_date, guests, message, inquiry_type, status, ip_address, created_at, updated_at)
       values
        ($1, $2, $3, $4, $5, $6, $7, $8, $9, 'pending', $10, now(), now())`,
      [
        parsed.data.name,
        parsed.data.email,
        parsed.data.phone,
        parsed.data.propertyId,
        parsed.data.arrivalDate,
        parsed.data.departureDate,
        parsed.data.guests,
        parsed.data.message,
        parsed.data.inquiryType,
        request.headers.get("x-forwarded-for") || request.headers.get("x-real-ip"),
      ],
    );

    await sendContactEmails(parsed.data);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Unable to save enquiry. Check DATABASE_URL and SMTP settings." }, { status: 500 });
  }

  return NextResponse.redirect(new URL("/contact/thanks", request.url), 303);
}

