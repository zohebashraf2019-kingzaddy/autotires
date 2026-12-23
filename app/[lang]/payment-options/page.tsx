import { getLang, pageMeta, type P } from "@/lib/seo";
import { ui } from "@/content/ui";
import { CallBtn, PageHead, QuoteBtn } from "@/components/ui";
import { Payment } from "@/components/sections";

export const generateMetadata = pageMeta("payment", "/payment-options");
export default async function Page({ params }: P) {
  const lang = await getLang(params);
  const t = ui[lang].payment;
  return (
    <>
      <PageHead h={t.h} p={t.p} />
      <Payment lang={lang} page />
      <section className="on-light bg-wall text-jet"><div className="shell py-20"><h2 className="h-section">{t.stepsH}</h2>
        <ol className="mt-10 grid gap-8 md:grid-cols-3">{t.steps.map(([h, p], i) => <li key={h} className="border-t-6 border-racing pt-5"><h3 className="text-3xl">{i + 1}. {h}</h3><p className="mt-2 leading-relaxed">{p}</p></li>)}</ol>
        <div className="mt-12 flex flex-col gap-3 sm:flex-row"><QuoteBtn lang={lang} /><CallBtn label={ui[lang].cta.callFull} className="btn btn-dark" /></div></div></section>
    </>
  );
}
