import { getLang, pageMeta, type P } from "@/lib/seo";
import { legal } from "@/content/legal";
import { LegalPage } from "@/components/LegalPage";

export const generateMetadata = pageMeta("privacy", "/privacy");
export default async function Page({ params }: P) {
  const lang = await getLang(params);
  return <LegalPage {...legal.privacy[lang]} />;
}
