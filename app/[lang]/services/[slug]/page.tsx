import Link from "next/link";
import { notFound } from "next/navigation";
import { href, isLang } from "@/lib/i18n";
import { meta } from "@/lib/seo";
import { site, siteUrl } from "@/lib/site";
import { ui } from "@/content/ui";
import { services } from "@/content/services";
import { JsonLd, PageHead } from "@/components/ui";
import { ServiceDetail } from "@/components/sections";
import { Bays } from "@/components/Bays";

type Props = { params: Promise<{ lang: string; slug: string }> };
const own = services.filter((s) => s.path.startsWith("/services/"));
export const dynamicParams = false;
export const generateStaticParams = () => own.map((s) => ({ slug: s.slug }));
async function load(params: Props["params"]) {
  const { lang, slug } = await params;
  const s = own.find((x) => x.slug === slug);
  if (!s || !isLang(lang)) notFound();
  return { lang, s };
}
export async function generateMetadata({ params }: Props) {
  const { lang, s } = await load(params);
  return meta(lang, s.path, `${s.title[lang]} | ${site.name}`, `${s.body[lang]} ${site.phone}`);
}
export default async function Page({ params }: Props) {
  const { lang, s } = await load(params);
  const t = ui[lang].service;
  const crumbs: [string, string][] = [[t.home, "/"], [t.services, "/services"], [s.name[lang], s.path]];
  return (
    <>
      <PageHead h={s.name[lang]} p={s.body[lang]}>
        <nav aria-label={t.services} className="mb-6"><Link href={href(lang, "/services")} className="link inline-block py-1">{ui[lang].bays.all}</Link></nav>
      </PageHead>
      <ServiceDetail lang={lang} slug={s.slug} />
      <section className="bg-racing"><div className="shell py-20"><h2 className="h-section mb-10">{t.others}</h2><Bays lang={lang} skip={s.slug} /></div></section>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Service", name: s.name[lang], description: s.body[lang], url: siteUrl + href(lang, s.path), areaServed: ["Reno, NV", "Sparks, NV"], provider: { "@id": `${siteUrl}/#business` } }} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: crumbs.map(([name, p], i) => ({ "@type": "ListItem", position: i + 1, name, item: siteUrl + href(lang, p) })) }} />
    </>
  );
}
