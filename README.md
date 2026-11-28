# SkyRoute Travels: Travel Agency Website + Admin Panel

A full-stack travel agency website built with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS v4**
and **MongoDB (Mongoose)**.

## Features

**Public website**
- Home, Destinations, Packages (search + category/destination filters), Package details, Services, About, Contact
- Booking form on each package (saved to the database, with a booking reference and WhatsApp follow-up)
- Contact form and newsletter signup (saved to the database, with spam protection)
- All content (packages, destinations, testimonials, agency details) comes from MongoDB

**Admin panel** at `/admin`
- Secure login (bcrypt-hashed password, signed httpOnly session cookie, protected routes)
- Dashboard: pending/confirmed bookings, booking value, unread messages, subscribers
- Bookings: filter by status, confirm / cancel / delete, call/email/WhatsApp the customer
- Packages: create, edit, delete, publish/hide, feature on the home page, day-by-day itinerary, image upload
- Destinations and Testimonials: full create/edit/delete
- Messages: read/unread, reply by email, delete
- Subscribers: list, remove, download as CSV
- Settings: agency name, phone, WhatsApp, email, address, map, social links, and change password

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Open `.env.local` and replace `<db_password>` in `MONGODB_URI` with your MongoDB Atlas password.
   (If the password contains special characters like `@ : / ? #`, URL-encode them, e.g. `@` → `%40`.)
3. In MongoDB Atlas → **Network Access**, allow your IP (for Vercel, allow `0.0.0.0/0`).
4. Run:
   ```bash
   npm run dev      # http://localhost:3000
   ```

On the first run with an empty database, the app automatically:
- creates the admin account from `ADMIN_EMAIL` / `ADMIN_PASSWORD`, and
- inserts the sample destinations, packages and testimonials (from `src/lib/data.ts`).

Then log in at **http://localhost:3000/admin** and change the password from **Settings**.

## Environment variables

| Name | What it is |
| --- | --- |
| `MONGODB_URI` | MongoDB connection string (database name `travel-agency`) |
| `AUTH_SECRET` | Long random string used to sign admin sessions |
| `ADMIN_EMAIL` | Email of the first admin (only used when no admin exists yet) |
| `ADMIN_PASSWORD` | Password of the first admin (only used when no admin exists yet) |

`.env.local` is git-ignored. `.env.example` shows the format.

## Deploy on Vercel

1. Push the code to GitHub and import the repo on [vercel.com](https://vercel.com).
2. In **Project → Settings → Environment Variables**, add `MONGODB_URI`, `AUTH_SECRET`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`.
3. Deploy. Uploaded images are stored in MongoDB, so no extra storage service is needed.

## Project structure

```
src/
  app/
    (site)/          public pages (share the navbar/footer layout)
    admin/           admin panel: login, (panel)/ pages, actions.ts (server actions)
    api/             bookings, contact, subscribe, media/[id], admin/upload, admin/subscribers
  components/        website components; components/admin/ for the admin UI
  lib/               db connection, queries, auth/session, seed, types, helpers
  models/            Mongoose models
  middleware.ts      protects /admin and /api/admin
public/images/       built-in photos (Unsplash)
```

## Notes

- Photos in `public/images/` are from Unsplash. New images can be uploaded from the admin panel.
- Brand colours are in `src/app/globals.css` (`--color-brand-*`, `--color-accent-*`).
- Fonts are self-hosted from npm, so builds don't depend on Google Fonts.
