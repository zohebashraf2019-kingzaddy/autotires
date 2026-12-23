import { getLang, pageMeta, type P } from "@/lib/seo";
import { ui } from "@/content/ui";
import { PageHead } from "@/components/ui";
import { Gallery } from "@/components/Gallery";

export const generateMetadata = pageMeta("gallery", "/gallery");
export default async function Page({ params }: P) {
  const lang = await getLang(params);
  return (<><PageHead h={ui[lang].gallery.h} p={ui[lang].gallery.p} /><Gallery lang={lang} /></>);
}
