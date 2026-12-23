import { getLang, pageMeta, type P } from "@/lib/seo";
import { ui } from "@/content/ui";
import { PageHead } from "@/components/ui";
import { QuoteBuilder } from "@/components/QuoteBuilder";

export const generateMetadata = pageMeta("quote", "/quote");
export default async function Page({ params }: P) {
  const lang = await getLang(params);
  return (<><PageHead h={ui[lang].quote.h} p={ui[lang].quote.p} /><section className="bg-jet"><div className="mx-auto w-full max-w-4xl px-5 py-14 md:py-20"><QuoteBuilder lang={lang} /></div></section></>);
}
