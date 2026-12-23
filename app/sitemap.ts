import type { MetadataRoute } from "next";
import { href } from "@/lib/i18n";
import { siteUrl } from "@/lib/site";
import { services } from "@/content/services";
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [...new Set(["/", "/services", ...services.map((s) => s.path), "/payment-options", "/gallery", "/reviews", "/about", "/contact", "/quote", "/faq", "/privacy", "/terms"])];
  return paths.flatMap((p) => {
    const languages = { en: siteUrl + href("en", p), es: siteUrl + href("es", p) };
    return (["en", "es"] as const).map((l) => ({ url: languages[l], alternates: { languages } }));
  });
}
