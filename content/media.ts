import type { L } from "@/lib/i18n";
const l = (en: string, es: string): L => ({ en, es });

/* ---------- Wheel showcase ----------
   Style groupings only. They are NOT a fitment claim. */
export type WheelTag = "trucks" | "suvs" | "cars";
export const wheels: { id: string; name: L; tags: WheelTag[] }[] = [
  { id: "gold", name: l("Gold ten-spoke", "Dorado de diez rayos"), tags: ["cars"] },
  { id: "mudder", name: l("Black and red off-road", "Off-road negro y rojo"), tags: ["trucks", "suvs"] },
  { id: "forged", name: l("Gloss black, milled windows", "Negro brillante con ventanas fresadas"), tags: ["trucks"] },
  { id: "star", name: l("Machined five-point star", "Estrella maquinada de cinco puntas"), tags: ["cars"] },
  { id: "beadlock", name: l("Bronze with black bolted ring", "Bronce con aro negro atornillado"), tags: ["trucks", "suvs"] },
  { id: "wire", name: l("Chrome wire", "Rayos de alambre cromados"), tags: ["cars"] },
  { id: "ultra", name: l("Black directional, milled accents", "Negro direccional con detalles fresados"), tags: ["trucks", "suvs"] },
  { id: "mesh", name: l("Black mesh, polished lip", "Malla negra con borde pulido"), tags: ["cars"] },
  { id: "chromelip", name: l("Black multi-spoke, deep lip", "Negro multirrayo de borde profundo"), tags: ["suvs"] },
  { id: "bronze", name: l("Machined bronze ten-spoke", "Bronce maquinado de diez rayos"), tags: ["cars", "suvs"] },
  { id: "silver", name: l("Silver twin-spoke", "Plateado de rayo doble"), tags: ["trucks", "suvs"] },
  { id: "blade", name: l("Machined black blade", "Aspas negras maquinadas"), tags: ["cars"] },
];

/* ---------- Gallery ----------
   Add a photo: drop it in /public/images and add a line here.
   A category filter appears by itself once it has at least one item. */
export type Cat = "shop" | "tires" | "wheels" | "repairs" | "lifts" | "trucks";
export type Media = { type: "image" | "video"; src: string; poster?: string; w: number; h: number; cat: Cat[]; alt: L };
export const gallery: Media[] = [
  { type: "image", src: "/images/bays.jpg", w: 2200, h: 1243, cat: ["shop", "repairs"], alt: l("Service bays along the red building, one with a vehicle on the lift", "Talleres del edificio rojo, uno con un vehículo en el elevador") },
  { type: "image", src: "/images/wall-gold.jpg", w: 1932, h: 2529, cat: ["wheels"], alt: l("Showroom wall with gold, chrome and black wheels", "Pared con rines dorados, cromados y negros") },
  { type: "video", src: "/video/showroom.mp4", poster: "/images/showroom-poster.jpg", w: 1280, h: 720, cat: ["shop", "wheels"], alt: l("A walk past the showroom wheel wall and checkered floor", "Recorrido por la pared de rines y el piso a cuadros") },
  { type: "image", src: "/images/street-sign.jpg", w: 2200, h: 1650, cat: ["shop"], alt: l("The Auto Tires and Service street sign", "El letrero de Auto Tires and Service") },
  { type: "image", src: "/images/rack-gold.jpg", w: 2200, h: 1825, cat: ["wheels"], alt: l("Bronze wheel glowing in the window display", "Rin color bronce iluminado en la ventana") },
  { type: "video", src: "/video/service-bays.mp4", poster: "/images/service-bays-poster.jpg", w: 720, h: 1280, cat: ["shop", "repairs"], alt: l("A look along the service bays to a vehicle on the lift", "Vista de los talleres hasta un vehículo elevado") },
  { type: "image", src: "/images/lift-closeup.jpg", w: 1080, h: 960, cat: ["repairs"], alt: l("Vehicle raised on the red scissor lift", "Vehículo elevado en el elevador rojo") },
  { type: "image", src: "/images/rack-offroad.jpg", w: 2200, h: 1630, cat: ["wheels"], alt: l("Off-road style wheels on chrome racks", "Rines estilo off-road en repisas cromadas") },
  { type: "image", src: "/images/canopy.jpg", w: 2200, h: 1233, cat: ["shop"], alt: l("The red canopy over the shop entrance", "El techo rojo sobre la entrada") },
  { type: "image", src: "/images/tire-stacks.jpg", w: 780, h: 590, cat: ["tires", "shop"], alt: l("Tires stacked against the red shop wall", "Llantas apiladas junto a la pared roja del taller") },
  { type: "image", src: "/images/wall-tall.jpg", w: 1932, h: 2436, cat: ["wheels"], alt: l("Wheel wall above the black-and-white checkered floor", "Pared de rines sobre el piso a cuadros") },
  { type: "image", src: "/images/storefront.jpg", w: 1805, h: 1258, cat: ["shop"], alt: l("Shop window listing tires, wheels, alignment, brakes and more", "Ventana con la lista de servicios del taller") },
  { type: "image", src: "/images/rack-chrome.jpg", w: 1947, h: 1932, cat: ["wheels"], alt: l("Machined, gold and black wheels on display", "Rines maquinados, dorados y negros en exhibición") },
  { type: "image", src: "/images/rack-black.jpg", w: 1444, h: 1932, cat: ["wheels"], alt: l("Gloss black wheels in the window", "Rines negro brillante en la ventana") },
  { type: "image", src: "/images/shop-corner.jpg", w: 1607, h: 926, cat: ["shop"], alt: l("The shop from the corner of the lot", "El taller desde la esquina del estacionamiento") },
];

/* Before-and-after sliders appear in the gallery once pairs are added:
   { before: "/images/x-before.jpg", after: "/images/x-after.jpg", alt: l("...", "...") } */
export const beforeAfter: { before: string; after: string; alt: L }[] = [];

/* Short excerpts shown on the shop's Google listing (December 2026). No names. */
export const googleQuotes = [
  "Very helpful,no hassle highly recommend for great price and tire quality.",
  "Great job, great prices, first-come-first serve, closed on Sundays",
];
