"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Play, X } from "lucide-react";
import type { Lang } from "@/lib/i18n";
import { ui } from "@/content/ui";
import { beforeAfter, gallery, type Cat } from "@/content/media";

export function Gallery({ lang }: { lang: Lang }) {
  const t = ui[lang].gallery;
  const [cat, setCat] = useState<Cat | "all">("all");
  const [i, setI] = useState<number | null>(null);
  const dlg = useRef<HTMLDialogElement>(null);
  const reduce = useReducedMotion();
  const list = cat === "all" ? gallery : gallery.filter((m) => m.cat.includes(cat));
  const cats = (Object.keys(t.cats) as (Cat | "all")[]).filter((c) => c === "all" || gallery.some((m) => m.cat.includes(c)));
  const cur = i === null ? null : list[i];
  const move = (d: number) => setI((n) => (n === null ? n : (n + d + list.length) % list.length));
  useEffect(() => { if (cur && !dlg.current?.open) dlg.current?.showModal(); }, [cur]);

  return (
    <section className="bg-jet">
      <div className="shell py-14 lg:py-20">
        <div role="group" aria-label={t.filterAria} className="flex flex-wrap gap-x-7 border-b border-white/25">
          {cats.map((c) => <button key={c} type="button" className="tab -mb-px" aria-pressed={cat === c} onClick={() => setCat(c)}>{t.cats[c]}</button>)}
        </div>
        <ul className="mt-8 columns-1 gap-4 min-[30rem]:columns-2 lg:columns-3">
          {list.map((m, n) => (
            <li key={m.src} className="mb-4 break-inside-avoid">
              <button type="button" onClick={() => setI(n)} className="group relative block w-full overflow-hidden focus-visible:outline-offset-[-5px]">
                <Image src={m.poster ?? m.src} alt={m.alt[lang]} width={m.w} height={m.h} loading={n < 2 ? "eager" : "lazy"} sizes="(min-width:64rem) 33vw, (min-width:30rem) 50vw, 100vw" className="h-auto w-full transition-[scale] duration-500 group-hover:scale-[1.03]" />
                {m.type === "video" && <span className="absolute bottom-0 left-0 flex items-center gap-2 bg-racing px-4 py-2 font-display text-lg font-semibold"><Play aria-hidden className="size-5 fill-current" />{t.video}</span>}
              </button>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-white/75">{t.note}</p>
        {beforeAfter.length > 0 && <div className="mt-16"><h2 className="h-section mb-8">{t.ba}</h2><div className="grid gap-6 md:grid-cols-2">{beforeAfter.map((b) => <Compare key={b.before} {...b} lang={lang} />)}</div></div>}
      </div>
      <dialog ref={dlg} aria-label={t.h} onClose={() => setI(null)}
        onKeyDown={(e) => { if ((e.target as HTMLElement).tagName === "VIDEO") return; if (e.key === "ArrowRight") move(1); if (e.key === "ArrowLeft") move(-1); }}
        className="fixed inset-0 size-full bg-jet text-white backdrop:bg-black">
        {cur && (
          <div className="flex size-full flex-col">
            <div className="flex items-center justify-between px-4 py-3"><span className="tabular-nums">{i! + 1} / {list.length}</span><button type="button" autoFocus onClick={() => dlg.current?.close()} className="grid size-12 place-items-center"><X aria-hidden className="size-7" /><span className="sr-only">{t.close}</span></button></div>
            <motion.div key={cur.src} className="relative min-h-0 grow touch-pan-y" initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} drag={cur.type === "image" ? "x" : false} dragConstraints={{ left: 0, right: 0 }} dragElastic={0.25}
              onDragEnd={(_, d) => { if (Math.abs(d.offset.x) > 70) move(d.offset.x < 0 ? 1 : -1); }}>
              {cur.type === "video" ? <video src={cur.src} poster={cur.poster} controls autoPlay={!reduce} muted loop playsInline aria-label={cur.alt[lang]} className="size-full object-contain" /> : <Image src={cur.src} alt={cur.alt[lang]} fill sizes="100vw" quality={85} draggable={false} className="object-contain" />}
            </motion.div>
            <div className="flex items-center gap-3 px-4 py-3">
              <button type="button" onClick={() => move(-1)} className="grid size-12 shrink-0 place-items-center bg-white/10 hover:bg-racing"><ChevronLeft aria-hidden /><span className="sr-only">{t.prev}</span></button>
              <p className="grow text-center text-sm md:text-base" aria-live="polite">{cur.alt[lang]}</p>
              <button type="button" onClick={() => move(1)} className="grid size-12 shrink-0 place-items-center bg-white/10 hover:bg-racing"><ChevronRight aria-hidden /><span className="sr-only">{t.next}</span></button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}

function Compare({ before, after, alt, lang }: (typeof beforeAfter)[number] & { lang: Lang }) {
  const t = ui[lang].gallery;
  const [x, setX] = useState(50);
  return (
    <div className="relative aspect-[4/3] overflow-hidden has-focus-visible:outline-3">
      <Image src={after} alt={`${t.after}: ${alt[lang]}`} fill sizes="50vw" className="object-cover" />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - x}% 0 0)` }}><Image src={before} alt={`${t.before}: ${alt[lang]}`} fill sizes="50vw" className="object-cover" /></div>
      <div aria-hidden className="absolute inset-y-0 w-1 bg-racing" style={{ left: `${x}%` }} />
      <input type="range" min={0} max={100} value={x} onChange={(e) => setX(+e.target.value)} aria-label={t.slide} className="absolute inset-0 size-full cursor-ew-resize opacity-0" />
    </div>
  );
}
