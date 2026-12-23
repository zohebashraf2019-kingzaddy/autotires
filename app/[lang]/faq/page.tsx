import { getLang, pageMeta, type P } from "@/lib/seo";
import { ui } from "@/content/ui";
import { faqs } from "@/content/faqs";
import { CallBtn, Faq, JsonLd, PageHead, QuoteBtn } from "@/components/ui";

export const generateMetadata = pageMeta("faq", "/faq");
export default async function Page({ params }: P) {
  const lang = await getLang(params);
  const items = faqs.map((f) => ({ q: f.q[lang], a: f.a[lang] }));
  return (
    <>
      <PageHead {...ui[lang].faqPage} />
      <section className="on-light bg-wall text-jet"><div className="mx-auto max-w-4xl px-5 py-20"><Faq items={items} /><div className="mt-10 flex flex-col gap-3 sm:flex-row"><CallBtn label={ui[lang].cta.callFull} className="btn btn-dark" /><QuoteBtn lang={lang} /></div></div></section>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: items.map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.a } })) }} />
    </>
  );
}
