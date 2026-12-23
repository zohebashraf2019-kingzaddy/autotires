"use client";
import { useEffect, useRef, useState } from "react";
import { LoaderCircle } from "lucide-react";
import type { Lang } from "@/lib/i18n";
import { contactSchema } from "@/lib/schema";
import { ui } from "@/content/ui";
import { services } from "@/content/services";
import { Consent, FailBox, Field, Trap, message } from "./form-bits";

const empty = { name: "", email: "", phone: "", service: "", message: "", consent: false, company_site: "" };
export function ContactForm({ lang }: { lang: Lang }) {
  const t = ui[lang].form;
  const [d, setD] = useState(empty);
  const [errs, setErrs] = useState<Record<string, string>>({});
  const [state, setState] = useState<"idle" | "busy" | "ok" | string>("idle");
  const started = useRef(0);
  const ok = useRef<HTMLHeadingElement>(null);
  useEffect(() => { started.current = Date.now(); }, []);
  useEffect(() => { if (state === "ok") ok.current?.focus(); }, [state]);
  const set = (k: keyof typeof empty) => (e: { target: { value: string } }) => { setD({ ...d, [k]: e.target.value }); setErrs({ ...errs, [k]: "" }); };
  const show = (f: Record<string, string>) => { setErrs(f); const first = Object.keys(f)[0]; if (first) document.getElementById(`c-${first}`)?.focus(); };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (state === "busy") return;
    const body = { ...d, started: started.current, lang };
    const p = contactSchema.safeParse(body);
    if (!p.success) return show(Object.fromEntries(p.error.issues.map((i) => [String(i.path[0]), i.message])));
    setState("busy");
    try {
      const r = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      const j = await r.json().catch(() => ({}));
      if (r.ok && j.ok) { setD(empty); setState("ok"); } else { if (j.fields) show(j.fields); setState(j.code ?? "send_failed"); }
    } catch { setState("network"); }
  };
  if (state === "ok") return <div className="border-t-6 border-racing bg-graphite p-8"><h3 ref={ok} tabIndex={-1} className="text-4xl outline-none">{t.sent}</h3><p className="mt-3 text-lg">{t.sentP}</p></div>;
  const e = (k: string) => message(lang, errs[k]);
  return (
    <form onSubmit={submit} noValidate className="relative grid gap-5">
      <Field id="c-name" label={t.name} error={e("name")}>{(a) => <input {...a} autoComplete="name" maxLength={100} value={d.name} onChange={set("name")} />}</Field>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="c-email" label={t.email} error={e("email")}>{(a) => <input {...a} type="email" autoComplete="email" maxLength={200} value={d.email} onChange={set("email")} />}</Field>
        <Field id="c-phone" label={t.phone} error={e("phone")}>{(a) => <input {...a} type="tel" autoComplete="tel" maxLength={30} value={d.phone} onChange={set("phone")} />}</Field>
      </div>
      <Field id="c-service" label={t.service}>{(a) => <select {...a} value={d.service} onChange={set("service")}><option value="">{t.servicePick}</option>{services.map((s) => <option key={s.slug} value={s.name.en}>{s.name[lang]}</option>)}</select>}</Field>
      <Field id="c-message" label={t.message} error={e("message")}>{(a) => <textarea {...a} rows={5} maxLength={3000} value={d.message} onChange={set("message")} />}</Field>
      <Consent id="c-consent" lang={lang} checked={d.consent} onChange={(v) => { setD({ ...d, consent: v }); setErrs({ ...errs, consent: "" }); }} error={e("consent")} />
      <Trap value={d.company_site} onChange={(v) => setD({ ...d, company_site: v })} />
      {!["idle", "busy"].includes(state) && <FailBox lang={lang} code={state} />}
      <button disabled={state === "busy"} className="btn btn-red justify-self-start text-2xl">{state === "busy" && <LoaderCircle aria-hidden className="size-5 animate-spin" />}{state === "busy" ? t.sending : t.send}</button>
    </form>
  );
}
