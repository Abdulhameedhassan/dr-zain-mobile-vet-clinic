---
name: Next.js Web Design
description: Practical guidelines for designing and implementing small-business websites in Next.js (App Router)
---

# Next.js Web Design Skill

Use this skill when planning or building a Next.js website.

## Default stack assumptions
- Next.js App Router (`app/` directory)
- TypeScript
- Responsive, mobile-first layout
- Reusable section components
- SEO metadata via Next.js Metadata API

If the project already exists, follow its existing conventions first.

## Implementation checklist
1. **Structure**
   - Use `app/layout.tsx` for global shell, fonts, metadata base.
   - Use route segments for main pages (`/services`, `/about`, `/contact`, etc.).
   - Keep content/data in small config files when CMS is not needed.
2. **Components**
   - Build reusable sections: Hero, ServicesGrid, HowItWorks, Testimonials, FAQ, ContactCTA, Footer.
   - Keep components accessible and prop-driven.
3. **Styling**
   - Use the project's styling system (Tailwind/CSS Modules/etc.). Do not introduce a new system unnecessarily.
   - Define spacing/type scale and consistent button/input styles.
4. **SEO & performance**
   - Use semantic headings (one H1 per page).
   - Add page metadata/title/description.
   - Use `next/image` for images, with meaningful alt text.
   - Avoid heavy client-side JS; prefer server components by default.
5. **Conversion & forms**
   - Primary CTA visible above the fold.
   - Click-to-call and WhatsApp links on mobile.
   - Contact/booking form with labels, validation, and clear submit states.
6. **Accessibility**
   - Visible focus states, label-input association, keyboard nav, color contrast, logical heading order.

## Suggested starter structure
```text
app/
  layout.tsx
  page.tsx
  services/page.tsx
  about/page.tsx
  contact/page.tsx
components/
  site-header.tsx
  hero.tsx
  service-card.tsx
  faq.tsx
  contact-form.tsx
  site-footer.tsx
lib/
  site.ts
```

## Mobile-vet specifics
- Make phone/WhatsApp/book actions sticky or persistent on small screens when appropriate.
- Show service area and hours near CTAs.
- Include "how a home visit works" steps to reduce uncertainty.
- Add emergency guidance (not a substitute for emergency hospital care).

Read `references/section-blueprint.md` for a homepage/section blueprint.
