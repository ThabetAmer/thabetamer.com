---
name: Thabet Amer
description: Black, white and one gold line that runs the whole page
colors:
  night: "#0c0c0c"
  paper: "#ffffff"
  primary: "#f2c14e"
  on-gold: "#0b0d0b"
  dim: "#a9a9ae"
  rule: "#2d2d2f"
  land: "#414144"
  light-gold-text: "#8a6100"
  light-gold-fill: "#f0b52e"
  light-on-gold: "#17181a"
  light-line: "#e9ab1c"
  light-dim: "#56565a"
  light-rule: "#d9d9db"
  light-land: "#c9c9cc"
typography:
  display:
    fontFamily: "Mona Sans, Alexandria, sans-serif"
    fontSize: "11.5rem"
    fontWeight: 800
    lineHeight: 0.9
    letterSpacing: "-0.03em"
    fontVariation: "'wdth' 125"
  headline:
    fontFamily: "Mona Sans, Alexandria, sans-serif"
    fontSize: "5rem"
    fontWeight: 800
    lineHeight: 0.98
    letterSpacing: "-0.035em"
    fontVariation: "'wdth' 125"
  title:
    fontFamily: "Mona Sans, Alexandria, sans-serif"
    fontSize: "1.3rem"
    fontWeight: 700
    lineHeight: 1.3
  body:
    fontFamily: "Mona Sans, Alexandria, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  body-arabic:
    fontFamily: "Mona Sans, Alexandria, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 300
    lineHeight: 1.85
rounded:
  photo: "4px"
  menu: "14px"
  pill: "99px"
spacing:
  gutter: "clamp(1.25rem, 5.5vw, 6rem)"
  section: "7.5rem"
  section-phone: "4.5rem"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-gold}"
    rounded: "{rounded.pill}"
    padding: "1rem 1.9rem"
  button-primary-hover:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.night}"
  button-outline:
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
    padding: "1rem 1.9rem"
  chip:
    rounded: "{rounded.pill}"
    padding: "0.5rem 1.1rem"
  filter-chip-selected:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.night}"
  country-chip-selected:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-gold}"
---

# Design System: Thabet Amer

The live values are the custom properties at the top of `src/styles/site.css`. If this file and that one disagree, the CSS is right: update this file. Dark is the default theme, so unprefixed colours above are the dark ones and `light-*` are their light-theme partners. Heading sizes above are the largest; the fluid ranges are under Typography.

## Overview

**Creative North Star: "One line"**

A single gold line starts under the portrait, runs down the page through every section and ends as a ring around the last button, "Book a call". It draws itself as the visitor scrolls. The portrait is drawn in line too, so the person and the path read as one idea.

Everything else stays quiet so the line can be seen: black or white ground, very wide heavy headings, plain grey body text, no decoration. English and Arabic are equal versions of the same page, mirrored rather than translated on top.

**Key Characteristics:**

- One accent colour, one continuous line
- Extra-wide, heavy headings against plain body text
- Flat surfaces, no shadows for depth
- Photos in greyscale until pointed at
- Dark by default, with a complete light theme

## Colors

Black, white and gold. Greys carry text and dividers, and nothing else has a hue.

### Primary

| Role | CSS | Dark | Light |
|---|---|---|---|
| The line, lit nodes, thick link underlines | `--ln` | `#f2c14e` | `#e9ab1c` |
| Button fill | `--fill` | `#f2c14e` | `#f0b52e` |
| Text on gold | `--onf` | `#0b0d0b` | `#17181a` |
| Gold as text, focus ring, selection | `--acc` | `#f2c14e` | `#8a6100` |
| Text on `--acc` (selection) | `--on` | `#0b0d0b` | `#ffffff` |

### Neutral

| Role | CSS | Dark | Light |
|---|---|---|---|
| Background | `--bg` | `#0c0c0c` | `#ffffff` |
| Headings and strong text | `--fg` | `#ffffff` | `#0c0c0c` |
| Body text | `--dim` | `#a9a9ae` | `#56565a` |
| Outlines and unlit nodes | `--rule` | `#2d2d2f` | `#d9d9db` |
| Map dots | `--land` | `#414144` | `#c9c9cc` |

### Named Rules

**The One Gold Rule.** Gold is the only hue. A second accent would compete with the line.

**The Dark Gold Text Rule.** On white, gold text uses `--acc` (contrast 5.5:1). `--ln` on white is only 2:1, so it is for the line and underlines, never for words.

## Typography

**Latin:** Mona Sans, using its width axis. **Arabic:** Alexandria. Both come from Google Fonts as a normal stylesheet, because the line is measured from laid-out text.

### Hierarchy

- **Display** (800, width 125%, `clamp(3.6rem, 9.6vw, 11.5rem)`, 0.9): the name in the first screen. Only there.
- **Closing headline** (`clamp(3rem, 8.6vw, 10rem)`, 0.92): the last call to action.
- **Headline** (800, width 125%, `clamp(2.2rem, 5.2vw, 5rem)`, 0.98): one per section.
- **Title** (700, 1.3rem, 1.3): item headings; larger in services, projects and career.
- **Body** (400, 1.0625rem, 1.6): at most 34em wide, in `--dim`.

### Named Rules

**The Arabic Rule.** Arabic never gets negative letter-spacing, which breaks joined letters. It uses taller lines (body 1.85, headings 1.25), weight 300 for body and 700 for headings, and slightly smaller heading sizes.

## Layout

- Side margin `--g`: `clamp(1.25rem, 5.5vw, 6rem)`. The line runs inside that margin at `--lane` (`--g / 2.4`).
- Sections have 7.5rem of vertical padding (4.5rem on phones); some open wider to give the line room to turn.
- Services, career and map details split 5 to 7. The first screen splits 7 to 5.
- `--rail` (41.6667%) is where the line runs beside the career list. On phones it moves to the edge.
- Projects sit in one sideways-scrolling strip, each up to 30rem wide.

| Breakpoint | What changes |
|---|---|
| up to 1100px | Navigation becomes a menu |
| up to 820px | One column; portrait first, buttons before the bio |
| up to 820px wide and 700px tall | Portrait shrinks from 44svh to 33svh |
| up to 400px | Tighter header |
| from 821px wide, up to 760px tall | First screen compresses so the button stays visible |

**The First Screen Rule.** "Book a call" is visible without scrolling, in both languages. Checked from 360×640 up to 1440×900.

## Elevation & Depth

Flat. No drop shadows: `box-shadow` is used only to draw outlines (`inset 0 0 0 2px`). The sticky header is a solid background, not glass. The line sits above the content (`z-index: 2`) and its nodes above the line.

## Shapes

- **Pills** (99px): buttons and chips.
- **Circles:** nodes, step buttons, credential badges, map dots.
- **Nearly square** (4px): project photos, at 16:10.
- **The line:** 7px wide, 5px on phones, round ends. Corners turn at a 40px radius, 16px on phones.

## Components

### The line (signature)

`src/scripts/line.ts` joins every `[data-via]` marker in document order with straight runs and rounded corners. `h` or `v` sets which direction it travels first, and `ring` ends it around the final button. To move the line, move its markers in `site.css`; never draw a second path.

**Nodes** are hollow circles (21px, 17px on phones) that turn gold and grow to 1.15 as the line passes.

### Portrait

White line drawing on black, black on white, drawn over 2.6 seconds from `public/images/portrait-draw.webp`. It takes the text colour, never gold.

### Buttons

- **Primary:** gold pill. On hover it swaps to the text colour on background colour. The header uses the small size (0.6rem 1.2rem).
- **Outline:** 2px inset outline in the text colour. Sits beside a primary, never alone as the main action.
- **Final:** plain until the line arrives and rings it, then fills with gold.
- **Focus, everywhere:** 3px `--acc` outline, 4px away.

### Chips

1.5px outline in `--rule`, turning `--fg` on hover. A selected filter fills with `--fg`; a selected country fills with gold, matching its highlighted arc on the map. State is held in `aria-pressed`.

### Services list

Native `<details>`, one open at a time, opening over 0.55s. The chevron turns 180 degrees and the title goes gold on hover.

### Project cards

No box: node, greyscale photo, title, role and client, text. Colour returns on hover or keyboard focus.

### Links in text

Underlined 3px thick in `--ln`, offset 0.3em, with the words in the text colour.

### Map

One round dot per grid cell in `--land`, with thin gold arcs from Palestine to each country. The chosen arc thickens.

### Motion

- One easing: `cubic-bezier(0.16, 1, 0.3, 1)` (`--e`).
- Colour changes take 0.2 to 0.3s, movement 0.5 to 0.6s, the name reveal 1.2s, the map arcs 1.6s.
- The theme switch opens as a 0.7s circle from its button. Filtering uses a view transition.
- With reduced motion on, the line and portrait appear complete and nothing animates.

## Do's and Don'ts

### Do:

- **Do** check that the line crosses no text after any copy or spacing change, in both languages, on laptop and phone.
- **Do** use logical properties (`inset-inline-start`, `padding-inline`) so Arabic mirrors by itself, and flip arrows.
- **Do** check both themes. Client logos are dark artwork that dark mode inverts.
- **Do** keep all content readable without the animation.
- **Do** put new colours in the `:root` and `:root.dark` tokens.

### Don't:

- **Don't** add orange or blue accents. Both were tried and rejected.
- **Don't** bring back the poster or embroidery looks, which were also rejected.
- **Don't** add drop shadows, gradients or glass effects.
- **Don't** set small text in `--ln` or `--fill` on white.
- **Don't** add a second line, or lines used as decoration.
- **Don't** use anything from `styles/global.css` or `components/mobile/`: they belong to the previous design.
