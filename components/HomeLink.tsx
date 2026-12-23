"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { barePath, href, type Lang } from "@/lib/i18n";

/** Goes to the homepage. Already there? Scrolls all the way back to the top. */
export function HomeLink({ lang, className, label, onNavigate, children }: { lang: Lang; className?: string; label?: string; onNavigate?: () => void; children: ReactNode }) {
  const home = barePath(usePathname()) === "/";
  return (
    <Link href={href(lang, "/")} aria-label={label} aria-current={home ? "page" : undefined} className={className}
      onClick={(e) => {
        onNavigate?.();
        if (!home || e.metaKey || e.ctrlKey || e.shiftKey) return;
        e.preventDefault();
        history.replaceState(history.state, "", href(lang, "/"));
        window.scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
      }}>
      {children}
    </Link>
  );
}
