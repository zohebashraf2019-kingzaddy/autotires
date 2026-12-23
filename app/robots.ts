import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";
// Pages stay crawlable before launch so search engines can see the "noindex" tag (see SITE_LIVE).
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/", disallow: "/api/" }, sitemap: `${siteUrl}/sitemap.xml` };
}
