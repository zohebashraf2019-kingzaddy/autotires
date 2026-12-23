import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "@fontsource/barlow-condensed/600.css";
import "@fontsource/barlow-condensed/700.css";
import "@fontsource-variable/inter";
import "../globals.css";
import { MotionConfig } from "@/components/Motion";
import { langs } from "@/lib/i18n";
import { siteLive, siteUrl } from "@/lib/site";
import { businessLd, getLang, type P } from "@/lib/seo";
import { ui } from "@/content/ui";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/ui";

export const generateStaticParams = () => langs.map((lang) => ({ lang }));
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  robots: siteLive ? { index: true, follow: true } : { index: false, follow: false },
  verification: process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : undefined,
  formatDetection: { telephone: false },
};
export const viewport: Viewport = { themeColor: "#090909", colorScheme: "dark", viewportFit: "cover" };

export default async function Layout({ children, params }: P & { children: React.ReactNode }) {
  const lang = await getLang(params);
  const ga = process.env.NEXT_PUBLIC_GA_ID;
  return (
    <html lang={lang} data-scroll-behavior="smooth">
      <body>
        <a href="#main" className="btn btn-white fixed top-2 left-2 z-50 -translate-y-24 focus:translate-y-0">{ui[lang].skip}</a>
        <MotionConfig reducedMotion="user">
          <Header lang={lang} />
          <main id="main" tabIndex={-1} className="outline-none">{children}</main>
          <Footer lang={lang} />
        </MotionConfig>
        <JsonLd data={businessLd} />
        {ga && <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ga)}`} strategy="afterInteractive" />
          <Script id="ga" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config',${JSON.stringify(ga)});`}</Script>
        </>}
      </body>
    </html>
  );
}
