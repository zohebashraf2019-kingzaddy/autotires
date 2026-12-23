"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Clock, MapPin, Menu, Phone, Star, X } from "lucide-react";
import { barePath, href, type Lang } from "@/lib/i18n";
import { site } from "@/lib/site";
import { ui } from "@/content/ui";
import { HomeLink } from "./HomeLink";
import { CallBtn, DirectionsBtn, Facebook, Out, QuoteBtn } from "./ui";

function Go({ p, lang, onClick, ...rest }: { p: string; lang: Lang; onClick?: () => void; className?: string; "aria-current"?: "page"; children: ReactNode }) {
  return p === "/" ? <HomeLink lang={lang} onNavigate={onClick} className={rest.className}>{rest.children}</HomeLink> : <Link href={href(lang, p)} onClick={onClick} {...rest} />;
}

export function Header({ lang }: { lang: Lang }) {
  const t = ui[lang];
  const path = barePath(usePathname());
  const other: Lang = lang === "en" ? "es" : "en";
  const dlg = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const nav: [string, string][] = [
    ["/", t.nav.home], ["/tires-wheels", t.nav.tires], ["/services", t.nav.services], ["/lift-kits", t.nav.lifts], ["/payment-options", t.nav.payment],
    ["/gallery", t.nav.gallery], ["/reviews", t.nav.reviews], ["/about", t.nav.about], ["/contact", t.nav.contact],
  ];
  const active = (p: string) => (p === "/" ? path === "/" : path === p || path.startsWith(p + "/"));
  const close = () => dlg.current?.close();
  useEffect(() => dlg.current?.close(), [path]);

  // Plain <a>: switching language changes the root <html lang>, so load the page fresh.
  const langLink = (cls: string) => (
    <a href={href(other, path)} hrefLang={other} lang={other} aria-label={`${t.nav.langLabel}. ${t.nav.langAria}`} className={cls}>
      {t.nav.langLabel}
    </a>
  );

  return (
    <>
      <div className="carbon text-sm">
        <div className="shell flex min-h-10 items-center gap-x-6 text-white/90">
          <a href={site.phoneHref} className="flex items-center gap-2 py-2 font-semibold hover:text-white"><Phone aria-hidden className="size-4" />{site.phone}</a>
          <span className="hidden items-center gap-2 lg:flex"><MapPin aria-hidden className="size-4" />Reno, Nevada</span>
          <span className="hidden items-center gap-2 sm:flex"><Clock aria-hidden className="size-4" />{site.hours.label[lang]}</span>
          <div className="ml-auto flex items-center gap-5">
            <Out to={site.links.maps} lang={lang} className="hidden items-center gap-1.5 py-2 hover:text-white md:flex"><Star aria-hidden className="size-4 fill-current" />{t.hero.trust[0]}</Out>
            <Out to={site.links.facebook} lang={lang} className="grid size-9 place-items-center hover:text-white"><Facebook className="size-4.5" /><span className="sr-only">Facebook</span></Out>
            {langLink("py-2 font-semibold underline underline-offset-4 hover:text-white")}
          </div>
        </div>
      </div>
      <header className="sticky top-0 z-40 border-b border-white/15 bg-jet">
        <div className="shell flex h-18 items-center gap-6 md:h-20">
          <HomeLink lang={lang} label={`${site.name}, ${t.nav.home}`} className="flex h-full shrink-0 items-center">
            <Image src="/images/logo-header.png" alt="" width={900} height={307} preload sizes="200px" className="pointer-events-none h-13 w-auto md:h-15" />
          </HomeLink>
          <nav aria-label={t.nav.main} className="ml-auto hidden xl:block">
            <ul className="flex items-center gap-x-5">
              {nav.map(([p, n]) => (
                <li key={p}>
                  <Go p={p} lang={lang} aria-current={active(p) ? "page" : undefined}
                    className="block border-b-3 border-transparent py-2 font-display text-[1.15rem] font-semibold whitespace-nowrap text-white/85 hover:text-white aria-[current=page]:border-racing aria-[current=page]:text-white">
                    {n}
                  </Go>
                </li>
              ))}
            </ul>
          </nav>
          <QuoteBtn lang={lang} className="btn btn-red ml-auto hidden whitespace-nowrap sm:inline-flex xl:ml-0" />
          <button type="button" onClick={() => { dlg.current?.showModal(); setOpen(true); }} aria-haspopup="dialog" aria-expanded={open}
            className="ml-auto flex min-h-11 items-center gap-2 font-display text-xl font-semibold sm:ml-0 xl:hidden">
            <Menu aria-hidden className="size-7" /> {t.nav.menu}
          </button>
        </div>
      </header>

      <dialog ref={dlg} onClose={() => setOpen(false)} onClick={(e) => e.target === dlg.current && close()} aria-label={t.nav.menu}
        className="fixed inset-y-0 right-0 left-auto h-dvh w-[min(24rem,92vw)] translate-x-full overflow-y-auto border-l-6 border-racing bg-jet text-white transition-transform duration-300 backdrop:bg-black/70 open:translate-x-0 starting:open:translate-x-full">
        <div className="flex min-h-full flex-col p-6">
          <div className="flex items-center justify-between">
            <HomeLink lang={lang} label={`${site.name}, ${t.nav.home}`} onNavigate={close} className="block"><Image src="/images/logo-header.png" alt="" width={900} height={307} sizes="160px" className="pointer-events-none h-12 w-auto" /></HomeLink>
            <button type="button" onClick={close} className="grid size-12 place-items-center"><X aria-hidden className="size-7" /><span className="sr-only">{t.nav.close}</span></button>
          </div>
          <nav aria-label={t.nav.menu} className="mt-5">
            <ul className="divide-y divide-white/15 border-y border-white/15">
              {[...nav, ["/faq", t.nav.faq]].map(([p, n]) => (
                <li key={p}>
                  <Go p={p} lang={lang} onClick={close} aria-current={active(p) ? "page" : undefined}
                    className="flex min-h-12 items-center font-display text-2xl font-semibold aria-[current=page]:border-l-6 aria-[current=page]:border-racing aria-[current=page]:pl-3">{n}</Go>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-6 grid gap-3">
            <QuoteBtn lang={lang} />
            <CallBtn label={site.phone} />
            <DirectionsBtn lang={lang} />
          </div>
          <p className="mt-6 text-white/80">{site.address.street}, {site.address.city}, {site.address.state} {site.address.zip}<br />{site.hours.label[lang]}</p>
        </div>
      </dialog>

      <nav aria-label={t.cta.call} className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-white/20 bg-jet pb-[env(safe-area-inset-bottom)] font-display text-lg leading-tight font-semibold md:hidden">
        <a href={site.phoneHref} className="grid h-16 place-items-center content-center gap-0.5"><Phone aria-hidden className="size-5" />{t.cta.call}</a>
        <Out to={site.links.directions} lang={lang} className="grid h-16 place-items-center content-center gap-0.5 border-l border-white/20"><MapPin aria-hidden className="size-5" />{t.cta.directions}</Out>
        <Link href={href(lang, "/quote")} className="grid h-16 place-items-center bg-racing text-xl">{t.cta.request}</Link>
      </nav>
    </>
  );
}
