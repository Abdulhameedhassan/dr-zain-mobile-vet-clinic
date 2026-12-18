# Dr Zain Mobile Vet Clinic — Website

A bilingual Next.js (App Router) marketing website for **Dr Zain Mobile Vet Clinic**.

## Languages / Routes
- **Arabic (default):** `/`, `/services`, `/about`, `/contact`
- **English:** `/en`, `/en/services`, `/en/about`, `/en/contact`

The header includes an AR/EN language switch. Arabic pages use RTL layout and Arabic font styling.

## Setup

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Before publishing (important)
- Confirm Dr. Zain's bio, credentials, and photo.
- Replace sample testimonials with real, permissioned reviews.
- Confirm the service list and pricing/visit-fee wording.
- Confirm local emergency guidance/resource.

Phone/WhatsApp and Alexandria service areas are already set in `lib/site.ts`.

## Articles
- Public pages: `/articles` and `/en/articles`; article pages: `/articles/[slug]` and `/en/articles/[slug]`.
- Seed articles live in `lib/articles.ts`.

### Articles dashboard (private)
- URL: `/admin/articles` — intentionally **not linked anywhere on the public site**.
- Set `ADMIN_PASSWORD` before using it (copy `.env.example` to `.env.local` locally, or add it in Vercel Project Settings → Environment Variables).
- There is no default password stored in the source.
- On Vercel the dashboard writes to a temporary directory; posts do not survive redeploys/cold starts. Connect a database for permanent publishing.

## Form / booking
The contact form currently prepares a booking message (and copies it to clipboard) but does **not** submit to a backend. Connect it to one of:
- WhatsApp deep link with prefilled message
- Email/API route (e.g. `app/api/contact/route.ts`)
- A booking provider (Calendly, etc.) via `site.bookingUrl`

## OpenCode agent/skills
This workspace also includes:
- `.opencode/agents/dr-zain-web-designer.md`
- `.opencode/agents/dr-zain-web-reviewer.md`
- `.opencode/skills/dr-zain-brand/`
- `.opencode/skills/nextjs-web-design/`
