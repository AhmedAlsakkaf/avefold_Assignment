# AveFold portfolio design system

An editorial portfolio system for presenting a person, their work, and their reasons for joining a team. The visual language is calm, direct, and personal: generous whitespace, confident type, fine rules, purposeful color, and the supplied illustrated portraits. Avoid decorative icon tiles, emoji, stock gradients, and generic AI-generated imagery.

## Color

| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| Background | `#FFFFFF` | `#222222` | Main page canvas |
| Surface | `#F5F5F3` | `#2C2C2B` | Quiet section contrast |
| Surface strong | `#DADADA` | `#393938` | Secondary neutral, dividers, subtle emphasis |
| Text | `#222222` | `#F5F5F3` | Primary copy |
| Muted text | `#767676` | `#A5A5A2` | Supporting copy and labels |
| Primary | `#1B2F6A` | `#A9B9F0` | Links, actions, small highlights |
| Fine rule | `#E1E1DF` | `#41413F` | Section and component dividers |
| About canvas | `#222222` | `#222222` | High contrast statement section |
| Why AveFold canvas | `#DADADA` | `#2C2C2B` | Application story and featured project |

Keep the bright blue focused on interactive states and small accents. Dark mode shifts the primary blue to a lighter tint for legibility; the source brand color remains `#1B2F6A`.

## Typography

Use Inter with a sans-serif system fallback. Display headings use medium weight, tight leading, and negative tracking. Small labels are uppercase with expanded tracking. Georgia is reserved for occasional editorial supporting copy.

| Style | Size | Weight | Tracking | Line height |
| --- | --- | --- | --- | --- |
| H1 | `clamp(44px, 4.9vw, 70px)` | 500 | `-0.075em` | `1.12` |
| H2 | `clamp(42px, 5vw, 68px)` | 500 | `-0.065em` | `1.02` |
| H3 | `clamp(26px, 3vw, 34px)` | 500 | `-0.04em` | `1.15` |
| H4 | 20px | 500 | `-0.02em` | `1.3` |
| Body 1 | 16px | 400 | normal | `1.75` |
| Body 2 | 14px | 400 | normal | `1.8` |
| Body 3 | 12px | 400 | normal | `1.8` |
| Lead | 19px | 400 | normal | `1.5` |
| Label | 8–9px | 600 | `.12–.15em` | `1.5` |

On small screens, display sizes use `clamp()` and body text stays at least 12px wherever practical. The supplied type scale called out unusually negative `-7` / `-8` tracking; the implementation interprets those as approximately `-.07em` / `-.08em`, rather than literal CSS pixels.

## Layout and components

- Use a centered content width up to 1600px with responsive page gutters.
- Separate major sections with whitespace or a single-pixel rule, not stacked cards.
- Use square corners for work art and buttons; reserve circles for small identity and action marks.
- Use icon strokes only when an icon improves recognition. Never put an icon inside a shadowed container.
- Provide visible hover states and keyboard focus. Respect reduced-motion preferences.
- Use responsive one-column layouts on narrow screens.

## Theme

The portfolio supports light and dark modes with the same layout and hierarchy. Theme choice is stored in local storage. Colors are defined as CSS variables in `src/app/globals.css` and referenced by all sections.

## Page sections

The homepage is assembled from one component per section: hero, selected work, about statement, why AveFold, profile and Quvo story, chatbot preview, and contact, with a separate site footer. The hero, about statement, application story, profile, chatbot, and contact follow the supplied draft references; later references can refine the remaining components.

## Content status

The chatbot section is a visual preview with navigation prompts; live answers await the personal knowledge guide and Gemini API setup. The contact form is a visual preview; message delivery awaits the choice and configuration of an email provider. The Neptune case study visual is a typographic cover until project screenshots are available.
