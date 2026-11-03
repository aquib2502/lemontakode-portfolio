# LemontaKode — Design System

**Direction:** premium enterprise with a touch of digital engineering. Editorial, spacious, restrained. Real product recordings over decoration.

## Tokens (src/app/globals.css `@theme`)
- Canvas `#faf8f3`, surface `#f2efe7`, ink `#161614`, muted `#5c5a53`, line `#e3dfd3`
- Accent (lemon gold) `#f4b400` — used selectively: highlighter underline, hover fill, step markers. Text-safe variant `accent-deep #8a6100`
- Night `#131311` for the footer, the process band and one split-section column
- Type: Geist Sans + Geist Mono (labels only). Scale classes: `display-xl / display-l / display-m / lead / eyebrow`
- Radius: 4px controls, 6–8px frames. No nested cards, no glass, no gradients.

## Components
- Buttons: `.btn` (solid ink, yellow wipe on hover), `.btn-ghost`, `.btn-light`. Loading/disabled/focus states included.
- Motion: Framer Motion for reveals, layout and UI; GSAP ScrollTrigger only in `ProcessTimeline`. Every animation respects `prefers-reduced-motion`. No scroll hijacking.
- Content lives in `src/content/*` (site, projects, solutions/FAQ). Only `published: true` projects render.

## Rules
Never fabricate screenshots, metrics, clients or testimonials. Outcome-first, plain-English copy.
