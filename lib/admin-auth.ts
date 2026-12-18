import { NextResponse, type NextRequest } from "next/server";

/** Override this in production with the ADMIN_PASSWORD environment variable. */
const DEFAULT_PASSWORD = "zain-vet-2026";

export function getAdminPassword() {
  return process.env.ADMIN_PASSWORD || DEFAULT_PASSWORD;
}

export function isAdminRequest(request: NextRequest) {
  return request.headers.get("x-admin-password") === getAdminPassword();
}

export function unauthorizedResponse() {
  return NextResponse.json({ error: "Invalid admin password" }, { status: 401 });
}
