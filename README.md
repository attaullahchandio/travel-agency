# SkyRoute Travels: Travel Agency Website (Frontend)

A demo travel agency website built with **Next.js 15 (App Router)**, **TypeScript** and **Tailwind CSS v4**.
It is frontend only: forms show a success message and do not send data anywhere yet.

## Pages

| Route | What it shows |
| --- | --- |
| `/` | Hero with search, stats, destinations, featured packages, why choose us, services, testimonials |
| `/destinations` | Destinations grouped by region |
| `/packages` | All packages with category filter and search (`?q=` and `?category=`) |
| `/packages/[slug]` | Package details: overview, highlights, day-by-day itinerary, included/excluded, booking form |
| `/services` | Services, 4-step booking process, FAQ |
| `/about` | Story, values, team |
| `/contact` | Contact form, contact details, Google Map |

There is also a floating WhatsApp button on every page, a mobile menu and a custom 404 page.

## Where to edit content

- `src/lib/site.ts`: agency name, phone, WhatsApp number, email, address, social links
- `src/lib/data.ts`: destinations, packages, services, testimonials, FAQs (sample data)

Photos (from Unsplash) are stored in `public/images/<id>.jpg`. To use a new photo, put the file in
`public/images/` and use its filename (without `.jpg`) as the id in `data.ts`.
Fonts (Plus Jakarta Sans + Playfair Display) are self-hosted from npm, so the build doesn't need Google Fonts.

Brand colours are defined in `src/app/globals.css` (`--color-brand-*`, `--color-accent-*`).

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Deploy on Vercel

1. Push this folder to a GitHub repository.
2. On [vercel.com](https://vercel.com), click **Add New → Project** and import the repository.
3. Vercel detects Next.js from `vercel.json`. Click **Deploy**.

Or use the CLI: `npm i -g vercel`, then run `vercel` (preview) or `vercel --prod`.

## Next steps (backend)

- Send booking and contact forms to email (Resend / Nodemailer) or a database
- Admin panel or CMS to manage packages
- Online payments
