import type { L } from "./i18n";

/**
 * SINGLE SOURCE OF TRUTH for business details.
 * Change something here and it updates everywhere on the site.
 */
export const site = {
  name: "Auto Tires and Service",
  phone: "(775) 360-6808",
  phoneHref: "tel:+17753606808",
  phoneE164: "+1-775-360-6808",
  address: { street: "1120 Kietzke Ln", city: "Reno", state: "NV", zip: "89502" },

  // From the Google listing. Other directories differ: CONFIRM WITH OWNER.
  hours: {
    open: "08:00",
    close: "17:00",
    label: { en: "Mon–Sat, 8 AM – 5 PM", es: "Lun–Sáb, 8 AM – 5 PM" } as L,
    rows: [
      { day: { en: "Monday through Saturday", es: "Lunes a sábado" } as L, time: { en: "8 AM to 5 PM", es: "8 AM a 5 PM" } as L },
      { day: { en: "Sunday", es: "Domingo" } as L, time: { en: "Closed", es: "Cerrado" } as L },
    ],
  },

  // Ratings as of December 2026. Update these when the listings change.
  ratings: {
    google: { score: "4.8", count: 75 },
    carfax: { score: "4.4", count: 32 },
  },

  links: {
    facebook: "https://www.facebook.com/profile.php?id=61557971556480",
    maps: "https://www.google.com/maps/search/?api=1&query=Auto+Tires+and+Service+1120+Kietzke+Ln+Reno+NV",
    directions: "https://www.google.com/maps/dir/?api=1&destination=Auto+Tires+and+Service+1120+Kietzke+Ln+Reno+NV+89502",
    mapEmbed: "https://www.google.com/maps?q=Auto+Tires+and+Service,+1120+Kietzke+Ln,+Reno,+NV+89502&output=embed",
    carfax: "https://www.carfax.com/Reviews-Auto-Tires-and-Service-Reno-NV_6X1PAZ5001",
    acima: "https://locations.acima.com/nevada/reno/1120-kietzke-ln/",
    nexora: "https://www.nexoradigital.live",
    // Paste the direct "write a review" link from the Google Business Profile.
    // While empty, the button opens the Google listing instead.
    googleReview: "",
  },

  /** Things the owner has to approve. */
  approvals: {
    // true switches the main button to "Get my free quote".
    freeQuote: false,
    // The shop's own window reads "Se habla español".
    spanishSpoken: true,
  },
} as const;

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000")
).replace(/\/$/, "");
export const siteLive = process.env.SITE_LIVE === "true";
