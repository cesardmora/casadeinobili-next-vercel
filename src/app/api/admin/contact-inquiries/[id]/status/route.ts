import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthorized } from "@/lib/admin";
import { query } from "@/lib/db";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function POST(request: NextRequest, context: RouteContext) {
  if (!(await isAdminAuthorized())) {
    return NextResponse.json({ error: "Access denied." }, { status: 403 });
  }

  const { id } = await context.params;
  const formData = await request.formData();
  const status = String(formData.get("status") || "");

  if (!["pending", "replied", "closed"].includes(status)) {
    return NextResponse.json({ error: "Invalid status." }, { status: 422 });
  }

  await query("update contact_inquiries set status = $1, updated_at = now() where id = $2", [status, Number(id)]);
  return NextResponse.redirect(new URL(`/admin/contact-inquiries#inquiry-${id}`, request.url), 303);
}

