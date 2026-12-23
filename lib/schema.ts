import { z } from "zod";
import { services } from "@/content/services";

const s = (max: number) => z.string().trim().max(max);
const opt = (max: number) => s(max).optional().default("");
const phone = s(30).refine((v) => { const n = v.replace(/\D/g, "").length; return n >= 10 && n <= 15; }, "phone");
const slugs = services.map((x) => x.slug) as [string, ...string[]];

export const vehicleYear = () => new Date().getFullYear() + 1;

const guard = { company_site: opt(200), started: z.coerce.number().default(0), lang: z.enum(["en", "es"]).default("en") };

export const quoteSchema = z.object({
  services: z.array(z.enum(slugs)).min(1, "services").max(slugs.length),
  year: s(4).refine((v) => /^\d{4}$/.test(v) && +v >= 1950 && +v <= vehicleYear(), "year"),
  make: s(40).min(1, "required"),
  model: s(60).min(1, "required"),
  trim: opt(60),
  mileage: opt(12),
  needs: opt(2000),
  symptoms: opt(1000),
  tireSize: opt(30),
  tireTypes: opt(200),
  quantity: opt(10),
  budget: opt(40),
  date: opt(10).refine((v) => !v || /^\d{4}-\d{2}-\d{2}$/.test(v), "date"),
  name: s(100).min(2, "required"),
  phone,
  email: s(200).pipe(z.email("email")),
  contactBy: z.enum(["phone", "email"]),
  consent: z.literal(true, "consent"),
  ...guard,
});
export type QuoteInput = z.input<typeof quoteSchema>;

export const contactSchema = z.object({
  name: s(100).min(2, "required"),
  email: s(200).pipe(z.email("email")),
  phone,
  service: opt(60),
  message: s(3000).min(5, "required"),
  consent: z.literal(true, "consent"),
  ...guard,
});

export const uploadRules = { maxFiles: 3, maxTotalBytes: 4 * 1024 * 1024, types: ["image/jpeg", "image/png", "image/webp"] };
