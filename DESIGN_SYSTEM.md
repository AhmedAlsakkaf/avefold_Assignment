# Design system

Quiet, editorial and personal. Big light type, generous space, one accent, real work. The avatars carry the personality, so the interface stays calm around them.

## Principles

- **Type does the work.** Headlines are Inter Light (300) at large sizes with tight negative tracking. No uppercase labels, no decorative badges.
- **One idea per screen.** Each section has a heading and only the copy it needs.
- **Avatars match the moment.** Each pose is used once, where its emotion fits (table below).
- **Motion is for reading.** Text rises from a mask, the statement lights up as you scroll, and cards stack. Everything respects `prefers-reduced-motion`.

## Tokens (`src/app/globals.css`)

| Token | Light | Dark |
|---|---|---|
| `--bg` | `#f3f3f1` | `#0b0b0b` |
| `--bg-elev` | `#ffffff` | `#151515` |
| `--ink` / `--ink-2` | `#0d0d0d` / `#3a3a37` | `#ededea` / `#c3c3be` |
| `--muted` / `--faint` | `#73736e` / `#a8a8a2` | `#8a8a85` / `#595956` |
| `--accent` | `#2443c9` | `#8fa6ff` |
| `--navy` (avatar sweater) | `#1b2f6a` | `#1b2f6a` |

Type scale: `--fs-display` (hero), `--fs-h2` (section titles), `--fs-h3`, `--fs-lead`, `--fs-body-lg`, `--fs-body`, `--fs-small`. Display and H2 use weight 300 with -0.055em tracking. Radii: 999px for pills and buttons, 14px for inputs, 24–40px for cards.

## Avatar map (`public/avatars`)

| File | Pose | Used in |
|---|---|---|
| `wink` | Winking head | Header, statement pill, chat header |
| `ok` | OK sign | Hero |
| `rock` | Rock on | Statement pill, contact success |
| `ready` | Fists up | Why AveFold |
| `calm` | Hands together | About |
| `wow` | Surprised | Ask me anything |
| `point` | Pointing at you | Contact |
| `sad` | Tear | Chat and form errors |
| `nope` | Thumbs down | 404 page |

## Theme

`src/app/layout.tsx` runs an inline script in `<head>` before first paint. It reads `localStorage.theme` (falling back to the system preference) and sets `data-theme` on `<html>`, so there's no light flash on reload. The toggle uses the View Transitions API for a circular reveal, with an instant switch as the fallback.

## Icons

Hugeicons (stroke rounded) from Iconify, inlined into `src/components/ui/icon.tsx` so nothing loads at runtime. To add one, generate its SVG body from `@iconify-json/hugeicons` and add it to the `paths` map.
