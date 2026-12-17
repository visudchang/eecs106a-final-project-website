# Frontend Design Rules

## Banned Defaults (Never Use)
- Fonts: Inter, Roboto, Arial, Geist, Space Grotesk
- Colors/effects: purple/indigo/violet gradients, dark void backgrounds with glowing orbs, glassmorphism cards, emoji icons in UI, fat colored left borders on callouts
- Layouts: centered SaaS hero + 3-card feature grid, uniform rounded-2xl bento boxes, placeholder "fake proof" testimonials

## Tokens & Structure
- Define CSS variables / design tokens (`--bg`, `--surface`, `--ink`, `--accent`, type scale, spacing) before writing components.
- Pair one distinct display/editorial font with one crisp body/UI font; keep border radius consistent with the brand rather than maxing it out.
- Use real domain copy, clear hierarchy, and WCAG AA+ contrast.

## Workflow
- Build one section at a time and lock layout decisions before moving on.
- Verify desktop and mobile viewports (and screenshots if available) before finishing.