import crypto from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";

export function getAdminPassword() {
  const pass = process.env.ADMIN_PASSWORD?.trim();
  return pass && pass.length > 0 ? pass : null;
}

export function isAdminRequest(request: NextRequest) {
  const expected = getAdminPassword();
  // If ADMIN_PASSWORD environment variable is not configured, admin access is strictly locked down.
  if (!expected) return false;

  const provided = request.headers.get("x-admin-password") || "";
  if (!provided) return false;

  const expectedBuffer = Buffer.from(expected);
  const providedBuffer = Buffer.from(provided);

  if (expectedBuffer.length !== providedBuffer.length) {
    return false;
  }

  try {
    return crypto.timingSafeEqual(expectedBuffer, providedBuffer);
  } catch {
    return false;
  }
}

export function unauthorizedResponse() {
  const configured = Boolean(getAdminPassword());
  return NextResponse.json(
    {
      error: configured
        ? "كلمة المرور غير صحيحة"
        : "لوحة التحكم غير متاحة لعدم إعداد كلمة المرور (ADMIN_PASSWORD)",
    },
    { status: 401, headers: { "Cache-Control": "no-store, max-age=0" } }
  );
}
