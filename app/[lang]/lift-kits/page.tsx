import Image from "next/image";
import { getLang, pageMeta, type P } from "@/lib/seo";
import { ui } from "@/content/ui";
import { PageHead, QuoteBtn } from "@/components/ui";
import { ServiceDetail } from "@/components/sections";

export const generateMetadata = pageMeta("lifts", "/lift-kits");
export default async function Page({ params }: P) {
  const lang = await getLang(params);
  const t = ui[lang].show;
  return (
    <>
      <PageHead {...ui[lang].liftsPage} />
      <section className="bg-graphite">
        <div className="grid lg:grid-cols-2">
          <div className="relative min-h-80 lg:min-h-130"><Image src="/images/lift-closeup.jpg" alt="" fill sizes="(min-width:64rem) 50vw, 100vw" className="object-cover" /></div>
          <div className="flex flex-col items-start justify-center px-5 py-16 md:px-14"><h2 className="h-section">{t.liftH}</h2><p className="mt-5 mb-8 max-w-lg text-lg leading-relaxed text-white/85">{t.liftP}</p><QuoteBtn lang={lang} service="lift-kits-suspension" label={t.consult} /></div>
        </div>
      </section>
      <ServiceDetail lang={lang} slug="lift-kits-suspension" />
    </>
  );
}
