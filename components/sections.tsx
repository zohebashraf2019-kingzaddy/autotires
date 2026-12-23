import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";
import { href, type Lang } from "@/lib/i18n";
import { site } from "@/lib/site";
import { ui } from "@/content/ui";
import { googleQuotes } from "@/content/media";
import { getService } from "@/content/services";
import { CallBtn, DirectionsBtn, Faq, Out, QuoteBtn } from "./ui";
import { Bays } from "./Bays";

export function BaysSection({ lang }: { lang: Lang }) {
  const t = ui[lang].bays;
  return (
    <section className="bg-racing">
      <div className="shell py-20 lg:py-28">
        <div className="mb-14 grid gap-5 lg:grid-cols-[1.3fr_1fr] lg:items-end">
          <h2 className="text-[clamp(3.2rem,9vw,8rem)] leading-[0.84]">{t.h}</h2>
          <p className="max-w-lg text-lg leading-relaxed font-medium">{t.p}</p>
        </div>
        <Bays lang={lang} />
      </div>
    </section>
  );
}

export function Why({ lang }: { lang: Lang }) {
  const t = ui[lang].why;
  return (
    <section className="bg-jet">
      <div className="grid lg:grid-cols-2 lg:items-center">
        {/* Natural 4:3 shape, never cropped, so the whole sign stays readable. */}
        <Image src="/images/street-sign.jpg" alt={lang === "es" ? "Letrero de Auto Tires and Service con el teléfono 775.360.6808" : "Auto Tires and Service street sign with phone number 775.360.6808"} width={2200} height={1650} sizes="(min-width:64rem) 50vw, 100vw" className="h-auto w-full" />
        <div className="px-5 pt-14 md:px-10 lg:py-14 lg:pl-16"><h2 className="text-[clamp(3.2rem,6.6vw,6.5rem)] leading-[0.86]">{t.h}</h2><p className="mt-6 max-w-lg text-lg leading-relaxed text-white/85">{t.p}</p></div>
      </div>
      <div className="shell py-16 lg:py-20">
        <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {t.items.map(([h, p]) => <div key={h} className="border-l-4 border-racing pl-5"><dt className="font-display text-2xl leading-tight font-bold">{h}</dt><dd className="mt-1.5 leading-relaxed text-white/80">{p}</dd></div>)}
        </dl>
      </div>
    </section>
  );
}

export function Reviews({ lang, page = false }: { lang: Lang; page?: boolean }) {
  const t = ui[lang].reviews;
  const card = (name: string, score: string, note: string) => (
    <div className="border-t-6 border-racing bg-jet p-7 text-white md:p-9">
      <h3 className="text-2xl">{name}</h3>
      <p className="mt-2 flex items-end gap-3 font-display"><span className="text-8xl leading-[0.8] font-bold">{score}</span><span className="text-2xl font-semibold text-white/85">{t.outOf}</span></p>
      <span aria-hidden className="relative mt-5 inline-flex">
        {[0, 1, 2, 3, 4].map((i) => <Star key={i} className="size-6 fill-white/20 stroke-none" />)}
        <span className="absolute inset-0 flex overflow-hidden" style={{ width: `${(+score / 5) * 100}%` }}>{[0, 1, 2, 3, 4].map((i) => <Star key={i} className="size-6 shrink-0 fill-racing stroke-none" />)}</span>
      </span>
      <p className="mt-2 text-white/85">{note}</p>
    </div>
  );
  return (
    <section className="on-light bg-white text-jet">
      <div className="shell py-20 lg:py-28">
        {!page && <><h2 className="h-section">{t.h}</h2><p className="mt-4 max-w-xl text-lg">{t.p}</p></>}
        <div className={`grid gap-5 md:grid-cols-2 ${page ? "" : "mt-10"}`}>
          {card("Google", site.ratings.google.score, t.google)}{card("CARFAX", site.ratings.carfax.score, t.carfax)}
        </div>
        <div className="mt-14 grid gap-x-16 gap-y-12 lg:grid-cols-2">
          <div>
            <h3 className="text-3xl">{t.themesH}</h3>
            <ul className="mt-4 divide-y divide-jet/20 border-y border-jet/20 font-display text-2xl font-semibold">{t.themes.map((x) => <li key={x} className="py-3">{x}</li>)}</ul>
            <p className="mt-3 text-sm">{t.themesNote}</p>
          </div>
          <div>
            <h3 className="text-3xl">{t.quotesH}</h3>
            {googleQuotes.map((q) => <figure key={q} className="mt-5 border-l-4 border-racing pl-5"><blockquote lang="en" className="text-xl leading-relaxed">“{q}”</blockquote><figcaption className="mt-1 text-sm">{t.quoteSource}</figcaption></figure>)}
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Out lang={lang} to={site.links.maps} className="btn btn-dark">{t.read}</Out>
          <Out lang={lang} to={site.links.googleReview || site.links.maps} className="btn btn-red">{t.leave}</Out>
          <Out lang={lang} to={site.links.carfax} className="btn btn-dark">{t.carfaxCta}</Out>
        </div>
      </div>
    </section>
  );
}

export function Payment({ lang, page = false }: { lang: Lang; page?: boolean }) {
  const t = ui[lang].payment;
  return (
    <section className="bg-graphite">
      <div className={`shell grid gap-x-16 gap-y-10 py-20 lg:py-24 ${page ? "" : "lg:grid-cols-2 lg:items-center"}`}>
        {!page && <div><h2 className="h-section">{t.h}</h2><p className="mt-6 max-w-lg text-lg leading-relaxed text-white/85">{t.p}</p></div>}
        <div className={`border-t-6 border-metal bg-jet p-7 md:p-10 ${page ? "max-w-3xl" : ""}`}>
          <h3 className="text-4xl">{t.cardH}</h3>
          <p className="mt-4 mb-7 leading-relaxed text-white/85">{t.card}</p>
          <Out lang={lang} to={site.links.acima} className="btn btn-white">{t.cta}</Out>
          <p className="mt-6 text-sm leading-relaxed text-white/75">{t.fine}</p>
        </div>
      </div>
    </section>
  );
}

export function Location({ lang }: { lang: Lang }) {
  const t = ui[lang].contact;
  return (
    <section className="bg-jet">
      <div className="grid lg:grid-cols-2">
        <div className="px-5 py-20 md:px-10 lg:py-28 lg:pl-[max(2.5rem,calc((100vw-84rem)/2+2.5rem))]">
          <h2 className="h-section">{t.h}</h2>
          <address className="mt-8 text-lg leading-relaxed not-italic">
            <span className="block font-semibold">{site.name}</span>{site.address.street}, {site.address.city}, {site.address.state} {site.address.zip}
            <a href={site.phoneHref} className="mt-3 block font-display text-5xl font-bold hover:underline">{site.phone}</a>
          </address>
          <Hours lang={lang} />
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap"><QuoteBtn lang={lang} /><DirectionsBtn lang={lang} /></div>
        </div>
        <Map lang={lang} />
      </div>
    </section>
  );
}
export const Map = ({ lang }: { lang: Lang }) => <iframe title={ui[lang].contact.mapTitle} src={`${site.links.mapEmbed}&hl=${lang}`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen className="h-100 w-full border-0 bg-graphite lg:h-full lg:min-h-130" />;
export function Hours({ lang }: { lang: Lang }) {
  const t = ui[lang].contact;
  return (
    <div className="mt-7 max-w-md">
      <h3 className="text-2xl">{t.hours}</h3>
      <dl className="mt-2 divide-y divide-white/20 border-y border-white/20">{site.hours.rows.map((r) => <div key={r.day.en} className="flex justify-between gap-6 py-2.5"><dt>{r.day[lang]}</dt><dd className="font-semibold">{r.time[lang]}</dd></div>)}</dl>
      <p className="mt-2.5 text-sm text-white/75">{t.hoursNote}</p>
    </div>
  );
}

export function FaqSection({ lang, items, title, all }: { lang: Lang; items: { q: string; a: string }[]; title: string; all?: boolean }) {
  return (
    <section className="on-light bg-wall text-jet">
      <div className="shell grid gap-x-16 gap-y-8 py-20 lg:grid-cols-[1fr_1.6fr] lg:py-28">
        <div><h2 className="h-section">{title}</h2>{all && <Link href={href(lang, "/faq")} className="link mt-6 inline-block py-2 text-lg font-medium">{ui[lang].faqAll}</Link>}</div>
        <Faq items={items} />
      </div>
    </section>
  );
}

export function ServiceDetail({ lang, slug, image = true }: { lang: Lang; slug: string; image?: boolean }) {
  const s = getService(slug), t = ui[lang];
  return (
    <>
      <section className="bg-jet">
        <div className={`shell grid gap-x-16 gap-y-12 py-20 lg:py-24 ${image ? "lg:grid-cols-2" : ""}`}>
          {image && <div className="relative aspect-[4/3] overflow-hidden lg:aspect-auto lg:min-h-120"><Image src={s.image} alt={s.alt[lang]} fill sizes="(min-width:64rem) 50vw, 100vw" className="object-cover" /></div>}
          <div className={image ? "" : "grid gap-x-16 md:grid-cols-2"}>
            <div>
              <h2 className="text-4xl md:text-5xl">{t.service.includes}</h2>
              <ul className="mt-5 divide-y divide-white/20 border-y border-white/20 text-lg">{s.items.map((i) => <li key={i.en} className="py-3">{i[lang]}</li>)}</ul>
            </div>
            <div className={image ? "mt-12" : "mt-12 md:mt-0"}>
              <h2 className="text-4xl md:text-5xl">{t.service.signs}</h2>
              <ul className="mt-5 grid gap-3 text-lg">{s.signs.map((i) => <li key={i.en} className="flex gap-3.5"><span aria-hidden className="mt-1.5 h-4 w-1.5 shrink-0 -skew-x-20 bg-racing" />{i[lang]}</li>)}</ul>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-racing"><div className="shell flex flex-col gap-6 py-12 lg:flex-row lg:items-center lg:justify-between"><h2 className="text-5xl">{t.service.ready}</h2><div className="flex flex-col gap-3 sm:flex-row"><QuoteBtn lang={lang} service={s.slug} className="btn btn-white" label={t.cta.request} /><CallBtn label={t.cta.callFull} className="btn btn-dark" /></div></div></section>
      <FaqSection lang={lang} title={t.service.faq} items={s.faq.map((f) => ({ q: f.q[lang], a: f.a[lang] }))} />
    </>
  );
}
