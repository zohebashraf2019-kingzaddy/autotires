import { contactSchema } from "@/lib/schema";
import { allowed, fail, fieldErrors, looksAutomated, mailConfig, sameOrigin, sendMail } from "@/lib/server/forms";

export const runtime = "nodejs";

export async function POST(req: Request) {
  if (!sameOrigin(req)) return fail("blocked", 403);
  if (Number(req.headers.get("content-length") ?? 0) > 50_000) return fail("invalid", 413);
  if (!(await allowed(req))) return fail("rate_limited", 429);
  const parsed = contactSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return fail("invalid", 422, fieldErrors(parsed.error.issues));
  const d = parsed.data;
  if (looksAutomated(d)) return fail("blocked", 400);
  const cfg = mailConfig();
  if (!cfg) return fail("not_configured", 503);
  const text = `Name: ${d.name}\nPhone: ${d.phone}\nEmail: ${d.email}\nService: ${d.service || "Not specified"}\nWebsite language: ${d.lang === "es" ? "Spanish" : "English"}\n\n${d.message}`;
  const ok = await sendMail(cfg, { subject: `Website message from ${d.name}`, text, replyTo: d.email });
  return ok ? Response.json({ ok: true }) : fail("send_failed", 502);
}
