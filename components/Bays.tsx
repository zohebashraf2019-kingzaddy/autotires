"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { href, type Lang } from "@/lib/i18n";
import { services } from "@/content/services";
import { ServiceIcon } from "./ServiceIcon";

/** The shop's own building: painted labels over roll-up doors that open on hover, focus or scroll. */
export function Bays({ lang, skip, level = "h3" }: { lang: Lang; skip?: string; level?: "h2" | "h3" }) {
  const ref = useRef<HTMLUListElement>(null);
  const H = level;
  useEffect(() => {
    if (matchMedia("(hover: hover)").matches) return;
    const io = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle("is-open", e.isIntersecting)), { rootMargin: "-30% 0px -25% 0px" });
    ref.current?.querySelectorAll(".bay").forEach((b) => io.observe(b));
    return () => io.disconnect();
  }, []);
  const list = services.filter((s) => s.slug !== skip);
  return (
    <ul ref={ref} className="grid grid-cols-2 gap-x-3.5 gap-y-8 sm:gap-x-6 sm:gap-y-10 lg:grid-cols-3 xl:grid-cols-5">
      {list.map((s) => (
        <li key={s.slug}>
          <Link href={href(lang, s.path)} className="bay flex h-full flex-col">
            <H className="mb-3 text-center text-[1.6rem] leading-none sm:text-[2rem] uppercase">{s.bay[lang]}</H>
            <span className="bay-open">
              <Image src={s.image} alt="" fill sizes="(min-width:80rem) 250px, (min-width:64rem) 33vw, 50vw" className="object-cover" />
              <span aria-hidden className="door"><span className="absolute inset-x-0 bottom-[7%] grid place-items-center text-jet"><ServiceIcon name={s.icon} className="bay-icon size-8 sm:size-10" /></span><span className="door-windows"><i /><i /><i /></span></span>
            </span>
            <span className="grow border-b-10 border-racing-deep bg-metal px-3 py-3 text-[0.94rem] leading-snug sm:px-4 sm:py-4 sm:text-base font-medium text-jet">{s.short[lang]}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
