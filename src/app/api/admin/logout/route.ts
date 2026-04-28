import { NextRequest, NextResponse } from "next/server";
import { adminCookieName } from "@/lib/admin";

export async function POST(request: NextRequest) {
  const next = request.nextUrl.searchParams.get("next") || "/admin/contact-inquiries";
  const response = NextResponse.redirect(new URL(next, request.url), 303);
  response.cookies.delete(adminCookieName);
  return response;
}

