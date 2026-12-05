import { NextResponse, type NextRequest } from "next/server";
import nodemailer from "nodemailer";
import { isValidPhoneNumber } from "libphonenumber-js";
import { DEFAULT_COUNTRY } from "@/content/booking";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Project enquiries from the website's contact form, emailed to the business mailbox over SMTP.
 *
 * Env (set in Netlify → Site configuration → Environment variables, never in code):
 *   SMTP_HOST, SMTP_PORT (465), SMTP_USER (mailbox), SMTP_PASS, ENQUIRY_TO (where enquiries go; defaults to SMTP_USER)
 *
 * Returns 200 only when the mail server accepted the message, so the form never shows a false success.
 * In development without SMTP settings, the email is printed to the terminal instead of being sent.
 */

const FIELDS = ["name", "phone", "email", "service", "package", "timeline", "client", "message", "consent"] as const;
const LIMITS: Record<(typeof FIELDS)[number], number> = { name: 80, phone: 20, email: 120, service: 120, package: 80, timeline: 40, client: 40, message: 1000, consent: 5 };

// Best-effort per-IP rate limit (per server instance): 5 requests per 10 minutes.
const WINDOW_MS = 10 * 60 * 1000, MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) for (const [k, v] of hits) if (now - v[v.length - 1]! > WINDOW_MS) hits.delete(k);
  return recent.length > MAX_PER_WINDOW;
}

const oneLine = (s: string) => s.replace(/[\r\n\t]+/g, " ").trim();

/** True when the request's Origin is this site. A missing or malformed Origin is never same-origin. */
function isSameOrigin(h: Headers) {
  const origin = h.get("origin");
  const host = h.get("x-forwarded-host") ?? h.get("host");
  if (!origin || !host) return false;
  try { return new URL(origin).host === host; } catch { return false; }
}

/** Netlify sets x-nf-client-connection-ip to the visitor's real address. */
function clientIp(h: Headers) {
  const ip = h.get("x-nf-client-connection-ip") ?? h.get("x-real-ip") ?? h.get("x-forwarded-for")?.split(",").pop();
  return ip?.trim() || "unknown";
}

function transport() {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;
  if (SMTP_HOST && SMTP_USER && SMTP_PASS) {
    const port = Number(SMTP_PORT ?? 465);
    return nodemailer.createTransport({ host: SMTP_HOST, port, secure: port === 465, auth: { user: SMTP_USER, pass: SMTP_PASS } });
  }
  // Development only: print the email instead of sending it.
  if (process.env.NODE_ENV !== "production") return nodemailer.createTransport({ jsonTransport: true });
  return null;
}

export async function POST(req: NextRequest) {
  if (!isSameOrigin(req.headers)) return NextResponse.json({ ok: false }, { status: 403 });
  if (limited(clientIp(req.headers))) return NextResponse.json({ ok: false, error: "Too many requests. Please try again later or WhatsApp us." }, { status: 429 });

  let form: URLSearchParams;
  try { form = new URLSearchParams(await req.text()); } catch { return NextResponse.json({ ok: false }, { status: 400 }); }
  if (form.get("bot-field")) return NextResponse.json({ ok: true }); // honeypot: pretend success, send nothing

  const v = Object.fromEntries(FIELDS.map((k) => [k, (form.get(k) ?? "").slice(0, LIMITS[k])])) as Record<(typeof FIELDS)[number], string>;
  const phone = v.phone.replace(/[\s-]/g, "");
  if (v.name.trim().length < 2 || !phone || !isValidPhoneNumber(phone, DEFAULT_COUNTRY) || v.consent !== "Yes") {
    return NextResponse.json({ ok: false, error: "Please check the form." }, { status: 400 });
  }
  const email = oneLine(v.email);
  const replyTo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? email : undefined;

  const t = transport();
  const to = process.env.ENQUIRY_TO ?? process.env.SMTP_USER;
  if (!t || (!to && process.env.NODE_ENV === "production")) {
    console.error("enquiry: email is not configured (SMTP_HOST / SMTP_USER / SMTP_PASS / ENQUIRY_TO)");
    return NextResponse.json({ ok: false, error: "Online enquiries are temporarily unavailable." }, { status: 503 });
  }

  const text = [
    "New project enquiry from the website",
    "",
    `Name:      ${oneLine(v.name)}`,
    `Phone:     ${oneLine(v.phone)}`,
    `Email:     ${email || "—"}`,
    `Service:   ${oneLine(v.service) || "—"}`,
    `Package:   ${oneLine(v.package) || "—"}`,
    `Timeline:  ${oneLine(v.timeline) || "—"}`,
    `Type:      ${oneLine(v.client) || "—"}`,
    `Message:   ${v.message.trim() || "—"}`,
    `Consent to be contacted: Yes`,
    "",
    `Received: ${new Date().toISOString()}`,
  ].join("\n");

  try {
    const info = await t.sendMail({
      from: { name: "Website enquiries", address: process.env.SMTP_USER ?? "website@localhost" },
      to: to ?? "dev@localhost",
      replyTo,
      subject: oneLine(`Project enquiry: ${v.name} — ${v.service}`).slice(0, 150),
      text,
    });
    if (process.env.NODE_ENV !== "production" && !process.env.SMTP_HOST) console.log("enquiry (dev, not sent):\n" + text, info.messageId);
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("enquiry: sending failed", (e as Error).message);
    return NextResponse.json({ ok: false, error: "We couldn't send your enquiry." }, { status: 502 });
  }
}
