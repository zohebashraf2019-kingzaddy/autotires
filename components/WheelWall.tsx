"use client";
import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { href, type Lang } from "@/lib/i18n";
import { ui } from "@/content/ui";
import { wheels, type WheelTag } from "@/content/media";
import { saveDraft } from "./quote-draft";
import { QuoteBtn } from "./ui";

export function WheelWall({ lang }: { lang: Lang }) {
  const t = ui[lang].show;
  const router = useRouter();
  const [f, setF] = useState<keyof typeof t.filters>("all");
  const list = f === "all" || f === "wheels" ? wheels : f === "lifts" ? [] : wheels.filter((w) => w.tags.includes(f as WheelTag));
  const ask = (name: string) => {
    saveDraft({ services: ["tires-wheels"], needs: lang === "es" ? `Me interesa un rin como este de la sala: ${name}` : `I'm interested in a wheel like this showroom one: ${name}`, step: 1 });
    router.push(href(lang, "/quote"));
  };
  return (
    <section className="on-light overflow-hidden bg-wall text-jet">
      <div className="shell pt-20 pb-16 lg:pt-28">
        <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr] lg:items-end">
          <h2 className="text-[clamp(3.2rem,9vw,8rem)] leading-[0.84]">{t.h}</h2>
          <p className="max-w-lg text-lg leading-relaxed">{t.p}</p>
        </div>
        <div role="group" aria-label={t.filterAria} className="mt-10 flex flex-wrap gap-x-7 border-b border-jet/25">
          {Object.entries(t.filters).map(([k, n]) => <button key={k} type="button" className="tab -mb-px" aria-pressed={f === k} onClick={() => setF(k as typeof f)}>{n}</button>)}
        </div>
        {f === "lifts" ? (
          <div className="mt-8 grid bg-jet text-white md:grid-cols-2">
            <div className="relative min-h-72"><Image src="/images/lift-closeup.jpg" alt="" fill sizes="(min-width:48rem) 50vw, 100vw" className="object-cover" /></div>
            <div className="p-8 md:p-12"><h3 className="text-5xl uppercase">{t.liftH}</h3><p className="mt-4 mb-8 leading-relaxed text-white/85">{t.liftP}</p><QuoteBtn lang={lang} service="lift-kits-suspension" label={t.consult} /></div>
          </div>
        ) : (
          <ul className="mt-8 grid grid-cols-2 gap-x-3 gap-y-6 sm:grid-cols-3 md:gap-x-5 lg:grid-cols-4 xl:grid-cols-6">
            <AnimatePresence mode="popLayout" initial={false}>
              {list.map((w) => (
                <motion.li key={w.id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
                  <button type="button" onClick={() => ask(w.name[lang])} className="group block w-full text-left">
                    <span className="relative block aspect-square overflow-hidden"><Image src={`/images/wheel-${w.id}.jpg`} alt="" fill sizes="(min-width:80rem) 200px, (min-width:64rem) 25vw, 50vw" className="object-cover transition-[rotate,scale] duration-700 group-hover:scale-110 group-hover:rotate-12" /></span>
                    <span className="mt-2.5 block font-display text-xl leading-tight font-semibold">{w.name[lang]}</span>
                    <span className="mt-1 inline-block py-1 text-sm underline decoration-racing decoration-2 underline-offset-4">{t.ask}</span>
                  </button>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        )}
        <p className="mt-8 max-w-2xl text-sm leading-relaxed">{t.note}</p>
      </div>
      <div aria-hidden className="checker" />
    </section>
  );
}
