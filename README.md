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
Update placeholders in `lib/site.ts`:
- `{{PHONE_NUMBER}}` (and phone/WhatsApp links)
- `{{WHATSAPP_NUMBER}}`
- `{{BOOKING_URL}}` (if using an external booking system)
- `{{EMAIL_ADDRESS}}`
- `{{SERVICE_AREAS}}`
- `{{BUSINESS_HOURS}}`
- `{{DOCTOR_CREDENTIALS}}`
- `{{YEARS_EXPERIENCE}}`
- Dr. Zain bio and photo
- Real testimonials (permissioned)
- Confirmed service list and pricing/visit-fee wording
- Local emergency guidance/resource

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
