import { getLang, pageMeta, type P } from "@/lib/seo";
import { ui } from "@/content/ui";
import { faqs } from "@/content/faqs";
import { Hero } from "@/components/Hero";
import { TireFinder } from "@/components/TireFinder";
import { WheelWall } from "@/components/WheelWall";
import { BaysSection, FaqSection, Location, Payment, Reviews, Why } from "@/components/sections";

export const generateMetadata = pageMeta("home", "/");
export default async function Home({ params }: P) {
  const lang = await getLang(params);
  return (
    <>
      <Hero lang={lang} />
      <TireFinder lang={lang} />
      <BaysSection lang={lang} />
      <WheelWall lang={lang} />
      <Why lang={lang} />
      <Reviews lang={lang} />
      <Payment lang={lang} />
      <FaqSection lang={lang} title={ui[lang].faqH} all items={[1, 2, 4, 6, 10, 11].map((i) => ({ q: faqs[i].q[lang], a: faqs[i].a[lang] }))} />
      <Location lang={lang} />
    </>
  );
}
