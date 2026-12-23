import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { MapPin, Phone } from "lucide-react";
import { href, type Lang } from "@/lib/i18n";
import { site } from "@/lib/site";
import { ui } from "@/content/ui";

export function Out({ to, lang, children, ...p }: { to: string; lang: Lang; children: ReactNode } & Omit<ComponentProps<"a">, "href">) {
  return (
    <a href={to} target="_blank" rel="noopener noreferrer" {...p}>
      {children}
      <span className="sr-only"> {ui[lang].cta.newTab}</span>
    </a>
  );
}

export const QuoteBtn = ({ lang, service, label, className = "btn btn-red" }: { lang: Lang; service?: string; label?: string; className?: string }) => (
  <Link href={href(lang, "/quote") + (service ? `?service=${service}` : "")} className={className}>
    {label ?? ui[lang].cta.quote}
  </Link>
);
export const CallBtn = ({ label, className = "btn btn-ghost" }: { label: string; className?: string }) => (
  <a href={site.phoneHref} className={className}>
    <Phone aria-hidden className="size-5 shrink-0" /> {label}
  </a>
);
export const DirectionsBtn = ({ lang, className = "btn btn-ghost" }: { lang: Lang; className?: string }) => (
  <Out to={site.links.directions} lang={lang} className={className}>
    <MapPin aria-hidden className="size-5 shrink-0" /> {ui[lang].cta.directions}
  </Out>
);

export const Facebook = ({ className = "size-5" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
    <path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.6 1.6-1.6h1.7V3.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H7.3v3.2h2.8V21z" />
  </svg>
);

export function PageHead({ h, p, children }: { h: string; p?: string; children?: ReactNode }) {
  return (
    <header className="carbon border-b-6 border-racing">
      <div className="shell pt-16 pb-14 md:pt-24 md:pb-20">
        {children}
        <h1 className="max-w-5xl text-[clamp(3rem,8.5vw,7rem)]">{h}</h1>
        {p && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/85">{p}</p>}
      </div>
    </header>
  );
}

export const JsonLd = ({ data }: { data: object }) => (
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />
);

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="border-t border-current/25">
      {items.map((f) => (
        <details key={f.q} className="group border-b border-current/25">
          <summary className="flex list-none items-center justify-between gap-6 py-5 font-display text-2xl font-semibold [&::-webkit-details-marker]:hidden">
            {f.q}
            <span aria-hidden className="relative size-5 shrink-0 text-racing">
              <span className="absolute inset-x-0 top-2 h-1 bg-current" />
              <span className="absolute inset-y-0 left-2 w-1 bg-current transition-transform group-open:scale-y-0" />
            </span>
          </summary>
          <p className="max-w-2xl pb-6 leading-relaxed opacity-85">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
