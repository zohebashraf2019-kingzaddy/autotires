import { getLang, pageMeta, type P } from "@/lib/seo";
import { ui } from "@/content/ui";
import { PageHead } from "@/components/ui";
import { Bays } from "@/components/Bays";

export const generateMetadata = pageMeta("services", "/services");
export default async function Page({ params }: P) {
  const lang = await getLang(params);
  return (<><PageHead {...ui[lang].servicesPage} /><section className="bg-racing"><div className="shell py-20"><Bays lang={lang} level="h2" /></div></section></>);
}
