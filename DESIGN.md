---
version: alpha
name: Spar - Nextjs Boilerplate
description: A warm, editorial surface built around a single confident black accent on off-white/clay neutrals, never pure white or cool gray. Space Grotesk carries headings and UI chrome, Inter rides underneath as body/fallback. Structure is communicated through a warm tint ladder (background → card → border) rather than shadows, while a real, confirmed shadow system exists one layer up for floating and overlay surfaces (tooltips, popovers, the chat widget, modals). Card geometry is generously rounded (2xl), buttons stay closer to the ground (md), and pills/avatars/progress go fully round.

colors:
  background: "var(--color-background)"
  foreground: "var(--color-foreground)"
  card: "var(--color-card)"
  card-foreground: "var(--color-card-foreground)"
  primary: "var(--color-primary)"
  primary-foreground: "var(--color-primary-foreground)"
  secondary: "var(--color-secondary)"
  secondary-foreground: "var(--color-secondary-foreground)"
  muted: "var(--color-muted)"
  muted-foreground: "var(--color-muted-foreground)"
  accent: "var(--color-accent)"
  accent-foreground: "var(--color-accent-foreground)"
  destructive: "var(--color-destructive)"
  destructive-foreground: "var(--color-destructive-foreground)"
  border: "var(--color-border)"
  input: "var(--color-input)"
  ring: "var(--color-ring)"

typography:
  heading-1:
    fontFamily: "Space Grotesk"
    fontSize: 60px
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Space Grotesk"
    fontSize: 18px
    fontWeight: 700
    lineHeight: 1.3
  label:
    fontFamily: "Space Grotesk"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1.3
  body:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.6
  caption:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.3

rounded:
  none: 0px
  sm: 4px
  md: 6px
  lg: 8px
  xl: 12px
  2xl: 16px
  full: 9999px

spacing:
  unit: 4px

components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-foreground}"
    rounded: "{rounded.md}"
    padding: "12px 32px"
  card:
    backgroundColor: "{colors.card}"
    borderColor: "{colors.border}"
    rounded: "{rounded.2xl}"
  tooltip:
    backgroundColor: "{colors.foreground}"
    textColor: "{colors.background}"
    rounded: "{rounded.xl}"
---

## Overview

The background itself is warm — a clay/cream off-white (`{colors.background}` — `var(--color-background)`), never pure white or neutral gray — with a single confident black (`{colors.primary}` — `var(--color-primary)`) doing all of the brand's emphasis work. There is no secondary "commercial accent" hue the way many systems reserve a second color for badges or savings callouts: black is the only accent signal, used for primary actions, active/hover states, and chart emphasis alike.

Two typefaces carry the whole UI: **Space Grotesk** for headings and UI labels, **Inter** underneath for body copy, both self-hosted via Google Fonts at confirmed weight ranges (Space Grotesk 400–700, Inter 300–600). Card geometry is generously rounded (`{rounded.2xl}`, 16px) — noticeably softer than the buttons sitting inside those cards, which stay closer to the ground at `{rounded.md}` (6px). Pills, avatars, and progress indicators go fully round.

Elevation is not shadow-free the way some monochrome systems are: resting cards get a light `shadow-sm`, hover lifts to `shadow-md`, and floating/overlay surfaces (tooltips, popovers, the chat widget panel, modals) commit to `shadow-lg`–`shadow-2xl`. Day-to-day layout hierarchy, though, still leans first on the warm neutral ladder (background → card → border) before reaching for a shadow.

**Key Characteristics:**

- Warm off-white/clay background (`var(--color-background)`), never pure white or cool gray — the palette's defining trait
- One black accent (`{colors.primary}`) for every emphasis need; no second "commercial" hue
- Space Grotesk headings over an Inter body/fallback, both self-hosted
- Card radius (`{rounded.2xl}`, 16px) is deliberately softer than button radius (`{rounded.md}`, 6px)
- Real, confirmed shadow ladder for floating/overlay surfaces — not a shadow-free system
- Destructive state uses a single confirmed red (`{colors.destructive}` — `var(--color-destructive)`); no confirmed warning/success/info colors on the public marketing site

## Colors

All values live in `app/globals.css`: primitives (`--color-base-*`, `--color-gray-*`, `--color-text-*`, …) and the semantic tokens that alias them, both in `@theme`. Components use the semantic names only, never primitives or raw hex values.

| Token                            | Light     | Dark    | Use                                    |
| -------------------------------- | --------- | ------- | -------------------------------------- |
| `background`                     | `#FFFFFF` | pending | Page floor                             |
| `card`                           | `#F9F7F6` | pending | Cards, popovers                        |
| `secondary` / `muted`            | `#F2F0ED` | pending | Secondary buttons, muted panels        |
| `accent`                         | `#E8E3DE` | pending | Hover/highlight states                 |
| `border` / `input`               | `#DBD3CC` | pending | Every structural line and input border |
| `foreground` / `card-foreground` | `#27211B` | pending | Headings and body                      |
| `muted-foreground`               | `#756252` | pending | Secondary copy, captions               |
| `primary` / `ring`               | `#000000` | pending | Primary action, active state, focus    |
| `primary-foreground`             | `#FFFFFF` | pending | Text on primary                        |
| `destructive`                    | `#D32222` | pending | Destructive actions/states             |

> **Known mismatch:** the prose below describes a warm clay `background` with a _lighter_ `card`, but `globals.css` currently ships `background` = pure white and `card` = warm `#F9F7F6` (darker than the page). Decide which is the truth and fix the other.

### Brand

- **Primary** (`{colors.primary}` — `var(--color-primary)`): The brand color and only accent. Fills primary CTAs, active/hover indicators, and the chart-emphasis palette.
- **Primary Foreground** (`{colors.primary-foreground}` — `var(--color-primary-foreground)`): Text/icon color on top of primary fills.

### Palette: Ultraviolet + Acid

Chosen over three directions rendered on the real page (Ultraviolet, Ion, Graphite + Lime). The previous warm stone scale and ochre cards read as brown on a dark floor, so warmth is gone entirely.

- **Neutral, faintly cool ink scale** for every surface and text: floor `gray-950` `#0A0A0F`, cards `gray-925` `#121217`, hairlines `gray-825` `#25252E`, text `gray-50` `#F7F7F9`, secondary text `gray-400` `#A3A3B0` (7.9:1). Never pure black or white. Dark only, `color-scheme: dark`, no toggle.
- **Primary** is the off-white `gray-50` with ink text (pill buttons, like Postiz).
- **Acid lime `#C8F560` is Spar's single signal:** title underlines, check marks, step rings, the hero status dot, the open FAQ toggle. It reads as "pass", which is the product's promise. It's what separates Spar from Postiz's violet + blue.
- **Vivid card gradients** (in `:root` as `--gradient-*`; white text ≥ 5:1 on every stop):

| Token                | Stops                           | Use                    |
| -------------------- | ------------------------------- | ---------------------- |
| `--gradient-1`       | `#24105E → #5B2BE0` (violet)    | Agent layer, Tools     |
| `--gradient-2`       | `#0E2A80 → #2F5BEA` (cobalt)    | Checks, Stack          |
| `--gradient-3`       | `#4A0E5E → #B02A9A` (magenta)   | Brand                  |
| `--gradient-4`       | `#1C1A78 → #6A3DF0` (indigo)    | Updates                |
| `--gradient-hero`    | violet → `#3B1BB3` → cobalt     | Hero agent session     |
| `--gradient-signup`  | violet → `#5B2BE0` → cobalt     | Stay-tuned card        |
| `--gradient-closing` | magenta → `#B02A9A` → `#5B2BE0` | Closing call to action |

- **Marker inks** (`mark-1` lime, `mark-2` pink `#FF7AD9`, `mark-3` blue `#6EA8FF`, plus `underline` and `pass`, both lime) are illustration only: doodles, icons, checks. Never body text, links or buttons. All are ≥ 8:1 on the floor.
- Change the palette **only** in `src/app/globals.css` (tokens and gradients); components reference semantic names, never hex values or raw scales.

### Shapes and type

- **Buttons are pills** (`rounded-full`), primary filled off-white with a `»` icon, secondary outlined. Minimum height 44px; hero/stay-tuned CTAs 52px.
- **Big cards** use `rounded-[2rem]`; their inner mock panels `rounded-2xl`.
- **Space Grotesk 700** for every heading, tight tracking (`-0.04em` to `-0.05em`), sizes with `clamp()` so phones get large type without overflow. Inter for body and lead copy.
- **Sections are centered**: title, hand-drawn underline, lead, then content.

### Hand-drawn layer

All doodles live in `src/app/landing/_components/doodle/constants.ts`: one stroke style (round caps/joins, slightly uneven curves), drawn once with `.doodle-draw` (on load in the hero, as they scroll in elsewhere), and still under reduced motion. Always `aria-hidden`.

| Doodle                                                                      | Use                                                                                                  | Ink                                           |
| --------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | --------------------------------------------- |
| `underline` (double stroke)                                                 | Under every section title                                                                            | `underline` (lime)                            |
| `encircle` (stretched ring)                                                 | Around the hero's last words, like a reviewer circling them                                          | `mark-1` (lime)                               |
| `braces`, `tick`, `code`, `checklist`                                       | Hero and closing ornament: code-review marks (rules, code, checks pass), never Postiz's loop/sparkle | `gray-300` / `gray-50`, `tick` in `mark-1`    |
| `sparkle`                                                                   | Pricing card only                                                                                    | `gray-300`                                    |
| `ring`, `arrow`                                                             | Step numbers and the path between steps                                                              | `mark-1` / `gray-500`                         |
| Line icons (`question`, `eye`, `magnifier`, `terminal`, `rocket`, `layers`) | Icon columns, 64px                                                                                   | `warning-400`, `aqua-400`, `blue-400` in turn |

### Gradient cards (bento)

`FeatureCard` tones `one`–`four` map to `--gradient-1`–`4` (see Palette). Each card holds a tag pill, a title, a line of copy, and a mock panel (`bg-gray-950/85`, hairline `white/10`) that _shows_ the feature: files, checks, swatches, chips.

### Motion

Only transforms/opacity/stroke-dashoffset. Doodles draw once (1.4s, ease `cubic-bezier(.65,0,.35,1)`); the agent-session cursor blinks. Everything is off under `prefers-reduced-motion`.
