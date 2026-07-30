# Design

Visual system for souca.dev. Documents the tokens that ship today (`app/globals.css`, `app/page.tsx`) and the direction they're being sharpened toward: **Apple-clean, type-led, monochrome + one accent, explicitly anti-AI-slop**. See [PRODUCT.md](PRODUCT.md) for the strategic why.

## Theme

Light, warm, high-contrast — a bright off-white surface with near-black ink and one hot accent. Dark is used deliberately as a *material*, not a mode: large near-black panels (hero cards, code blocks, showcase tiles) sit inside the light page for contrast and drama, the way the reference set uses a black hero panel on a white body. A future full light⇄dark toggle is on-brand (references lean on the duality) but not required.

Physical scene: a developer or hiring manager scanning on a bright desktop display during the workday. The design should read instantly, feel crafted, and never shout.

## Color

OKLCH throughout. Strategy: **monochrome base + one accent** — warm neutrals carry ~90% of every surface; vermillion does all the pointing.

| Token | Value | Role |
|---|---|---|
| `--color-bg` | `oklch(0.985 0.003 75)` | Page background — true-warm off-white, near-zero chroma |
| `--color-bg-elevated` | `oklch(0.97 0.005 75)` | Elevated surfaces, side panels, full-bleed bands |
| `--color-text` | `oklch(0.18 0.01 75)` | Primary ink (near-black) |
| `--color-text-secondary` | `oklch(0.45 0.01 75)` | Body / supporting text |
| `--color-text-muted` | `oklch(0.6 0.008 75)` | Labels, meta, captions |
| `--color-accent` | `oklch(0.62 0.22 28)` | Vermillion — CTAs, section labels, active accents |
| `--color-accent-hover` | `oklch(0.55 0.22 28)` | Accent pressed/hover |
| `--color-border` | `oklch(0.88 0.005 75)` | Hairline dividers, card borders |
| `--color-border-strong` | `oklch(0.78 0.008 75)` | Stronger separators, outline buttons |
| `--color-surface-code` | `oklch(0.96 0.004 75)` | Code surfaces |

Rules:
- Accent stays scarce. One vermillion element per view earns attention; two compete. Never a gradient CTA, never gradient text — emphasis is weight and size in a solid color.
- Body text must clear WCAG AA (≥4.5:1). `--color-text-secondary` on `--color-bg` is the working body color; don't drop lighter for "elegance."
- Tints lean into the neutral's own warm hue (hue ~75), not decorative warmth. No mesh-gradient blobs behind the hero.

## Typography

Three families, paired on a contrast axis (expressive display vs. clean geometric body vs. mono).

- **Display** — `Bricolage Grotesque` (200–800, optical sizing). The voice. Used big and tight: hero headline at `clamp(3.5rem, 9vw, 8rem)`, `leading-[0.85]`, `tracking-tighter`. This is the type-is-the-hero move from the references — lean into it. Ceiling: keep the clamp max ≤ 8rem; letter-spacing floor ≥ -0.04em so glyphs never touch.
- **Body** — `Manrope` (300–800). Geometric, quiet, readable. Line-height 1.6; cap measure at ~65–75ch.
- **Mono** — `JetBrains Mono` (400–500). Code and technical meta only.

Hierarchy: one dominant display headline per section, generous step-down to body. Section labels are small, semibold, uppercase, wide-tracked, in accent — used sparingly, not as an eyebrow on every section. Use `text-wrap: balance` on h1–h3.

## Shape & Depth (Apple-clean)

- **Radius scale**: pills (`rounded-full`) for all buttons, nav items, tags, and the floating nav; `rounded-2xl` (1rem) for modals and large panels; `rounded-xl` (0.75rem) for cards and feature tiles; `rounded-md` for small chips. Generous, consistent, Apple-like.
- **Controls**: primary = solid pill (accent or ink) with optional trailing arrow icon; secondary = hairline-outline pill; tertiary = underlined text link with animated underline color. Circular icon-buttons for directional/arrow actions.
- **Depth**: soft, low shadows on hover (`hover:shadow-md`) and hairline `--color-border` separation. No glassmorphism, no heavy drop shadows, no thick colored side-stripe borders.
- **Nav**: fixed, minimal, `backdrop-blur` over a translucent bg; active item is a filled ink pill. A fully floating pill "island" nav is an on-brand evolution.

## Layout

- Max content width `max-w-7xl`, side padding `px-6 lg:px-10`. Full-bleed bands (elevated bg + hairline top/bottom borders) break rhythm.
- **Asymmetry where it serves emphasis**: hero is a `1.4fr / 1fr` split (name + facts panel); experience is a `1fr / 2fr` split with a sticky left header. Vary section padding (`py-28 lg:py-36`) for rhythm.
- **Work as showcase, not a card wall**: featured projects are alternating full-width rows; secondary projects are a compact hairline-gridded list. Avoid identical icon-card grids.
- Flexbox for 1D, Grid for 2D. Responsive grids via `repeat(auto-fit, minmax(...))` where breakpoint-free works.

## Motion

Purposeful, not decorative (Framer Motion / `motion` available). Page-load stagger on hero and section entrances; smooth ease-out (quart/quint/expo) on interaction; underline-color and opacity transitions on links/buttons. No bounce, no elastic. Reveals must enhance already-visible content, never gate it. Honor `prefers-reduced-motion` with a crossfade/instant fallback on every animation.

## Anti-slop guardrails

Hard bans for this project: gradient text, gradient CTAs, mesh-gradient hero blobs, hero-metric/Trustpilot-badge templates, per-section eyebrow kickers, reflexive `01/02/03` markers, identical icon-card grids, side-stripe accent borders, decorative glassmorphism. When a section starts resembling a generic SaaS/portfolio template, rework the structure. See PRODUCT.md → Anti-references.
