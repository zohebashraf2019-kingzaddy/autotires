import { getLang, pageMeta, type P } from "@/lib/seo";
import { site } from "@/lib/site";
import { ui } from "@/content/ui";
import { CallBtn, DirectionsBtn, Facebook, Out, PageHead, QuoteBtn } from "@/components/ui";
import { Hours, Map } from "@/components/sections";
import { ContactForm } from "@/components/ContactForm";

export const generateMetadata = pageMeta("contact", "/contact");
export default async function Page({ params }: P) {
  const lang = await getLang(params);
  const t = ui[lang].contact;
  return (
    <>
      <PageHead h={t.h} p={t.p} />
      <section className="bg-jet"><div className="shell grid gap-x-16 gap-y-14 py-20 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <h2 className="text-5xl">{site.name}</h2>
          <address className="mt-4 text-lg leading-relaxed not-italic">{site.address.street}<br />{site.address.city}, {site.address.state} {site.address.zip}<br /><a href={site.phoneHref} className="mt-3 inline-block font-display text-5xl font-bold hover:underline">{site.phone}</a></address>
          {site.approvals.spanishSpoken && <p lang="es" className="mt-2 font-display text-2xl font-semibold">{t.spanish}</p>}
          <Hours lang={lang} />
          <div className="mt-8 grid gap-3 sm:justify-items-start"><CallBtn label={ui[lang].cta.call} className="btn btn-red" /><DirectionsBtn lang={lang} /><QuoteBtn lang={lang} className="btn btn-white" /></div>
          <Out lang={lang} to={site.links.facebook} className="link mt-6 inline-flex items-center gap-2 py-2"><Facebook /> {t.facebook}</Out>
        </div>
        <div><h2 className="mb-6 text-5xl">{t.formH}</h2><ContactForm lang={lang} /></div>
      </div></section>
      <Map lang={lang} />
    </>
  );
}
