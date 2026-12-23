import Image from "next/image";
import { getLang, pageMeta, type P } from "@/lib/seo";
import { ui } from "@/content/ui";
import { team } from "@/content/team";
import { PageHead } from "@/components/ui";
import { Location } from "@/components/sections";

export const generateMetadata = pageMeta("about", "/about");
export default async function Page({ params }: P) {
  const lang = await getLang(params);
  const t = ui[lang].about;
  const blocks = [[t.approachH, t.approach], [t.servicesH, t.services], [t.commitH, t.commit], [t.locationH, t.location]];
  return (
    <>
      <PageHead h={t.h} />
      <section className="bg-jet"><div className="shell grid gap-x-16 gap-y-12 py-20 lg:grid-cols-2 lg:items-center">
        <div className="space-y-5 text-lg leading-relaxed text-white/90">{t.p.map((x) => <p key={x}>{x}</p>)}</div>
        <Image src="/images/street-sign.jpg" alt={lang === "es" ? "Letrero de Auto Tires and Service en Kietzke Lane" : "Auto Tires and Service street sign on Kietzke Lane"} width={2200} height={1650} sizes="(min-width:64rem) 50vw, 100vw" className="h-auto w-full" />
      </div></section>
      <section className="on-light bg-wall text-jet"><div className="shell grid gap-x-14 gap-y-12 py-20 md:grid-cols-2">{blocks.map(([h, p]) => <div key={h}><h2 className="text-4xl md:text-5xl">{h}</h2><p className="mt-4 max-w-lg text-lg leading-relaxed">{p}</p></div>)}</div></section>
      {team.length > 0 && <section className="bg-graphite"><div className="shell py-20"><h2 className="h-section">{lang === "es" ? "Conozca al equipo" : "Meet our team"}</h2><ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{team.map((m) => <li key={m.name}><Image src={m.photo} alt="" width={600} height={750} className="aspect-[4/5] w-full object-cover" /><h3 className="mt-3 text-2xl">{m.name}</h3><p>{m.role[lang]}</p></li>)}</ul></div></section>}
      <Location lang={lang} />
    </>
  );
}
