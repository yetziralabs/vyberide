# Vyberide — public website

Pre-launch homepage for Vyberide, an electric-first ride-hailing service preparing to launch in Lagos.
Creative direction: see [DIRECTION.md](DIRECTION.md) ("The quiet ride").

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static export to /out — host on any static host (Vercel, Netlify, Cloudflare Pages, S3)
```

## Update content without touching layout

Everything that changes as launch approaches lives in **`src/content/site.ts`**:

| What | Key |
|---|---|
| Pause driver sign-ups | `driverRecruitmentOpen = false` |
| App store links (once live) | `appLinks` |
| Public email / socials | `contact` |
| Pillars, steps, safety items, driver copy, FAQ | `pillars`, `steps`, `safety`, `driver*`, `faqs` |

## Forms

The driver interest form includes inline validation (Nigerian phone format),
consent, honeypot spam trap, double-submit protection, draft preservation (survives reloads/dropped
connections), error + retry, and success states.

**Before launch:** set `NEXT_PUBLIC_FORM_ENDPOINT` (e.g. a Formspree endpoint or CRM webhook). Without it,
submissions are **simulated** — nothing is stored. Add `?formdemo=error` to the URL to preview the failure state.

## Before going live

- [x] Official logo in place (`public/brand/vyberide-logo.svg` → `src/components/Logo.tsx`, favicon `src/app/icon.svg`)
- [ ] Confirm typography and the exact brand colour values (palette derived from the logo, `src/app/globals.css`)
- [ ] Approve all DRAFT copy in `src/content/site.ts` (driver requirements especially)
- [ ] Connect the form endpoint
- [ ] Publish the full Privacy Policy and Terms (NDPA 2023) and link them in the footer
- [ ] Add favicon / Open Graph image
