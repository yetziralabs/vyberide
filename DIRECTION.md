# Creative Direction — Vyberide homepage

> **Scope change after approval (Dec 2026):** the rider waitlist section, the Partnerships section and the Launch status board were removed. The page now runs Hero → Why → How it works → Electric → Safety → Drive → FAQ → Footer, with "Drive with Vyberide" as the primary CTA. Sections below that mention the waitlist, partnerships or the status board describe the original plan, not the current page.

## Brief (as understood)
- **Product**: An EV-focused, premium ride-hailing service preparing to launch a pilot in Lagos.
- **Audience**: Lagos professionals who want a calmer, more reliable ride; prospective drivers; partners/stakeholders. To convert, they need to believe Vyberide is real, careful and honest, not another hype startup.
- **Primary goal / CTA**: **Join the waitlist** (passengers). Secondary: **Drive with Vyberide** (driver interest). Tertiary: partner contact.
- **Constraints**: Empty project folder, no logo/fonts/photos supplied. Must load fast on mobile data. No unverified claims (service areas, launch date, emissions, range, app availability).
- **Assumptions I made** (please correct):
  1. Pre-launch. No app links yet, so every "Ride" CTA goes to the waitlist.
  2. Lagos is the pilot city, but no specific neighbourhoods are named until they're approved.
  3. Driver interest is open.
  4. No real fleet photography yet (see Imagery).
  5. No form backend yet. I'll build the forms with full validation/error/retry states against a stub endpoint you can swap for Formspree, a CRM or your own API.

## Research summary
- **Viewed this session**: none. I didn't browse references for this pass, so everything below is pattern knowledge.
- **From knowledge**: premium mobility brands (Blacklane, Polestar, Rivian, Bolt/Uber's marketing sites) lead with calm, single-subject imagery, short headlines and a single clear action. EV brands lean on silence, light and space more than on spec sheets.
- **Category conventions to keep**: app-style "how it works" in 3 steps, a separate driver section, FAQ, visible trust/safety content.
- **Overused, so avoid**: a stock photo of a smiling passenger in a back seat, a green-leaf "eco" look, a phone mockup floating on a gradient, the "Download on App Store" badges before an app exists.
- **Opportunity**: make **honesty a design feature**. A live-looking "launch status" board that says plainly what's ready and what isn't. Nobody in the category does this, and it fixes the brief's biggest confusion point.

## Concept
**"The quiet ride."** Lagos is loud. An electric car is silent. Vyberide sells calm, so the site should feel like stepping out of traffic into a cool, quiet cabin.

Three decisions it generates:
1. **Restraint as luxury.** Deep navy, lots of space, few words per screen, one orange accent used only for the next action and the route.
2. **The route line.** A single thin orange line with a start dot and end dot is the signature element. It draws the 3-step journey (Request → Connect → Move), shows up as a divider between sections and ends at the waitlist form. The page *is* a journey.
3. **A status board, not promises.** A departures-board style panel (mono type, status dots) shows "Pilot city: Lagos · Service areas: being confirmed · App: in development · Driver interest: open". It's honest, easy to scan, and easy to update from one data file.

## Mood & style
Dark editorial-premium (main) + a little transit/wayfinding (signage, mono labels, status dots).
Mood: **calm, precise, warm**. It is *not* futuristic sci-fi neon, and it is *not* eco-green.

## Typography
| Role | Family | Weights | Notes |
|---|---|---|---|
| Display | Plus Jakarta Sans | 600–800 | Hero 56–112px fluid, tracking −0.035em, tight leading 0.95 |
| Body | Inter | 400–500 | 17–18px, line-height 1.6, max ~62ch |
| Labels / status | JetBrains Mono | 500 | 12–13px uppercase, +0.08em. Status board, step numbers |
License: all three are free (SIL OFL). Self-hosted and subset via `next/font`.

## Color
**Updated after approval:** the palette now follows the official logo (`public/brand/vyberide-logo.svg`): lime #6FC514 and forest #002E20 replace the proposed navy and orange. Token names in code (`night`, `navy`, `accent`) stayed the same; only the values changed.

| Token | Value | Role |
|---|---|---|
| night | #03211A | Hero, footer, dark sections (deeper than brand forest, for depth) |
| navy (forest) | #002E20 | Brand forest: driver section, text on light |
| fg-light / paper | #F3F6F2 | Text on dark, light sections |
| mist | #93ABA1 | Secondary text on dark (~6.9:1 on night) |
| white | #FFFFFF | Cards/forms on light |
| hair | rgba(255,255,255,.10) / #D9E2DC | Borders |
| accent | #6FC514 | Brand lime: CTAs, route line, active states. Buttons use forest text on lime (~6.9:1) |
| accent-ink | #3D7A0A | Lime darkened for text on light backgrounds (~5.3:1 on white) |
| ok / pending | #6FC514 / #E8B443 | Status-board dots only |

## Layout approach
12-column grid, max width 1280, mostly left-aligned editorial compositions instead of centered stacks. Sections alternate night ↔ paper to create a rhythm of "cabin" and "daylight". Corners 14–20px on form surfaces only; content blocks use hairline borders, not cards. Large numerals and asymmetric splits (5/7, 4/8) instead of three-card grids.

## Imagery & assets
| Section | Visual | Source | Status |
|---|---|---|---|
| Hero | Abstract night map of Lagos waterways + the orange route line drawn in (SVG, ~6KB) | Built in code | To build |
| How it works | Route line with 3 stops, each with a small UI fragment (pickup pin, driver match card, trip progress) | Built in code (HTML/SVG) | To build |
| EV section | One large atmospheric car photo, **clearly captioned "Illustrative"** until real fleet photos exist | Placeholder slot, or an AI-generated image (prompt provided) | Needs your decision |
| Driver | Typographic layout + requirement list, no stock photo | Code | To build |
| Logo | Temporary wordmark (VYBERIDE in display type + a route-dot mark) | Code | Replace with the official logo |

Using code-built visuals instead of stock car photos keeps the page light and avoids showing vehicles that aren't the real fleet.

## Motion
- **Personality**: slow, smooth, no bounce. 500–900ms, ease `cubic-bezier(.22,1,.36,1)`.
- **Signature moment**: the hero route line draws itself across the Lagos map on load, and a small dot travels along it. The same line then draws through the 3 steps as you scroll.
- **Supporting motion**: soft fade/rise on headings only, status dots pulse gently, FAQ accordion height transitions.
- **Tools**: CSS + a small IntersectionObserver. No GSAP or Three.js needed, to keep the page light.
- **Reduced motion / mobile**: lines appear fully drawn and nothing moves. Everything works without JS except form submission.

## Section plan
| # | Section | Job in the story | Layout idea |
|---|---|---|---|
| 1 | Header | Orientation + primary CTA | Wordmark left; How it works · Drive · Safety · FAQ; orange "Join waitlist" button |
| 2 | Hero | Hook: what Vyberide is | Night. Left: "Move better. Move quietly." + subline + 2 CTAs. Right/behind: Lagos route-line map. Bottom: the status board |
| 3 | Pillars | Understanding: why it's different | Paper. Big statement line, then 3 pillars as a horizontal numbered row with hairline dividers, not cards |
| 4 | How it works | Understanding: the flow | Paper → night. Route line with 3 stops, each with a UI fragment |
| 5 | EV / The quiet ride | Desire: the experience | Night. Full-bleed image slot + editorial copy, no unsupported numbers |
| 6 | Safety & trust | Belief | Paper. 4/8 split: statement left, list of commitments right, each tagged "Planned" / "At launch" |
| 7 | Drive with Vyberide | Second audience | Navy block. Opportunity + eligibility checklist + driver interest form (inline) |
| 8 | Waitlist | Action | Night. Route line ends here. Name, phone/email, area (free text), consent, privacy notice |
| 9 | FAQ | Remove objections | Paper. Accordion, 8 questions with honest answers |
| 10 | Footer | Contact, partners, legal | Night. Partner enquiry link, contact, Privacy/Terms, status repeated |

## Stack
**Next.js (App Router, static export) + TypeScript + Tailwind.** `next/font` for the three fonts, Lucide icons. Launch status, FAQ and contacts live in one `content.ts` file so they can be updated from one place. Forms use client-side validation, keep what you typed if sending fails, have a retry state and stop double submits. They post to a stub API route you can swap later.

---
**Ready to build on approval.** Tell me what to change: concept, type, palette, sections, imagery or motion.
