"use client";
import { useEffect, useRef, useState } from "react";
import { LoaderCircle, Upload } from "lucide-react";
import type { Lang } from "@/lib/i18n";
import { quoteSchema, uploadRules } from "@/lib/schema";
import { ui } from "@/content/ui";
import { getService, services } from "@/content/services";
import { MakeInput, takeDraft } from "./quote-draft";
import { Consent, FailBox, Field, Trap, message } from "./form-bits";
import { ServiceIcon } from "./ServiceIcon";

const empty = { services: [] as string[], year: "", make: "", model: "", trim: "", mileage: "", needs: "", symptoms: "", tireSize: "", tireTypes: "", quantity: "", budget: "", date: "", name: "", phone: "", email: "", contactBy: "phone" as "phone" | "email", consent: false, company_site: "" };
type D = typeof empty;
const stepOf: Record<string, number> = { services: 0, year: 1, make: 1, model: 1, trim: 1, mileage: 1, needs: 2, symptoms: 2, tireSize: 2, quantity: 2, budget: 2, date: 2, name: 3, phone: 3, email: 3, contactBy: 3, consent: 4 };
type Photo = { blob: Blob; url: string };

/** Shrinks to 1600px JPEG, which also strips location data from phone photos. */
async function shrink(f: File): Promise<Blob> {
  const url = URL.createObjectURL(f);
  try {
    const img = new Image();
    img.src = url;
    await img.decode();
    const k = Math.min(1, 1600 / Math.max(img.naturalWidth, img.naturalHeight));
    const c = document.createElement("canvas");
    c.width = Math.round(img.naturalWidth * k); c.height = Math.round(img.naturalHeight * k);
    c.getContext("2d")!.drawImage(img, 0, 0, c.width, c.height);
    for (const q of [0.82, 0.6, 0.4]) {
      const b = await new Promise<Blob | null>((r) => c.toBlob(r, "image/jpeg", q));
      if (b && b.size < uploadRules.maxTotalBytes / uploadRules.maxFiles) return b;
    }
    throw new Error("too large");
  } finally { URL.revokeObjectURL(url); }
}

export function QuoteBuilder({ lang }: { lang: Lang }) {
  const t = ui[lang].quote, f = ui[lang].form;
  const [d, setD] = useState<D>(empty);
  const [step, setStep] = useState(0);
  const [errs, setErrs] = useState<Record<string, string>>({});
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [photoErr, setPhotoErr] = useState(false);
  const [state, setState] = useState("idle");
  const [copied, setCopied] = useState(false);
  const head = useRef<HTMLHeadingElement>(null);
  const started = useRef(0);
  const moved = useRef(false);
  const today = useRef("");

  useEffect(() => {
    started.current = Date.now();
    today.current = new Date().toLocaleDateString("en-CA");
    const { step: s, ...draft } = takeDraft() ?? {};
    const pre = new URLSearchParams(location.search).get("service");
    if (Object.keys(draft).length) { setD((x) => ({ ...x, ...draft })); if (s) setStep(s); }
    else if (services.some((x) => x.slug === pre)) setD((x) => ({ ...x, services: [pre!] }));
  }, []);
  useEffect(() => {
    if (moved.current) { head.current?.focus({ preventScroll: true }); head.current?.scrollIntoView({ block: "center", behavior: "instant" }); }
  }, [step, state === "ok"]); // eslint-disable-line react-hooks/exhaustive-deps

  const put = (p: Partial<D>) => { setD((x) => ({ ...x, ...p })); setErrs((x) => { const n = { ...x }; Object.keys(p).forEach((k) => delete n[k]); return n; }); };
  const set = (k: keyof D) => (e: { target: { value: string } }) => put({ [k]: e.target.value } as Partial<D>);
  const go = (n: number) => { moved.current = true; setState("idle"); setStep(n); };
  const payload = () => ({ ...d, started: started.current, lang });
  const issues = () => { const p = quoteSchema.safeParse(payload()); return p.success ? {} : Object.fromEntries(p.error.issues.map((i) => [String(i.path[0]), i.message])); };
  const focusFirst = (bad: Record<string, string>) => setTimeout(() => document.getElementById(`q-${Object.keys(bad)[0]}`)?.focus(), 30);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (state === "busy") return;
    const all = issues();
    if (step < 4) {
      const mine = Object.fromEntries(Object.entries(all).filter(([k]) => stepOf[k] === step));
      setErrs(mine);
      if (Object.keys(mine).length) return void focusFirst(mine);
      // A prefilled request can skip ahead, so land on the first step still missing something.
      const missing = Math.min(4, ...Object.keys(all).filter((k) => k !== "consent").map((k) => stepOf[k] ?? 4));
      return go(Math.min(step + 1, Math.max(missing, 0)));
    }
    if (Object.keys(all).length) {
      setErrs(all);
      const s = Math.min(...Object.keys(all).map((k) => stepOf[k] ?? 4));
      if (s < 4) go(s);
      return void focusFirst(all);
    }
    setState("busy");
    const body = new FormData();
    body.set("data", JSON.stringify(payload()));
    photos.forEach((p, i) => body.append("photos", p.blob, `photo-${i + 1}.jpg`));
    try {
      const r = await fetch("/api/quote", { method: "POST", body });
      const j = await r.json().catch(() => ({}));
      if (r.ok && j.ok) { moved.current = true; photos.forEach((p) => URL.revokeObjectURL(p.url)); setPhotos([]); setState("ok"); }
      else { if (j.fields) setErrs(j.fields); setState(j.code ?? (r.status === 413 ? "upload" : "send_failed")); }
    } catch { setState("network"); }
  };

  const add = async (files: FileList | null) => {
    setPhotoErr(false);
    for (const file of Array.from(files ?? []).slice(0, uploadRules.maxFiles - photos.length)) {
      try { const blob = await shrink(file); const url = URL.createObjectURL(blob); setPhotos((p) => (p.length < uploadRules.maxFiles ? [...p, { blob, url }] : p)); }
      catch { setPhotoErr(true); }
    }
  };

  const e = (k: string) => message(lang, errs[k]);
  const summary: [string, string, number][] = ([
    [t.steps[0], d.services.map((s) => getService(s).name[lang]).join(", "), 0],
    [t.steps[1], `${d.year} ${d.make} ${d.model} ${d.trim}`.trim(), 1],
    [t.mileage.replace(/ \(.*/, ""), d.mileage, 1],
    [t.needs.replace(/ \(.*/, ""), d.needs, 2], [t.symptoms.replace(/ \(.*/, ""), d.symptoms, 2],
    [t.tireSize.replace(/,.*/, ""), d.tireSize, 2], [t.prefs, d.tireTypes, 2], [t.tireQty, d.quantity, 2],
    [t.budget.replace(/ \(.*/, ""), d.budget, 2], [t.date.replace(/ \(.*/, ""), d.date, 2], [t.photosN, photos.length ? String(photos.length) : "", 2],
    [f.name, d.name, 3], [f.phone, d.phone, 3], [f.email, d.email, 3], [t.by, d.contactBy === "phone" ? t.byPhone : t.byEmail, 3],
  ] as [string, string, number][]).filter(([, v]) => v);
  const copy = async () => { try { await navigator.clipboard.writeText(summary.map(([k, v]) => `${k}: ${v}`).join("\n")); setCopied(true); } catch { /* clipboard blocked */ } };

  if (state === "ok") return (
    <div className="border-t-6 border-racing bg-graphite p-8 md:p-12">
      <h2 ref={head} tabIndex={-1} className="text-6xl outline-none">{t.doneH}</h2>
      <p className="mt-5 max-w-xl text-lg leading-relaxed">{t.done}</p><p className="mt-4 max-w-xl text-white/80">{t.disclaimer}</p>
      <button type="button" className="btn btn-ghost mt-8" onClick={() => { setD(empty); started.current = Date.now(); go(0); }}>{t.again}</button>
    </div>
  );
  const title = [t.s1, t.s2, t.s3, t.s4, t.s5][step];
  return (
    <form onSubmit={submit} noValidate className="relative">
      <ol className="mb-10 grid grid-cols-5 gap-1.5">
        {t.steps.map((n, i) => (
          <li key={n} aria-current={i === step ? "step" : undefined}>
            <button type="button" disabled={i >= step} onClick={() => go(i)} className="block w-full pb-1 text-left enabled:hover:text-white">
              <span aria-hidden className={`block h-3 -skew-x-20 ${i <= step ? "bg-racing" : "bg-white/20"}`} />
              <span className={`mt-2 font-display text-lg font-semibold max-sm:sr-only ${i === step ? "" : "text-white/75"}`}>{n}</span>
            </button>
          </li>
        ))}
      </ol>
      <p className="text-white/80 sm:hidden">{t.step} {step + 1} {t.of} 5</p>
      <h2 ref={head} tabIndex={-1} className="text-5xl outline-none md:text-6xl">{title}</h2>

      <div className="mt-7">
        {step === 0 && (
          <fieldset aria-describedby={errs.services ? "q-services-e" : undefined}>
            <legend className="mb-4 text-white/85">{t.s1p}</legend>
            <div className="grid gap-2.5 sm:grid-cols-2">
              {services.map((s, i) => (
                <label key={s.slug} className="pick !justify-start gap-4 !px-4 !py-3.5 text-left">
                  <input id={i === 0 ? "q-services" : undefined} type="checkbox" checked={d.services.includes(s.slug)} onChange={() => put({ services: d.services.includes(s.slug) ? d.services.filter((x) => x !== s.slug) : [...d.services, s.slug] })} />
                  <ServiceIcon name={s.icon} className="size-7 shrink-0" /><span className="font-display text-xl leading-tight font-semibold">{s.name[lang]}</span>
                </label>
              ))}
            </div>
            {e("services") && <p id="q-services-e" role="alert" className="err">{e("services")}</p>}
          </fieldset>
        )}
        {step === 1 && (
          <div className="grid gap-5 sm:grid-cols-2">
            <Field id="q-year" label={t.year} error={e("year")}>{(a) => <input {...a} inputMode="numeric" maxLength={4} value={d.year} onChange={set("year")} />}</Field>
            <div><MakeInput id="q-make" label={t.make} value={d.make} invalid={!!e("make")} describedBy="q-make-e" onChange={(make) => put({ make })} />{e("make") && <p id="q-make-e" className="err">{e("make")}</p>}</div>
            <Field id="q-model" label={t.model} error={e("model")}>{(a) => <input {...a} maxLength={60} value={d.model} onChange={set("model")} />}</Field>
            <Field id="q-trim" label={t.trim}>{(a) => <input {...a} maxLength={60} value={d.trim} onChange={set("trim")} />}</Field>
            <Field id="q-mileage" label={t.mileage}>{(a) => <input {...a} inputMode="numeric" maxLength={12} value={d.mileage} onChange={set("mileage")} />}</Field>
          </div>
        )}
        {step === 2 && (
          <div className="grid gap-5">
            <Field id="q-needs" label={t.needs}>{(a) => <textarea {...a} rows={3} maxLength={2000} value={d.needs} onChange={set("needs")} />}</Field>
            <Field id="q-symptoms" label={t.symptoms} hint={t.symptomsPh}>{(a) => <textarea {...a} rows={2} maxLength={1000} value={d.symptoms} onChange={set("symptoms")} />}</Field>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field id="q-tireSize" label={t.tireSize}>{(a) => <input {...a} placeholder="225/45 R18" maxLength={30} value={d.tireSize} onChange={set("tireSize")} />}</Field>
              <Field id="q-quantity" label={t.tireQty}>{(a) => <select {...a} value={d.quantity} onChange={set("quantity")}><option value="">{t.none}</option>{ui[lang].finder.qtys.map((q) => <option key={q}>{q}</option>)}</select>}</Field>
              <Field id="q-budget" label={t.budget}>{(a) => <input {...a} maxLength={40} value={d.budget} onChange={set("budget")} />}</Field>
              <Field id="q-date" label={t.date} error={e("date")}>{(a) => <input {...a} type="date" min={today.current} value={d.date} onChange={set("date")} style={{ colorScheme: "dark" }} />}</Field>
            </div>
            <div>
              <p className="field-label" id="q-photos-l">{t.photos}</p>
              <div className="flex flex-wrap items-start gap-3">
                {photos.map((p, i) => (
                  <div key={p.url} className="w-28">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.url} alt={`${t.photosN} ${i + 1}`} className="size-28 object-cover" />
                    <button type="button" onClick={() => { URL.revokeObjectURL(p.url); setPhotos(photos.filter((x) => x !== p)); }} className="link min-h-11 w-full text-sm">{t.remove}<span className="sr-only"> {i + 1}</span></button>
                  </div>
                ))}
                {photos.length < uploadRules.maxFiles && (
                  <label className="pick size-28 flex-col gap-2 border-dashed"><input type="file" accept="image/*" multiple aria-describedby="q-photos-h" onChange={(ev) => { void add(ev.target.files); ev.target.value = ""; }} /><Upload aria-hidden className="size-6" />{t.addPhoto}</label>
                )}
              </div>
              <p id="q-photos-h" className="mt-1.5 text-sm text-white/75">{t.photosHint}</p>
              {photoErr && <p role="alert" className="err">{t.photoFail}</p>}
            </div>
          </div>
        )}
        {step === 3 && (
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="sm:col-span-2"><Field id="q-name" label={f.name} error={e("name")}>{(a) => <input {...a} autoComplete="name" maxLength={100} value={d.name} onChange={set("name")} />}</Field></div>
            <Field id="q-phone" label={f.phone} error={e("phone")}>{(a) => <input {...a} type="tel" autoComplete="tel" maxLength={30} value={d.phone} onChange={set("phone")} />}</Field>
            <Field id="q-email" label={f.email} error={e("email")}>{(a) => <input {...a} type="email" autoComplete="email" maxLength={200} value={d.email} onChange={set("email")} />}</Field>
            <fieldset className="sm:col-span-2"><legend className="field-label">{t.by}</legend><div className="flex gap-2.5">{(["phone", "email"] as const).map((k) => <label key={k} className="pick min-w-28"><input type="radio" name="contactBy" checked={d.contactBy === k} onChange={() => put({ contactBy: k })} />{k === "phone" ? t.byPhone : t.byEmail}</label>)}</div></fieldset>
          </div>
        )}
        {step === 4 && (
          <div className="grid gap-7">
            <dl className="divide-y divide-white/20 border-y border-white/20">
              {summary.map(([k, v, s], i) => (
                <div key={k} className="grid grid-cols-[1fr_auto] gap-x-4 py-3 sm:grid-cols-[12rem_1fr_auto]"><dt className="text-white/75 max-sm:col-span-2">{k}</dt><dd className="font-medium break-words whitespace-pre-line">{v}</dd>
                  <dd>{summary[i - 1]?.[2] !== s && <button type="button" onClick={() => go(s)} className="link">{t.edit}<span className="sr-only"> {t.steps[s]}</span></button>}</dd></div>
              ))}
            </dl>
            <p className="leading-relaxed">{t.disclaimer}</p>
            <Consent id="q-consent" lang={lang} checked={d.consent} onChange={(consent) => put({ consent })} error={e("consent")} />
            {!["idle", "busy"].includes(state) && <FailBox lang={lang} code={state}><button type="button" onClick={copy} className="min-h-12 px-3 font-medium underline underline-offset-4 focus-visible:outline-jet" aria-live="polite">{copied ? t.copied : t.copy}</button></FailBox>}
          </div>
        )}
        <Trap value={d.company_site} onChange={(company_site) => put({ company_site })} />
      </div>
      <div className="mt-10 flex gap-3">
        {step > 0 && <button type="button" onClick={() => go(step - 1)} className="btn btn-ghost">{t.back}</button>}
        <button disabled={state === "busy"} className="btn btn-red grow text-2xl sm:grow-0">{state === "busy" && <LoaderCircle aria-hidden className="size-5 animate-spin" />}{state === "busy" ? f.sending : step < 4 ? t.next : t.submit}</button>
      </div>
    </form>
  );
}
