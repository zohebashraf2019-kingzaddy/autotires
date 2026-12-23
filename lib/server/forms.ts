import "server-only";

export type Fail = "invalid" | "rate_limited" | "not_configured" | "upload" | "send_failed" | "blocked";
export const fail = (code: Fail, status: number, fields?: Record<string, string>) =>
  Response.json({ ok: false, code, fields }, { status, headers: { "Cache-Control": "no-store" } });

const LIMIT = 5;
const WINDOW_S = 600;
const hits = new Map<string, number[]>();

/** 5 submissions per 10 minutes per visitor. Uses Upstash when configured. */
export async function allowed(req: Request): Promise<boolean> {
  const h = req.headers;
  const ip = h.get("x-real-ip") || h.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (url && token) {
    try {
      const key = `forms:${ip}`;
      const r = await fetch(`${url}/pipeline`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: JSON.stringify([["INCR", key], ["EXPIRE", key, WINDOW_S, "NX"]]),
        signal: AbortSignal.timeout(3000),
      });
      const [incr] = (await r.json()) as { result: number }[];
      if (typeof incr?.result === "number") return incr.result <= LIMIT;
    } catch {
      /* fall through to the in-memory limit */
    }
  }
  const now = Date.now();
  if (hits.size > 5000) hits.clear();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_S * 1000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length <= LIMIT;
}

export function sameOrigin(req: Request): boolean {
  const origin = req.headers.get("origin");
  if (!origin) return false;
  try {
    return new URL(origin).host === (req.headers.get("x-forwarded-host") ?? req.headers.get("host"));
  } catch {
    return false;
  }
}

/** Hidden field filled in, or form completed faster than a person can. */
export const looksAutomated = (d: { company_site: string; started: number }) =>
  d.company_site !== "" || !d.started || Date.now() - d.started < 3000;

export function mailConfig() {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.FORMS_FROM_EMAIL;
  const to = process.env.FORMS_TO_EMAIL?.split(",").map((x) => x.trim()).filter(Boolean);
  return key && from && to?.length ? { key, from, to } : null;
}

export async function sendMail(
  cfg: NonNullable<ReturnType<typeof mailConfig>>,
  mail: { subject: string; text: string; replyTo: string; attachments?: { filename: string; content: string }[] },
): Promise<boolean> {
  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${cfg.key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: cfg.from,
        to: cfg.to,
        reply_to: mail.replyTo,
        subject: mail.subject.replace(/[\r\n]+/g, " ").slice(0, 180),
        text: mail.text,
        attachments: mail.attachments,
      }),
      signal: AbortSignal.timeout(15000),
    });
    if (!r.ok) console.error("Email provider rejected the message:", r.status);
    return r.ok;
  } catch {
    console.error("Email provider could not be reached");
    return false;
  }
}

/** Checks the real file contents, not the name or declared type. */
export function imageType(b: Uint8Array): "jpg" | "png" | "webp" | null {
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return "jpg";
  if (b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47) return "png";
  const a = String.fromCharCode(...b.slice(0, 12));
  if (a.startsWith("RIFF") && a.endsWith("WEBP")) return "webp";
  return null;
}

export const fieldErrors = (issues: { path: PropertyKey[]; message: string }[]) =>
  Object.fromEntries(issues.map((i) => [String(i.path[0] ?? "form"), i.message]));
