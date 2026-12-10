# DESIGN.md — Impeccable Design System (BAGMATI LOKSEWA AI)

## Aesthetic Direction
**Himalayan Editorial Minimalism** — serene, scholarly, authoritative, and distraction-free. Designed to feel like a timeless academic monograph paired with Swiss typographic discipline.

## Core Principles (Anti-Slop Rules)
1. **No Card Soup:** Never nest cards inside cards. Use generous whitespace and `1px` architectural hairlines (`--border-hairline`) to establish hierarchy.
2. **Zero Decorative Fluff:** No glowing neon gradients, no floating blurred blobs, no generic rainbow icon boxes above headings.
3. **OKLCH Perceptually Uniform Palette:**
   - Warm alabaster paper surfaces (`oklch(98.5% 0.005 85)`) in Light Mode; deep obsidian ink (`oklch(14% 0.012 260)`) in Dark Mode.
   - Tinted stone-slate neutrals for borders and secondary copy.
   - **Single Restraint Accent:** Sovereign Nepal Crimson (`oklch(48% 0.19 18)`) reserved exclusively for key interactive emphasis, active markers, and official verification cues.
4. **Typography as Architecture:**
   - Display headlines use `Instrument Serif` (English) / bold `Noto Sans Devanagari` (Nepali) with `clamp()` fluid scaling and `text-wrap: balance`.
   - Body copy uses `Plus Jakarta Sans` + `Noto Sans Devanagari` with unitless `line-height: 1.65`, `max-width: 62ch`, and `text-wrap: pretty`.
   - Numerical marks, dates, and unit codes use `tabular-nums`.
5. **Subdued Physical Motion:** Compositor-only `opacity` and `transform` transitions with exponential easing (`cubic-bezier(0.16, 1, 0.3, 1)`), strictly gated under `@media (prefers-reduced-motion: no-preference)`.
