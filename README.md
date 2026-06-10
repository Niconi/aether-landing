# AETHER — Cinematic Landing Page

An Awwwards-style, motion-first landing page for a fictional digital experience
studio. Dark luxury futuristic theme, GSAP scroll choreography, Lenis smooth
scrolling, and a Framer Motion 3D carousel.

## Stack

- Next.js 15 (App Router) + TypeScript
- Tailwind CSS 3
- GSAP + ScrollTrigger
- Framer Motion
- Lenis smooth scroll

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Experience map

| Section      | Motion |
|--------------|--------|
| Hero         | Char-by-char blur-to-sharp headline, drifting light beams, particles, magnetic CTA, scroll-out collapse |
| Story        | Pinned scene, scrub timeline morphs three statements with masked line reveals |
| Features     | Pinned horizontal scroll, cards scale/rotate as they pass, glassmorphism + cursor spotlight |
| Showcase     | Parallax visuals, staggered reveals, hover border glow + cursor-follow light |
| Statistics   | Rolling count-up, background color scrub, glow pulses |
| Testimonials | 3D depth carousel reacting to cursor tilt |
| Final CTA    | Typography scales to fill the screen as light intensifies |
| Footer       | Velocity-reactive infinite marquee, gradient logo, underline-sweep links |

## Architecture

```
app/                  layout (providers, cursor, noise, progress) + page
components/
  providers/          SmoothScrollProvider (Lenis ⇄ GSAP ticker sync)
  ui/                 12 reusable motion primitives
  sections/           8 page sections
lib/                  gsap setup, fonts, custom text splitter, content data
hooks/                isomorphic layout effect, reduced-motion
```

## Performance & accessibility

- Transform/opacity-only animations, `will-change` on heavy layers
- Canvas particles capped at 2× DPR
- `prefers-reduced-motion` disables smooth scroll, pinning and grain
- Custom cursor only on `pointer: fine` devices; native cursor retained on touch
- Split text keeps an `aria-label` with the original string
