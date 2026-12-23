import type { Metadata } from "next";
import { href, isLang, type Lang } from "./i18n";
import { site, siteUrl } from "./site";
import { ui } from "@/content/ui";
import { notFound } from "next/navigation";

export type P = { params: Promise<{ lang: string }> };
export async function getLang(p: P["params"]): Promise<Lang> {
  const { lang } = await p;
  if (!isLang(lang)) notFound();
  return lang;
}
export function meta(lang: Lang, path: string, title: string, description: string): Metadata {
  const abs = (l: Lang) => siteUrl + href(l, path);
  return {
    title, description,
    alternates: { canonical: abs(lang), languages: { en: abs("en"), es: abs("es"), "x-default": abs("en") } },
    openGraph: { type: "website", siteName: site.name, title, description, url: abs(lang), locale: lang === "es" ? "es_US" : "en_US", images: [{ url: "/images/og.jpg", width: 1200, height: 630, alt: site.name }] },
    twitter: { card: "summary_large_image", title, description, images: ["/images/og.jpg"] },
  };
}
/** Metadata for a page listed in content/ui.ts under "meta". */
export const pageMeta = (key: string, path: string) => async ({ params }: P) => {
  const lang = await getLang(params);
  return meta(lang, path, ...ui[lang].meta[key]);
};

export const businessLd = {
  "@context": "https://schema.org",
  "@type": ["AutoRepair", "TireShop", "LocalBusiness"],
  "@id": `${siteUrl}/#business`,
  name: site.name, url: siteUrl, telephone: site.phoneE164,
  image: `${siteUrl}/images/bays.jpg`, logo: `${siteUrl}/images/logo-full.png`,
  address: { "@type": "PostalAddress", streetAddress: site.address.street, addressLocality: site.address.city, addressRegion: site.address.state, postalCode: site.address.zip, addressCountry: "US" },
  areaServed: ["Reno, NV", "Sparks, NV"],
  hasMap: site.links.maps, sameAs: [site.links.facebook, site.links.carfax],
  openingHoursSpecification: [{ "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: site.hours.open, closes: site.hours.close }],
};
