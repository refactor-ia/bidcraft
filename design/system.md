# BidCraft design system

Synced read-only from `src/app.css` (2026-12-04). Tailwind v4 with `@theme inline`; dark mode via `html.dark` class, session-scoped, dark initial.

## Colors

Light (`:root`):

| Token | Value | Usage |
|---|---|---|
| `--brand` | `#7127ff` | Primary actions, selection, focus |
| `--brand-fg` | `#ffffff` | Text on brand |
| `--bg` | `#f2effa` | Page background |
| `--surface` | `#ffffff` | Cards, dialogs |
| `--surface-2` | `#ebebeb` | Secondary surface |
| `--fg` | `#0b0714` | Main text |
| `--fg-2` | `#5e5b64` | Muted text |
| `--line` | `rgb(11 7 20 / 0.16)` | Borders |
| `--accent` | `#5a12e0` | Hints/positive feedback |
| `--danger` | `#c4183c` | Errors |
| `--brand-soft` | `rgb(113 39 255 / 0.1)` | Soft brand fill, focus ring |
| `--danger-soft` | `rgb(196 24 60 / 0.12)` | Error focus ring |
| `--glow` | `rgb(113 39 255 / 0.35)` | Shadows on brand elements |
| `--toast-bg` / `--toast-fg` | `#0b0714` / `#ffffff` | Toasts |

Dark (`html.dark`):

| Token | Value |
|---|---|
| `--bg` | `#0b0714` |
| `--surface` | `#17102a` |
| `--surface-2` | `#2c2144` |
| `--fg` | `#ffffff` |
| `--fg-2` | `#aba9b2` |
| `--line` | `rgb(255 255 255 / 0.14)` |
| `--accent` | `#b99aff` |
| `--danger` | `#ff7a93` |
| `--brand-soft` | `rgb(113 39 255 / 0.22)` |
| `--glow` | `rgb(113 39 255 / 0.55)` |
| `--toast-bg` / `--toast-fg` | `#ffffff` / `#0b0714` |

Contrast anchors: `#fff` on `--brand` is 6.6:1 (INV-02). Muted text is flattened to opaque hex for auditability (`design/contrast.test.ts`).

## Typography

| Token | Value |
|---|---|
| `--font-sans-stack` | `Inter, 'Inter Variable', system-ui, -apple-system, 'Segoe UI', sans-serif` |
| `--font-mono-stack` | `'JetBrains Mono', ui-monospace, 'SF Mono', Menlo, Consolas, monospace` |
| `--tracking-tight` | `-0.03em` |

Local stacks only — the constitution forbids remote fonts. `.num` = mono + tabular numbers for money/quantities.

## Radius

| Token | Value | Usage |
|---|---|---|
| `--radius-main` | `1rem` | Cards, dialogs |
| `--radius-small` | `0.5rem` | Inputs |
| `--radius-round` | `100vw` | Buttons (pill) |

## Component rules

- `.card`: rounded-main, border-line, bg-surface, p-5/sm:p-6; hover shadow `0 12px 40px -18px var(--glow)`.
- `.card-title`: xs, medium, `tracking-[0.08em]`, uppercase, fg-2 — section eyebrows.
- `.field-input`: h-11, rounded-small, border-line, bg-bg; hover border mixes brand 50%; focus = brand border + `0 0 0 4px brand-soft` ring. Error replaces the border with danger (never a second ring).
- `.field-error` / `.field-hint`: reserved slots, `min-h-5`, one line — appearing text never shifts layout (DEF-01).
- `.btn`: pill, min-h-11, spring scale on active (0.96), focus-visible outline 2px brand + 3px offset.
- `.btn-primary`: brand bg, white fg, glow shadow, hover translateY(-1px) + shine sweep.
- `.btn-secondary`: transparent, border-line; hover inverts to fg/bg.
- `.btn-icon`: size-11 round; hover brand-soft.

## Motion

| Token | Value |
|---|---|
| `--ease-out-soft` | `cubic-bezier(0.2, 0.8, 0.2, 1)` |
| `--ease-spring` | `cubic-bezier(0.34, 1.56, 0.64, 1)` |

Durations in use: 180–300ms transitions (buttons 180–250ms, cards 300ms, icon 300ms), toast/rows ~420ms, shine sweep 700ms. `prefers-reduced-motion: reduce` collapses all durations to 0.01ms. Row enter uses `fly` y:4 200ms (Svelte transitions).
