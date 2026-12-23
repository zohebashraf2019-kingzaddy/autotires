import { PageHead } from "./ui";
export function LegalPage({ h, updated, body }: { h: string; updated: string; body: string[][] }) {
  return (<><PageHead h={h} p={updated} /><div className="mx-auto max-w-3xl space-y-10 px-5 py-20 text-lg leading-relaxed text-white/90">{body.map(([t, ...ps]) => <section key={t}><h2 className="mb-3 text-3xl text-white">{t}</h2>{ps.map((p) => <p key={p} className="mt-3">{p}</p>)}</section>)}</div></>);
}
