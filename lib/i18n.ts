export const langs = ["en", "es"] as const;
export type Lang = (typeof langs)[number];
export type L = { en: string; es: string };

export const isLang = (v: string): v is Lang => (langs as readonly string[]).includes(v);
/** Public URL for a path: "/quote" -> "/quote" (en) or "/es/quote" (es). */
export const href = (lang: Lang, path: string) => (lang === "en" ? path : path === "/" ? "/es" : `/es${path}`);
/** Language-neutral path from a browser pathname. */
export const barePath = (pathname: string) => pathname.replace(/^\/(en|es)(?=\/|$)/, "") || "/";
