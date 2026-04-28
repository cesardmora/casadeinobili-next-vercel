import { cookies } from "next/headers";

export const adminCookieName = "contact_inquiries_access_granted";

export function adminSecret() {
  return process.env.ADMIN_KEY || process.env.CONTACT_INQUIRIES_KEY || "";
}

export async function isAdminAuthorized() {
  const cookieStore = await cookies();
  return cookieStore.get(adminCookieName)?.value === "true";
}

