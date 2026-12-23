"use client";
export type Draft = Partial<Record<"year" | "make" | "model" | "trim" | "tireSize" | "tireTypes" | "quantity" | "needs", string>> & { services?: string[]; step?: number };
const KEY = "ats-quote-draft";
/** Hands tire finder choices to the quote builder in this tab only. */
export function saveDraft(d: Draft) { try { sessionStorage.setItem(KEY, JSON.stringify(d)); } catch { /* storage blocked: the builder just starts empty */ } }
export function takeDraft(): Draft | null {
  try { const v = sessionStorage.getItem(KEY); sessionStorage.removeItem(KEY); return v ? (JSON.parse(v) as Draft) : null; } catch { return null; }
}

const makes = ["Acura", "Audi", "BMW", "Buick", "Cadillac", "Chevrolet", "Chrysler", "Dodge", "Fiat", "Ford", "Genesis", "GMC", "Honda", "Hyundai", "Infiniti", "Jaguar", "Jeep", "Kia", "Land Rover", "Lexus", "Lincoln", "Mazda", "Mercedes-Benz", "Mini", "Mitsubishi", "Nissan", "Pontiac", "Porsche", "Ram", "Rivian", "Saturn", "Scion", "Subaru", "Tesla", "Toyota", "Volkswagen", "Volvo"];
export function MakeInput({ id, label, value, invalid, describedBy, onChange }: { id: string; label: string; value: string; invalid?: boolean; describedBy?: string; onChange: (v: string) => void }) {
  return (
    <>
      <label className="field-label" htmlFor={id}>{label}</label>
      <input id={id} list={id + "list"} className="field" maxLength={40} autoComplete="off" value={value} aria-invalid={invalid} aria-describedby={invalid ? describedBy : undefined} onChange={(e) => onChange(e.target.value)} />
      <datalist id={id + "list"}>{makes.map((m) => <option key={m} value={m} />)}</datalist>
    </>
  );
}
