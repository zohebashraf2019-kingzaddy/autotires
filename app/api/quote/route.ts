import { quoteSchema, uploadRules } from "@/lib/schema";
import { allowed, fail, fieldErrors, imageType, looksAutomated, mailConfig, sameOrigin, sendMail } from "@/lib/server/forms";
import { services } from "@/content/services";

export const runtime = "nodejs";

export async function POST(req: Request) {
  if (!sameOrigin(req)) return fail("blocked", 403);
  if (Number(req.headers.get("content-length") ?? 0) > uploadRules.maxTotalBytes + 200_000) return fail("upload", 413);
  if (!(await allowed(req))) return fail("rate_limited", 429);

  let form: FormData;
  let raw: unknown;
  try {
    form = await req.formData();
    raw = JSON.parse(String(form.get("data") ?? ""));
  } catch {
    return fail("invalid", 400);
  }
  const parsed = quoteSchema.safeParse(raw);
  if (!parsed.success) return fail("invalid", 422, fieldErrors(parsed.error.issues));
  const d = parsed.data;
  if (looksAutomated(d)) return fail("blocked", 400);

  const files = form.getAll("photos").filter((f): f is File => f instanceof File && f.size > 0);
  if (files.length > uploadRules.maxFiles || files.reduce((n, f) => n + f.size, 0) > uploadRules.maxTotalBytes) return fail("upload", 413);
  const attachments: { filename: string; content: string }[] = [];
  for (const [i, f] of files.entries()) {
    const buf = Buffer.from(await f.arrayBuffer());
    const ext = imageType(buf);
    if (!ext) return fail("upload", 415);
    attachments.push({ filename: `vehicle-photo-${i + 1}.${ext}`, content: buf.toString("base64") });
  }

  const cfg = mailConfig();
  if (!cfg) return fail("not_configured", 503);

  const names = d.services.map((s) => services.find((x) => x.slug === s)?.name.en ?? s).join(", ");
  const rows: [string, string][] = [
    ["Services", names],
    ["Vehicle", `${d.year} ${d.make} ${d.model} ${d.trim}`.trim()],
    ["Mileage", d.mileage],
    ["Needs", d.needs],
    ["Symptoms", d.symptoms],
    ["Tire size", d.tireSize],
    ["Tire preferences", d.tireTypes],
    ["Tire quantity", d.quantity],
    ["Budget", d.budget],
    ["Preferred date", d.date],
    ["Name", d.name],
    ["Phone", d.phone],
    ["Email", d.email],
    ["Prefers contact by", d.contactBy],
    ["Website language", d.lang === "es" ? "Spanish" : "English"],
  ];
  const text = rows.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join("\n") + (attachments.length ? `\n\nPhotos attached: ${attachments.length}` : "");
  const ok = await sendMail(cfg, { subject: `Quote request: ${d.year} ${d.make} ${d.model} (${d.name})`, text, replyTo: d.email, attachments });
  return ok ? Response.json({ ok: true }) : fail("send_failed", 502);
}
