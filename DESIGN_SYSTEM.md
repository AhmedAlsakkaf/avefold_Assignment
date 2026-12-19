# Design system

Quiet, editorial and personal. Big light type, generous space, one accent, real work. The avatars carry the personality, so the interface stays calm around them.

## Principles

- **Type does the work.** Satoshi (self-hosted variable font, `src/app/fonts`). Headings are Medium (500) at large sizes with gentle negative tracking; leads and body are Regular (400) with generous line height. Text selection looks like a highlighter (`--highlight` under the ink). No uppercase labels, no decorative badges.
- **One idea per screen.** Each section has a heading and only the copy it needs.
- **Avatars match the moment.** Each pose is used where its emotion fits (table below). Full-body poses sit in a borderless `.avatar-card` with the flat cut of the pose on its bottom edge, with no background box.
- **Motion is for reading.** Text rises from a mask, the statement lights up as you scroll, and cards stack. Everything respects `prefers-reduced-motion`.

## Tokens (`src/app/globals.css`)

| Token | Light | Dark |
|---|---|---|
| `--bg` | `#f3f3f1` | `#0b0b0b` |
| `--bg-elev` | `#ffffff` | `#151515` |
| `--ink` / `--ink-2` | `#0d0d0d` / `#3a3a37` | `#ededea` / `#c3c3be` |
| `--muted` / `--faint` | `#73736e` / `#a8a8a2` | `#8a8a85` / `#595956` |
| `--accent` (primary, personality colour) | `#1b2f6a` | `#a9b8ea` |
| `--mark` (highlighter behind key phrases) | `#1b2f6a` | `#2a4494` |
| `--navy` (avatar sweater) | `#1b2f6a` | `#1b2f6a` |

Type scale: `--fs-display` (hero), `--fs-h2` (section titles), `--fs-h3`, `--fs-lead`, `--fs-body-lg`, `--fs-body`, `--fs-small`. Display, H2 and H3 use weight 500 (-0.045em / -0.042em / -0.028em tracking); leads use 400. Radii: 999px for pills and buttons, 14px for inputs, 24–40px for cards.

## Avatar map (`public/avatars`)

| File | Pose | Used in |
|---|---|---|
| `wink` / `wink-head` | Winking head (`wink-head` is the square crop for circles) | Header, chat header, browser tab icon, statement pill |
| `ok` | OK sign | Hero, contact success |
| `rock` | Rock on | About, statement pill |
| `ready` | Fists up | Why AveFold |
| `calm` | Hands together | Not used right now |
| `wow` | Surprised | Ask me anything |
| `point` | Pointing at you | Contact (swaps to `ok` on success, `sad` on error) |
| `sad` | Tear | Chat errors, contact form error |
| `nope` | Thumbs down | 404 page |

## Theme

`src/app/layout.tsx` runs an inline script in `<head>` before first paint. It reads `localStorage.theme` (falling back to the system preference) and sets `data-theme` on `<html>`, so there's no light flash on reload. The toggle uses the View Transitions API for a circular reveal, with an instant switch as the fallback.

## Icons

Hugeicons (stroke rounded) from Iconify, inlined into `src/components/ui/icon.tsx` so nothing loads at runtime. To add one, generate its SVG body from `@iconify-json/hugeicons` and add it to the `paths` map.

## Highlighter

Key phrases in the copy are wrapped in `==like this==` in `src/lib/content.ts`. `<Marked>` turns them into a `<mark class="hl">` that sweeps the primary colour in behind the words when they scroll into view, with white text. Use it once per paragraph at most, only for the phrase a reader should remember.

## Mobile

Long lists become horizontal snap sliders under 960px (`.slider` plus `<SliderDots>`): the work grid and the Why AveFold reasons.
