"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { href, type Lang } from "@/lib/i18n";
import { ui } from "@/content/ui";
export function NotFoundBody() {
  const lang: Lang = /^\/es(\/|$)/.test(usePathname()) ? "es" : "en";
  const t = ui[lang].notFound;
  return <div className="shell py-32"><h1 className="h-section">{t.h}</h1><p className="mt-5 mb-8 text-lg">{t.p}</p><Link href={href(lang, "/")} className="btn btn-red">{t.cta}</Link></div>;
}
