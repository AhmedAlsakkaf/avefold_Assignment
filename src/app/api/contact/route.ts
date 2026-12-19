import { site } from "@/lib/content";
import { rateLimit } from "@/lib/rate-limit";

type Fields = { name: string; email: string; company: string; message: string };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function clean(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

function fail(status: number, message: string, errors?: Partial<Record<keyof Fields, string>>) {
  return Response.json({ ok: false, message, errors }, { status });
}

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (!rateLimit(`contact:${ip}`, 5, 10 * 60_000)) {
    return fail(429, `Too many messages in a short time. Please try again later, or email ${site.email}.`);
  }

  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body) return fail(400, "Couldn’t read the form. Please try again.");

  // Honeypot: real people never fill the hidden field. Pretend it worked.
  if (clean(body.website, 200)) return Response.json({ ok: true });

  const fields: Fields = {
    name: clean(body.name, 100),
    email: clean(body.email, 160),
    company: clean(body.company, 120),
    message: clean(body.message, 4000),
  };

  const errors: Partial<Record<keyof Fields, string>> = {};
  if (!fields.name) errors.name = "Please add your name.";
  if (!EMAIL.test(fields.email)) errors.email = "Please enter a valid email address.";
  if (fields.message.length < 10) errors.message = "A little more detail, please (10+ characters).";
  if (Object.keys(errors).length) return fail(422, "Please check the highlighted fields.", errors);

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    // No email service yet: accept the message so the form still feels complete.
    console.warn("[contact] RESEND_API_KEY is not set; message was not delivered.");
    return Response.json({ ok: true });
  }

  const to = process.env.CONTACT_TO_EMAIL || site.email;
  const from = process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>";
  const subject = `New message from ${fields.name}${fields.company ? ` (${fields.company})` : ""}`;

  const text = [`Name: ${fields.name}`, `Email: ${fields.email}`, fields.company && `Company: ${fields.company}`, "", fields.message]
    .filter((line) => line !== "")
    .join("\n");

  const html = `<div style="font-family:-apple-system,Segoe UI,Inter,sans-serif;font-size:15px;line-height:1.6;color:#111">
  <p style="margin:0 0 16px;color:#73736e">New message from your portfolio</p>
  <p style="margin:0"><strong>${escapeHtml(fields.name)}</strong>${fields.company ? ` · ${escapeHtml(fields.company)}` : ""}</p>
  <p style="margin:0 0 20px"><a href="mailto:${escapeHtml(fields.email)}">${escapeHtml(fields.email)}</a></p>
  <p style="margin:0;white-space:pre-wrap">${escapeHtml(fields.message)}</p>
</div>`;

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from, to: [to], reply_to: fields.email, subject, text, html }),
  }).catch(() => null);

  if (!response || !response.ok) {
    if (response) console.error("Resend error", response.status, await response.text().catch(() => ""));
    return fail(502, `Couldn’t send right now. Please try again, or email me at ${site.email}.`);
  }

  return Response.json({ ok: true });
}
