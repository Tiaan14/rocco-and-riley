# Rocco & Riley — Corporate Catering Website

A modern responsive Next.js website for Rocco & Riley, a Stellenbosch-based corporate catering business.

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Tech stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS (custom brand palette)
- **Deployment**: Vercel (recommended) or any Node host

---

## How to edit content

### Menu items
Edit **`src/lib/menu-data.ts`**

Each `MenuItem` has:
- `name`, `description`, `category`, `tags`
- `price` — replace `"From R XX pp"` with real pricing
- `minQty` — minimum order quantity per item
- `image` — path under `/public/images/menu/` — replace placeholder with real photography

### Catering packages
Edit **`src/lib/packages-data.ts`**

Each `CateringPackage` has:
- `name`, `description`, `bestFor`, `includes`
- `price` — replace `"From R XX pp"` with real pricing
- `minPeople` / `maxPeople` — people range shown on the card
- `image` — path under `/public/images/packages/`
- `featured` — `true` shows the pack on the home page

### Site configuration (contact, service areas, SEO)
Edit **`src/lib/site-config.ts`**

Update:
- `contact.email` — actual catering email address
- `contact.phone` — actual phone / WhatsApp number
- `contact.address` — physical address if applicable
- `serviceAreas` — delivery area list
- `seo.siteUrl` — final domain

---

## TODO list (before going live)

Search the codebase for `// TODO` comments — each one flags something that needs a real value.

| Area | What to confirm |
|------|-----------------|
| Pricing | Replace all `"From R XX pp"` in `menu-data.ts` and `packages-data.ts` |
| Contact email | `src/lib/site-config.ts` → `contact.email` |
| Phone number | `src/lib/site-config.ts` → `contact.phone` |
| Minimum orders | `menu-data.ts` → `minQty` per item; `packages-data.ts` → `minPeople` |
| Lead time | `src/app/how-it-works/page.tsx` — logistics section |
| Delivery fees | `src/app/how-it-works/page.tsx` — logistics section |
| Payment terms | `src/app/how-it-works/page.tsx` — logistics section |
| Operating hours | `src/app/layout.tsx` — JSON-LD schema |
| Halaal status | `src/app/corporate-catering/page.tsx` and `src/app/faq/page.tsx` |
| Coffee kiosk availability | `src/app/schools-campuses/page.tsx` |
| Form submission endpoint | `src/components/QuoteForm.tsx` — replace the simulated fetch |
| Food photography | Replace all emoji placeholders in `PackageCard` and `MenuCard` |
| OG image | `/public/images/og-image.jpg` — 1200×630 branded image |
| Domain | `src/lib/site-config.ts` → `seo.siteUrl` |

---

## Form submission

The quote form in `src/components/QuoteForm.tsx` currently simulates a submission. To make it live:

**Option A — Formspree (easiest)**
```tsx
// Replace the simulated fetch with:
await fetch("https://formspree.io/f/YOUR_FORM_ID", {
  method: "POST",
  body: new FormData(e.currentTarget),
  headers: { Accept: "application/json" },
});
```

**Option B — Netlify Forms**
Add `data-netlify="true"` to the `<form>` tag and a hidden `<input type="hidden" name="form-name" value="catering-brief" />`.

**Option C — Next.js API route**
Create `src/app/api/quote/route.ts` and POST to it. Forward to email via Resend, Nodemailer or similar.

---

## Adding food photography

1. Add images to `/public/images/menu/` and `/public/images/packages/`
2. Name them to match the `image` field in `menu-data.ts` and `packages-data.ts`
3. In `MenuCard.tsx` and `PackageCard.tsx`, uncomment the `<Image>` tag and remove the emoji placeholder

---

## Brand colours (Tailwind custom classes)

| Class | Hex | Use |
|-------|-----|-----|
| `bg-kale-dark` | `#384E37` | Primary dark green |
| `bg-kale-black` | `#1F2120` | Near-black |
| `bg-icy-cream` | `#FBF4EF` | Off-white background |
| `bg-olive` | `#8CA258` | Accent green |
| `bg-sage` | `#B0B57F` | Muted green |
| `bg-crumbs` | `#BE9E80` | Warm tan |
| `bg-milkshake-pink` | `#EBABAB` | Soft pink accent |

---

## Pages

| URL | File |
|-----|------|
| `/` | `src/app/page.tsx` |
| `/corporate-catering` | `src/app/corporate-catering/page.tsx` |
| `/menu` | `src/app/menu/page.tsx` |
| `/how-it-works` | `src/app/how-it-works/page.tsx` |
| `/office-lunches` | `src/app/office-lunches/page.tsx` |
| `/schools-campuses` | `src/app/schools-campuses/page.tsx` |
| `/coffee-breakfast` | `src/app/coffee-breakfast/page.tsx` |
| `/corporate-accounts` | `src/app/corporate-accounts/page.tsx` |
| `/faq` | `src/app/faq/page.tsx` |
| `/contact` | `src/app/contact/page.tsx` |

---

## Deployment (Vercel)

```bash
npm install -g vercel
vercel
```

Or connect the GitHub repo to [vercel.com](https://vercel.com) for automatic deploys on push.

---

## Notes for developers

- All content data is in `src/lib/` — no database needed for static content
- The quote form currently uses client-side state; connect to a real endpoint before launch
- Images in `next.config.mjs` have `unoptimized: true` for local dev — change to `false` on Vercel for automatic optimisation
- SEO metadata is per-page using Next.js `generateMetadata` / `metadata` exports
- JSON-LD schema is in `src/app/layout.tsx`
