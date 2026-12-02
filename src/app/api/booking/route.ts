import { NextResponse } from "next/server";
import { sendBookingRequest } from "@/lib/email";

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_body" }, { status: 400 });
  }

  const organization = String(body.organization ?? "").trim();
  const contactName = String(body.contactName ?? "").trim();
  const email = String(body.email ?? "").trim();
  const show = String(body.show ?? "").trim();

  if (!organization || !contactName || !email || !show) {
    return NextResponse.json({ ok: false, error: "missing_fields" }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ ok: false, error: "invalid_email" }, { status: 400 });
  }

  const result = await sendBookingRequest({
    organization,
    contactName,
    email,
    location: body.location ? String(body.location) : undefined,
    dates: body.dates ? String(body.dates) : undefined,
    show,
    details: body.details ? String(body.details) : undefined,
  });

  if (!result.ok) {
    return NextResponse.json({ ok: false, error: result.error }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
