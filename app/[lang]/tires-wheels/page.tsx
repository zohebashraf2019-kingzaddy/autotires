import { getLang, pageMeta, type P } from "@/lib/seo";
import { ui } from "@/content/ui";
import { PageHead } from "@/components/ui";
import { TireFinder } from "@/components/TireFinder";
import { WheelWall } from "@/components/WheelWall";
import { ServiceDetail } from "@/components/sections";

export const generateMetadata = pageMeta("tires", "/tires-wheels");
export default async function Page({ params }: P) {
  const lang = await getLang(params);
  return (<><PageHead {...ui[lang].tiresPage} /><TireFinder lang={lang} /><WheelWall lang={lang} /><ServiceDetail lang={lang} slug="tires-wheels" /></>);
}
