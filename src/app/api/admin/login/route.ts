import { NextRequest, NextResponse } from "next/server";
import { adminCookieName, adminSecret } from "@/lib/admin";

export async function POST(request: NextRequest) {
  const formData = await request.formData();
  const accessKey = String(formData.get("access_key") || "");
  const next = request.nextUrl.searchParams.get("next") || "/admin/contact-inquiries";
  const secret = adminSecret();

  if (!secret || accessKey !== secret) {
    return NextResponse.redirect(new URL(`${next}?error=1`, request.url), 303);
  }

  const response = NextResponse.redirect(new URL(next, request.url), 303);
  response.cookies.set(adminCookieName, "true", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
  });

  return response;
}

