"use client";
import { useEffect, useId, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { href, type Lang } from "@/lib/i18n";
import { vehicleYear } from "@/lib/schema";
import { site } from "@/lib/site";
import { ui } from "@/content/ui";
import { CallBtn } from "./ui";
import { MakeInput, saveDraft } from "./quote-draft";

const range = (a: number, b: number, s: number) => Array.from({ length: Math.floor((b - a) / s) + 1 }, (_, i) => a + i * s);
const widths = range(155, 355, 10), aspects = range(25, 85, 5), rims = range(14, 24, 1);

export function TireFinder({ lang }: { lang: Lang }) {
  const t = ui[lang].finder, q = ui[lang].quote, err = ui[lang].form.errors;
  const id = useId();
  const router = useRouter();
  const [mode, setMode] = useState<"vehicle" | "size">("size");
  const [size, setSize] = useState({ w: 225, a: 45, r: 18 });
  const [v, setV] = useState({ year: "", make: "", model: "", trim: "" });
  const [types, setTypes] = useState<string[]>([]);
  const [qty, setQty] = useState("4");
  const [bad, setBad] = useState<string[]>([]);
  const [done, setDone] = useState(false);
  const sum = useRef<HTMLHeadingElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const wasDone = useRef(false);
  useEffect(() => {
    if (done) sum.current?.focus({ preventScroll: true });
    else if (wasDone.current) formRef.current?.querySelector<HTMLElement>("button")?.focus({ preventScroll: true });
    wasDone.current = done;
  }, [done]);
  const label = `${size.w}/${size.a} R${size.r}`;
  const typeNames = types.map((k) => t.types[k as keyof typeof t.types]).join(", ");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === "vehicle") {
      const b = (["year", "make", "model"] as const).filter((k) => !v[k].trim());
      setBad(b);
      if (b.length) { document.getElementById(id + b[0])?.focus(); return; }
    }
    setDone(true);
  };
  const go = () => {
    saveDraft({ services: ["tires-wheels"], ...(mode === "vehicle" ? v : { tireSize: label }), tireTypes: typeNames, quantity: qty, step: mode === "vehicle" ? 3 : 1 });
    router.push(href(lang, "/quote"));
  };
  const rows: [string, string][] = [
    mode === "vehicle" ? [t.vehicle, `${v.year} ${v.make} ${v.model} ${v.trim}`.trim()] : [t.size, label],
    [t.pref, typeNames || t.any], [t.count, qty],
  ];
  const sel = (k: "w" | "a" | "r", name: string, opts: number[], pre = "") => (
    <div>
      <label className="field-label" htmlFor={id + k}>{name}</label>
      <select id={id + k} className="field font-display text-2xl font-semibold" value={size[k]} onChange={(e) => setSize({ ...size, [k]: +e.target.value })}>
        {opts.map((o) => <option key={o} value={o}>{pre}{o}</option>)}
      </select>
    </div>
  );
  const E = ({ k }: { k: string }) => (bad.includes(k) ? <p id={id + k + "e"} className="err">{err.required}</p> : null);

  return (
    <section id="tire-finder" className="bg-graphite">
      <div className="shell grid items-center gap-x-16 gap-y-12 py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:py-28">
        <div className="order-2 lg:order-1"><Sidewall {...size} lang={lang} /></div>
        <div className="order-1 lg:order-2">
          <h2 className="h-section">{t.h}</h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/85">{t.p}</p>
          <AnimatePresence mode="wait" initial={false}>
            {!done ? (
              <motion.form key="form" ref={formRef} onSubmit={submit} noValidate exit={{ opacity: 0 }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.18 }} className="mt-8">
                <div role="group" aria-label={t.method} className="flex gap-7 border-b border-white/25">
                  <button type="button" className="tab -mb-px" aria-pressed={mode === "size"} onClick={() => setMode("size")}>{t.bySize}</button>
                  <button type="button" className="tab -mb-px" aria-pressed={mode === "vehicle"} onClick={() => setMode("vehicle")}>{t.byVehicle}</button>
                </div>
                <div className="mt-6 min-h-24">
                  {mode === "size" ? (
                    <div className="grid grid-cols-3 items-end gap-3">{sel("w", t.width, widths)}{sel("a", t.aspect, aspects)}{sel("r", t.diameter, rims, "R")}</div>
                  ) : (
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="field-label" htmlFor={id + "year"}>{q.year}</label>
                        <select id={id + "year"} className="field" value={v.year} aria-invalid={bad.includes("year")} aria-describedby={bad.includes("year") ? id + "yeare" : undefined} onChange={(e) => setV({ ...v, year: e.target.value })}>
                          <option value="">{t.choose}</option>
                          {range(1980, vehicleYear(), 1).reverse().map((y) => <option key={y}>{y}</option>)}
                        </select><E k="year" />
                      </div>
                      <div><MakeInput id={id + "make"} label={q.make} value={v.make} invalid={bad.includes("make")} describedBy={id + "makee"} onChange={(make) => setV({ ...v, make })} /><E k="make" /></div>
                      <div><label className="field-label" htmlFor={id + "model"}>{q.model}</label>
                        <input id={id + "model"} className="field" maxLength={60} value={v.model} aria-invalid={bad.includes("model")} aria-describedby={bad.includes("model") ? id + "modele" : undefined} onChange={(e) => setV({ ...v, model: e.target.value })} /><E k="model" /></div>
                      <div><label className="field-label" htmlFor={id + "trim"}>{t.trimOpt}</label>
                        <input id={id + "trim"} className="field" maxLength={60} value={v.trim} onChange={(e) => setV({ ...v, trim: e.target.value })} /></div>
                    </div>
                  )}
                </div>
                <fieldset className="mt-7">
                  <legend className="field-label">{t.prefs}</legend>
                  <div className="flex flex-wrap gap-2.5">
                    {Object.entries(t.types).map(([k, n]) => (
                      <label key={k} className="pick"><input type="checkbox" checked={types.includes(k)} onChange={() => setTypes(types.includes(k) ? types.filter((x) => x !== k) : [...types, k])} />{n}</label>
                    ))}
                  </div>
                </fieldset>
                <fieldset className="mt-6">
                  <legend className="field-label">{t.qty}</legend>
                  <div className="flex flex-wrap gap-2.5">
                    {t.qtys.map((n) => <label key={n} className="pick min-w-13"><input type="radio" name={id + "qty"} checked={qty === n} onChange={() => setQty(n)} />{n}</label>)}
                  </div>
                </fieldset>
                <button className="btn btn-red mt-8 w-full text-2xl sm:w-auto">{t.submit}</button>
              </motion.form>
            ) : (
              <motion.div key="sum" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }} className="mt-8 border-t-6 border-racing bg-jet p-6 md:p-8">
                <h3 ref={sum} tabIndex={-1} className="text-3xl outline-none">{t.summary}</h3>
                <dl className="mt-4 divide-y divide-white/15">
                  {rows.map(([k, x]) => <div key={k} className="flex justify-between gap-6 py-3"><dt className="text-white/75">{k}</dt><dd className="text-right font-medium break-words">{x}</dd></div>)}
                </dl>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <button type="button" onClick={go} className="btn btn-red">{t.next}</button>
                  <CallBtn label={site.phone} />
                  <button type="button" onClick={() => setDone(false)} className="link min-h-11 px-2">{t.edit}</button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          <p className="mt-6 max-w-xl text-sm leading-relaxed text-white/75">{t.note} {mode === "vehicle" && t.vehicleNote}</p>
        </div>
      </div>
    </section>
  );
}

/** Tire drawn in proportion to the chosen size. The dimensions are plain geometry. */
function Sidewall({ w, a, r, lang }: { w: number; a: number; r: number; lang: Lang }) {
  const t = ui[lang].finder;
  const wall = (w * a) / 100, rim = r * 25.4, dia = rim + wall * 2;
  // Proportions are exact; overall size is eased so small and large tires both fill the frame.
  const R = Math.min(290, 245 + (dia - 660) * 0.18), ri = (R * rim) / dia, mid = (R - 9 + ri) / 2;
  const fs = Math.min(38, Math.max(13, (R - ri) * 0.42));
  const arc = (rad: number) => `M ${300 - rad} 300 A ${rad} ${rad} 0 0 1 ${300 + rad} 300`;
  const low = (rad: number) => `M ${300 - rad} 300 A ${rad} ${rad} 0 0 0 ${300 + rad} 300`;
  const ease = { transition: "all .35s cubic-bezier(.3,.8,.3,1)" };
  return (
    <figure className="mx-auto max-w-140">
      <svg viewBox="0 0 600 600" role="img" aria-label={`${w}/${a} R${r}`} className="w-full">
        <defs>
          <radialGradient id="rub" cx="50%" cy="50%" r="50%"><stop offset="60%" stopColor="#0d0d0d" /><stop offset="84%" stopColor="#262626" /><stop offset="93%" stopColor="#141414" /><stop offset="100%" stopColor="#050505" /></radialGradient>
          <clipPath id="rimclip"><circle cx="300" cy="300" r={ri} style={ease} /></clipPath>
          <path id="top" d={arc(mid - fs * 0.34)} /><path id="bot" d={low(mid + fs * 0.34)} />
        </defs>
        <circle cx="300" cy="300" r={R - 3} fill="none" stroke="#000" strokeWidth="13" strokeDasharray="10 4" style={ease} />
        <circle cx="300" cy="300" r={R - 5} fill="url(#rub)" style={ease} />
        <circle cx="300" cy="300" r={R - 11} fill="none" stroke="#fff" strokeOpacity=".12" style={ease} />
        <circle cx="300" cy="300" r={ri + 5} fill="none" stroke="#fff" strokeOpacity=".14" style={ease} />
        <g clipPath="url(#rimclip)"><image href="/images/rim.jpg" x={300 - ri * 1.055} y={300 - ri * 1.055} width={ri * 2.11} height={ri * 2.11} /></g>
        <text fill="#fff" fontSize={fs} fontWeight="700" letterSpacing="3" style={{ fontFamily: "var(--font-display)" }}><textPath href="#top" startOffset="50%" textAnchor="middle">{`${w}/${a} R${r}`}</textPath></text>
        <text fill="#a5a9ad" fontSize={fs * 0.72} fontWeight="600" letterSpacing="4" style={{ fontFamily: "var(--font-display)" }}><textPath href="#bot" startOffset="50%" textAnchor="middle">RENO, NEVADA</textPath></text>
      </svg>
      <figcaption className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 border-t border-white/25 pt-4" aria-live="polite">
        <div><span className="block text-sm text-white/75">{t.sidewall}</span><span className="font-display text-3xl font-bold tabular-nums">{(wall / 25.4).toFixed(1)}″</span></div>
        <div><span className="block text-sm text-white/75">{t.overall}</span><span className="font-display text-3xl font-bold tabular-nums">{(dia / 25.4).toFixed(1)}″</span></div>
        <p className="col-span-2 text-sm text-white/75">{t.where}</p>
      </figcaption>
    </figure>
  );
}
