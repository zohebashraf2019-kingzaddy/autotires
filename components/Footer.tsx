import Image from "next/image";
import Link from "next/link";
import { href, type Lang } from "@/lib/i18n";
import { site } from "@/lib/site";
import { ui } from "@/content/ui";
import { services } from "@/content/services";
import { HomeLink } from "./HomeLink";
import { Out } from "./ui";
import { Year } from "./Year";

export function Footer({ lang }: { lang: Lang }) {
  const t = ui[lang];
  const nav: [string, string][] = [["/tires-wheels", t.nav.tires], ["/services", t.nav.services], ["/lift-kits", t.nav.lifts], ["/payment-options", t.nav.payment], ["/gallery", t.nav.gallery], ["/reviews", t.nav.reviews], ["/about", t.nav.about], ["/faq", t.nav.faq], ["/contact", t.nav.contact], ["/quote", t.cta.quote]];
  const a = "inline-block py-1.5 text-white/85 hover:text-white hover:underline";
  return (
    <footer className="carbon border-t-6 border-racing">
      <div className="shell grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.5fr_0.8fr_1fr_1.1fr]">
        <div>
          <HomeLink lang={lang} label={`${site.name}, ${t.nav.home}`} className="inline-block"><Image src="/images/logo-full.png" alt="" width={1200} height={410} sizes="360px" className="pointer-events-none h-auto w-full max-w-90" /></HomeLink>
          <p className="mt-6 max-w-sm leading-relaxed text-white/85">{t.footer.blurb}</p>
          {site.approvals.spanishSpoken && <p lang="es" className="mt-3 font-display text-2xl font-semibold">Se habla español</p>}
        </div>
        <nav aria-label={t.footer.nav}>
          <h2 className="mb-3 text-2xl">{t.footer.nav}</h2>
          <ul>{nav.map(([p, n]) => <li key={p}><Link className={a} href={href(lang, p)}>{n}</Link></li>)}</ul>
        </nav>
        <nav aria-label={t.footer.services}>
          <h2 className="mb-3 text-2xl">{t.footer.services}</h2>
          <ul>{services.map((s) => <li key={s.slug}><Link className={a} href={href(lang, s.path)}>{s.name[lang]}</Link></li>)}</ul>
        </nav>
        <div>
          <h2 className="mb-3 text-2xl">{t.footer.visit}</h2>
          <address className="leading-relaxed text-white/85 not-italic">{site.address.street}<br />{site.address.city}, {site.address.state} {site.address.zip}<br />
            <a href={site.phoneHref} className="mt-2 inline-block py-1 font-display text-3xl font-bold text-white">{site.phone}</a></address>
          <dl className="mt-3 text-white/85">{site.hours.rows.map((r) => <div key={r.day.en}><dt className="inline">{r.day[lang]}: </dt><dd className="inline-block whitespace-nowrap">{r.time[lang]}</dd></div>)}</dl>
          <ul className="mt-4 flex flex-wrap gap-x-5">
            <li><Out lang={lang} className={a} to={site.links.facebook}>Facebook</Out></li>
            <li><Out lang={lang} className={a} to={site.links.maps}>{t.footer.maps}</Out></li>
            <li><Out lang={lang} className={a} to={site.links.carfax}>CARFAX</Out></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/15">
        <div className="shell flex flex-col gap-x-8 gap-y-2 py-6 text-sm text-white/80 lg:flex-row lg:items-center">
          <p>© <Year initial={new Date().getFullYear()} /> {site.name}. {t.footer.rights}</p>
          <Link className={a} href={href(lang, "/privacy")}>{t.footer.privacy}</Link>
          <Link className={a} href={href(lang, "/terms")}>{t.footer.terms}</Link>
          <Out lang={lang} to={site.links.nexora} className="py-1.5 underline decoration-racing decoration-2 underline-offset-4 hover:text-white lg:ml-auto"><span lang="en">{t.footer.credit}</span></Out>
        </div>
      </div>
    </footer>
  );
}
