import { NextResponse } from "next/server";
import { validateEnquiry, type EnquiryInput } from "@/lib/validation";
import { site } from "@/lib/site";

export const runtime = "nodejs";

// Best-effort, per-instance rate limit (no database by design).
const hits = new Map<string, number[]>();
function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

const FALLBACK = `Our online form is temporarily unavailable. Please WhatsApp or call us on ${site.phone.display}.`;

export async function POST(req: Request) {
  let body: Partial<EnquiryInput> & { company?: string; startedAt?: number };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, message: "Invalid request." }, { status: 400 });
  }

  // Spam protection: honeypot field + minimum fill time.
  if (body.company || (typeof body.startedAt === "number" && Date.now() - body.startedAt < 3000)) {
    return NextResponse.json({ ok: true }); // silently accept bots
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json({ ok: false, message: "Too many submissions. Please try again later or contact us directly." }, { status: 429 });
  }

  if (body.type !== "contact" && body.type !== "booking") {
    return NextResponse.json({ ok: false, message: "Invalid request." }, { status: 400 });
  }

  const errors = validateEnquiry(body);
  if (Object.keys(errors).length) {
    return NextResponse.json({ ok: false, message: "Please correct the highlighted fields.", errors }, { status: 422 });
  }

  const { RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL } = process.env;
  if (!RESEND_API_KEY || !CONTACT_TO_EMAIL || !CONTACT_FROM_EMAIL) {
    console.error("Enquiry email not configured: set RESEND_API_KEY, CONTACT_TO_EMAIL and CONTACT_FROM_EMAIL.");
    return NextResponse.json({ ok: false, message: FALLBACK }, { status: 503 });
  }

  const isBooking = body.type === "booking";
  const rows: [string, string | undefined][] = isBooking
    ? [
        ["Name", body.name],
        ["Telephone", body.phone],
        ["Email", body.email],
        ["Patient", body.patientStatus],
        ["Preferred date", body.preferredDate],
        ["Preferred time", body.preferredTime],
        ["Notes", body.message],
      ]
    : [
        ["Name", body.name],
        ["Telephone", body.phone],
        ["Email", body.email],
        ["Subject", body.subject],
        ["Message", body.message],
      ];

  const subject = isBooking
    ? `Appointment request — ${body.name} (${body.preferredDate}, ${body.preferredTime})`
    : `Website enquiry — ${body.subject}`;

  const html = `
    <div style="font-family:Arial,sans-serif;color:#23262a;max-width:560px">
      <h2 style="color:#2b531e;margin:0 0 4px">${isBooking ? "New appointment request" : "New website enquiry"}</h2>
      <p style="color:#8f6d3a;margin:0 0 16px">${esc(site.name)}</p>
      <table style="border-collapse:collapse;width:100%">
        ${rows
          .filter(([, v]) => v && String(v).trim())
          .map(([k, v]) => `<tr><td style="padding:8px 12px 8px 0;color:#4a4f55;vertical-align:top;white-space:nowrap">${k}</td><td style="padding:8px 0;white-space:pre-wrap">${esc(String(v))}</td></tr>`)
          .join("")}
      </table>
      ${isBooking ? '<p style="margin-top:16px;color:#4a4f55">This is a request only. Please contact the patient to confirm or arrange a time.</p>' : ""}
    </div>`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: CONTACT_FROM_EMAIL,
        to: CONTACT_TO_EMAIL.split(",").map((s) => s.trim()),
        reply_to: body.email || undefined,
        subject,
        html,
      }),
    });
    if (!res.ok) {
      console.error("Resend error", res.status, await res.text());
      return NextResponse.json({ ok: false, message: FALLBACK }, { status: 502 });
    }
  } catch (err) {
    console.error("Email send failed", err);
    return NextResponse.json({ ok: false, message: FALLBACK }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
