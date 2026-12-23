"use client";
import Link from "next/link";
import type { ReactNode } from "react";
import { href, type Lang } from "@/lib/i18n";
import { site } from "@/lib/site";
import { ui } from "@/content/ui";
import { CallBtn } from "./ui";

export function Field({ id, label, error, children, hint }: { id: string; label: string; error?: string; hint?: string; children: (a: { id: string; className: string; "aria-invalid"?: true; "aria-describedby"?: string }) => ReactNode }) {
  const d = [error && `${id}-e`, hint && `${id}-h`].filter(Boolean).join(" ");
  return (
    <div>
      <label htmlFor={id} className="field-label">{label}</label>
      {children({ id, className: "field", "aria-invalid": error ? true : undefined, "aria-describedby": d || undefined })}
      {hint && <p id={`${id}-h`} className="mt-1.5 text-sm text-white/75">{hint}</p>}
      {error && <p id={`${id}-e`} className="err">{error}</p>}
    </div>
  );
}

export function Consent({ id, lang, checked, onChange, error }: { id: string; lang: Lang; checked: boolean; onChange: (v: boolean) => void; error?: string }) {
  const t = ui[lang].form;
  return (
    <div>
      <div className="flex gap-3">
        <input id={id} type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} aria-invalid={!!error} aria-describedby={error ? `${id}-e` : undefined} className="mt-0.5 size-6 shrink-0 accent-racing" />
        <p className="leading-relaxed"><label htmlFor={id}>{t.consent}</label> <Link href={href(lang, "/privacy")} target="_blank" className="link">{t.privacy}</Link></p>
      </div>
      {error && <p id={`${id}-e`} className="err">{error}</p>}
    </div>
  );
}

/** Hidden from people; bots tend to fill it in. */
export const Trap = ({ value, onChange }: { value: string; onChange: (v: string) => void }) => (
  <div aria-hidden className="absolute -left-[9999px] size-px overflow-hidden"><label>Company site<input tabIndex={-1} autoComplete="off" value={value} onChange={(e) => onChange(e.target.value)} /></label></div>
);

export function FailBox({ lang, code, children }: { lang: Lang; code: string; children?: ReactNode }) {
  const f = ui[lang].form.fail;
  return (
    <div role="alert" className="border-l-6 border-racing bg-white p-5 text-jet">
      <p className="font-medium">{f[code] ?? f.send_failed}</p>
      <div className="mt-4 flex flex-wrap gap-3"><CallBtn label={site.phone} className="btn btn-dark focus-visible:outline-white" />{children}</div>
    </div>
  );
}

export const message = (lang: Lang, code?: string) => (code ? (ui[lang].form.errors[code] ?? ui[lang].form.errors.other) : undefined);
