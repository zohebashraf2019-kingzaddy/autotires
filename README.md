# Auto Tires and Service | Website

Bilingual (English and Spanish) website for Auto Tires and Service, 1120 Kietzke Ln, Reno, NV.
Built by Nexora Digital LLC with Next.js, React, TypeScript, Tailwind CSS and Framer Motion.

## Run it on your computer

Needs Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000. Spanish is at http://localhost:3000/es.

## Put it on Vercel

1. In Vercel, choose **Add New > Project** and import this repository.
2. Keep the default settings (Next.js is detected) and click **Deploy**.
3. Add the environment variables below under **Settings > Environment Variables**, then redeploy.

Every push to `main` redeploys the site.

## Turn on the forms

Until the first three variables are set, both forms tell the customer that nothing was sent and to call. They never show a false success message.

| Variable | What it does |
| --- | --- |
| `RESEND_API_KEY` | API key from [resend.com](https://resend.com) |
| `FORMS_TO_EMAIL` | Where requests go. Separate several with commas |
| `FORMS_FROM_EMAIL` | Sender on a domain verified in Resend, e.g. `Auto Tires Website <quotes@yourdomain.com>` |
| `SITE_LIVE` | Set to `true` on launch day. Until then the site asks search engines not to index it |
| `NEXT_PUBLIC_SITE_URL` | The final address, e.g. `https://example.com` (no slash at the end) |
| `NEXT_PUBLIC_GA_ID` | Optional Google Analytics ID (`G-...`) |
| `GOOGLE_SITE_VERIFICATION` | Optional Search Console code |
| `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` | Optional. Shares rate limits across servers |

Send yourself a test quote with a photo after setting these.

## Change things

| To change | Edit |
| --- | --- |
| Phone, address, hours, ratings, links | `lib/site.ts` |
| "Get my quote" to "Get my free quote" | `approvals.freeQuote` in `lib/site.ts` |
| Direct Google review link | `links.googleReview` in `lib/site.ts` |
| Services, symptoms, service questions | `content/services.ts` |
| Headlines, buttons, page titles | `content/ui.ts` |
| Main FAQ | `content/faqs.ts` |
| Showroom wheels, gallery, before-and-after pairs | `content/media.ts` |
| Staff ("Meet our team" appears once filled in) | `content/team.ts` |
| Privacy policy and terms | `content/legal.ts` |

Hours also appear as text in `content/faqs.ts`.

**Add a gallery photo:** put the file in `public/images`, then add a line to `gallery` in `content/media.ts` with its width, height, category and description. Empty categories (lift kits, trucks and SUVs) stay hidden until they have a photo.

**Replace the hero video:** swap `public/video/hero-desktop.mp4` (16:9) and `public/video/hero-mobile.mp4` (9:16), and the matching `hero-*-poster.jpg` files in `public/images`. Keep each clip under about 3 MB with no sound.

## Confirm with the owner before launch

- [ ] Business hours. Google shows Mon-Sat 8-5, other directories differ
- [ ] "Free quote" wording
- [ ] "Se habla español" (taken from the shop's front window)
- [ ] Every listed service, including transmission and exhaust
- [ ] Payment options and the Acima relationship
- [ ] Email address for requests
- [ ] Permission to use the photos, videos, logo and review excerpts
- [ ] Privacy policy and terms (starter text, not legal advice)

## How the forms are protected

Server-side validation, same-origin check, hidden spam trap, minimum fill time, limit of 5 requests per 10 minutes per visitor, and photo limits (3 files, 4 MB total, real JPG/PNG/WebP contents only). Photos are shrunk in the browser, which also strips location data. Keys stay on the server.
