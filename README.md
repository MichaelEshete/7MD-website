# 7MD Corporation website

MERN stack: **React + Tailwind** frontend, **Express + MongoDB** backend.

```
client/          React 19, React Router 7, Tailwind CSS v4 (Vite)
  public/assets/ images, fonts, tibeb bands, logo
  src/pages/     one component per page
  src/components/ header, footer, contact form, loom, cloth, threads…
  src/admin/     enquiry inbox at /admin (loaded only when visited)
  src/index.css  Tailwind theme (brand colours, fonts) + textile components
server/          Express API + Mongoose models; serves the built React app
shared/          page titles/descriptions and enquiry rules used by both sides
legacy/          the previous static HTML version, for reference only
```

## Run it locally

Needs Node 20+ and Docker (for MongoDB).

```bash
npm install            # installs server and client dependencies
cp .env.example .env   # then set ADMIN_PASSWORD and SESSION_SECRET
npm run db:up          # MongoDB 7 in Docker on 127.0.0.1:27017
npm run dev            # API on :3000, site with hot reload on http://localhost:5173
```

Production-style, single process: `npm run build && npm start` → http://localhost:3000

## API

| Method | Path | |
|---|---|---|
| POST | `/api/enquiries` | contact form (JSON); validated, rate-limited, honeypot |
| POST | `/api/admin/login` · `/logout` | signed HttpOnly cookie session |
| GET | `/api/admin/enquiries?status=&q=&p=` | inbox list with counts and paging |
| PATCH / DELETE | `/api/admin/enquiries/:id` | change status / delete |
| GET | `/api/admin/enquiries.csv` | export |
| GET | `/healthz` | up while MongoDB is reachable |

The server fills each page's `<title>`, description and link-preview tags before sending the React app,
so WhatsApp/LinkedIn previews and search engines see the right text. Old `/page.html` links redirect.

## Tests

```bash
npm test                                                     # in-memory MongoDB (downloads mongod once)
TEST_MONGODB_URI=mongodb://127.0.0.1:27017/7md-test npm test  # or use the Docker one
```

## Deploy

```bash
docker compose up -d --build                    # MongoDB + site on 127.0.0.1:3000
docker compose --profile https up -d --build    # plus Caddy with automatic HTTPS (set DOMAIN in .env)
```

### Vercel

`vercel.json` serves the React build from Vercel's CDN and runs the Express app (`api/index.js`) as one
serverless function. MongoDB must be hosted (e.g. MongoDB Atlas, free tier). In the Vercel project settings
set these environment variables: `MONGODB_URI`, `ADMIN_PASSWORD`, `SESSION_SECRET`, `CRON_SECRET`,
`SITE_URL` (the final https address), and for email notifications the `EMAILJS_*` values (or `SMTP_*`).
A daily Vercel Cron job erases visitor IPs older than `RETENTION_DAYS`.

## Email notifications (EmailJS)

The server calls the EmailJS REST API after each enquiry is saved, so the keys never reach the browser.
Set `EMAILJS_SERVICE_ID`, `EMAILJS_TEMPLATE_ID`, `EMAILJS_PUBLIC_KEY` and `EMAILJS_PRIVATE_KEY`, and in
EmailJS → Account → Security switch on "Allow EmailJS API for non-browser applications".
Template variables: `{{ref}} {{name}} {{org}} {{email}} {{reply_to}} {{interest}} {{message}} {{page}}`.
