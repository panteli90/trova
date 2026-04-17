# Trova — Home Services, Handled

A production-ready marketing and lead-capture website for Trova, a concierge home services marketplace.

## Brand

**Name:** Trova (from Italian *trovare* — to find)  
**Tagline:** Your home, handled.  
**Logo:** House/arrow mark in rounded teal square, amber accent dot  
**Primary colour:** Teal `#0d9488`  
**Accent colour:** Amber `#f59e0b`  
**Fonts:** Syne (display/headings) + Plus Jakarta Sans (body)

## Pages

| Route | Description |
|-------|-------------|
| `/` | Home / Landing page with hero, how it works, service grid, testimonials, and CTA |
| `/quote` | Multi-step lead capture form (3 steps + confirmation) |
| `/how-it-works` | Detailed process walkthrough, trust signals, FAQ accordion |
| `/about` | Brand story, timeline, values, team, mission statement |

## Tech stack

- **React 18** + React Router v6
- **Tailwind CSS v3** — custom brand colour system
- **Framer Motion** — scroll-triggered animations, page transitions, micro-interactions
- **Google Fonts** — Syne (headings) + Plus Jakarta Sans (body)
- **Vite** — build tool

## Setup

```bash
cd trova
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## Build for production

```bash
npm run build
npm run preview
```

## Form submissions

The quote form logs to the browser console on submit (`[Trova] Form submitted: {...}`). Replace the `console.log` in `src/pages/Quote.jsx` inside the `next()` function with your API call when ready.

## Project structure

```
src/
├── components/
│   ├── Navbar.jsx        # Sticky navbar with mobile menu + scroll state
│   ├── Footer.jsx        # Brand footer with service links
│   ├── Logo.jsx          # SVG logo mark + wordmark
│   ├── ServiceCard.jsx   # Animated service category card
│   ├── HowItWorksStep.jsx # Numbered step with connector line
│   └── FAQItem.jsx       # Accordion FAQ item
└── pages/
    ├── Home.jsx          # Landing page (hero, steps, services, testimonials, CTA)
    ├── Quote.jsx         # Multi-step quote form
    ├── HowItWorks.jsx    # Process detail + FAQ
    └── About.jsx         # Brand story + team
```
# trova
