"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Pause, Play } from "lucide-react";
import { href, type Lang } from "@/lib/i18n";
import { site } from "@/lib/site";
import { ui } from "@/content/ui";
import { CallBtn, QuoteBtn } from "./ui";

export function Hero({ lang }: { lang: Lang }) {
  const t = ui[lang].hero;
  const ref = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();
  const [src, setSrc] = useState<string>();
  const [playing, setPlaying] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);

  // Only fetch the clip that suits this screen, and none for reduced motion or data saver.
  useEffect(() => {
    const saver = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (saver || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setSrc(matchMedia("(max-width: 767px)").matches ? "/video/hero-mobile.mp4" : "/video/hero-desktop.mp4");
  }, []);
  const toggle = () => { const v = video.current; if (v) { if (v.paused) void v.play(); else v.pause(); } };

  return (
    <section ref={ref} className="relative isolate overflow-hidden bg-jet">
      <motion.div style={reduce ? undefined : { y }} className="absolute inset-0 -z-10">
        <Image src="/images/hero-desktop-poster.jpg" alt="" fill preload sizes="100vw" className="hidden object-cover md:block" />
        <Image src="/images/hero-mobile-poster.jpg" alt="" fill loading="eager" sizes="100vw" className="object-cover md:hidden" />
        {src && <video ref={video} src={src} muted autoPlay loop playsInline aria-hidden tabIndex={-1} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} className="absolute inset-0 size-full object-cover" />}
      </motion.div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-jet/45 md:bg-transparent md:bg-[linear-gradient(100deg,#090909e6_8%,#090909bf_42%,#0909091a_80%)]" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-2/3 bg-linear-to-t from-jet via-jet/70 md:h-1/2 md:via-jet/40 to-transparent" />

      <div className="shell flex min-h-[calc(100svh-11.5rem)] flex-col justify-end pt-28 pb-10 md:min-h-[min(46rem,calc(100svh-7.5rem))] md:pt-20 md:pb-14">
        <p className="flex items-center gap-3 font-display text-lg font-semibold md:text-2xl"><span aria-hidden className="stripes h-5 w-10 shrink-0" />{t.eyebrow}</p>
        <h1 className="mt-4 text-[clamp(3.3rem,10.4vw,9rem)] leading-[0.84]"><span className="block">{t.h1[0]}</span><span className="block">{t.h1[1]}</span></h1>
        <p className="mt-6 max-w-xl leading-relaxed text-white/90 md:text-lg">{t.text}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <QuoteBtn lang={lang} label={t.primary} className="btn btn-red text-2xl" />
          <Link href={href(lang, "/services")} className="btn btn-white">{t.secondary}</Link>
          <CallBtn label={ui[lang].cta.callFull} />
        </div>
        {src && (
          <button type="button" onClick={toggle} className="absolute top-5 right-5 grid size-11 place-items-center bg-jet/70 hover:bg-jet md:top-auto md:right-10 md:bottom-28">
            {playing ? <Pause aria-hidden className="size-5" /> : <Play aria-hidden className="size-5" />}
            <span className="sr-only">{playing ? t.pause : t.play}</span>
          </button>
        )}
      </div>
      <div className="border-t border-white/20 bg-jet">
        <ul className="shell grid grid-cols-2 gap-x-6 gap-y-3 py-5 font-display text-lg font-semibold sm:grid-cols-3 lg:flex lg:justify-between lg:text-xl">
          {t.trust.map((x) => <li key={x} className="flex items-center gap-2.5"><span aria-hidden className="h-4 w-1.5 -skew-x-20 bg-racing" />{x}</li>)}
        </ul>
      </div>
    </section>
  );
}
