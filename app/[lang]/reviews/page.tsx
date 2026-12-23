import { getLang, pageMeta, type P } from "@/lib/seo";
import { ui } from "@/content/ui";
import { PageHead } from "@/components/ui";
import { Location, Reviews } from "@/components/sections";

export const generateMetadata = pageMeta("reviews", "/reviews");
export default async function Page({ params }: P) {
  const lang = await getLang(params);
  return (<><PageHead h={ui[lang].reviews.h} p={ui[lang].reviews.p} /><Reviews lang={lang} page /><Location lang={lang} /></>);
}
