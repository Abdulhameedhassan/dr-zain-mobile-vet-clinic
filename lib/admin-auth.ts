import { NextResponse, type NextRequest } from "next/server";

/** No default password is stored in the source code. Set ADMIN_PASSWORD on the host. */
export function getAdminPassword() {
  return process.env.ADMIN_PASSWORD?.trim() || "";
}

export function isAdminRequest(request: NextRequest) {
  const expected = getAdminPassword();
  if (!expected) return false;
  return request.headers.get("x-admin-password") === expected;
}

export function unauthorizedResponse() {
  const configured = Boolean(getAdminPassword());
  return NextResponse.json(
    { error: configured ? "Invalid admin password" : "Admin access is not configured" },
    { status: 401 }
  );
}
