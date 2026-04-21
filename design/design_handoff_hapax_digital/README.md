# Handoff: Hapax Digital · brand + website

## Overview

Hapax Digital is a consultancy building AI tools and custom software for universities, libraries, museums, publishers, and educational organizations. This bundle contains the brand system (logo, palette, type), a favicon set, and a sample marketing website applying the system.

## About the design files

The files in this bundle are **design references created in HTML/JSX** — prototypes showing intended look and behavior, not production code to copy directly. The task is to recreate these designs in a real framework (Next.js / Astro / SvelteKit — whatever suits the client's hosting and content model best). Do **not** ship the Babel-in-browser JSX prototypes to production.

## Fidelity

**High-fidelity.** Colors, type scale, spacing, and layout are final. Recreate pixel-perfectly where layouts are shown; the design system file (`design-system.jsx`) is the source of truth for tokens.

---

## Design tokens

All colors are defined in OKLCH for consistent lightness across accents.

```css
:root {
  /* Color */
  --ink:       oklch(26% 0.03 220);    /* primary foreground, deep slate-teal */
  --ink-soft:  oklch(42% 0.025 220);   /* secondary text */
  --muted:     oklch(58% 0.018 220);   /* tertiary / captions */
  --paper:     oklch(96% 0.012 100);   /* primary background, ecru */
  --paper-2:   oklch(92% 0.018 100);   /* alt section background */
  --paper-3:   oklch(88% 0.022 100);   /* deeper alt */
  --line:      oklch(84% 0.015 220);   /* 1px dividers */
  --ochre:     oklch(72% 0.14 75);     /* single chromatic accent */

  /* Type */
  --sans:  "Inter Tight", system-ui, sans-serif;
  --serif: "Source Serif 4", Georgia, serif;   /* italic only */

  /* Spacing (4px base) */
  /* 4, 8, 12, 16, 24, 32, 48, 64, 96 */
}
```

**Accent rule:** ochre is the only chromatic color. Use it once per view — for a single token, a single underline, a single accent bar. Never as a large fill.

### Type scale

| Role        | Size | Weight | Family         | Tracking  |
|-------------|------|--------|----------------|-----------|
| Display     | 76   | 500    | sans           | -2.8      |
| H1          | 44   | 500    | sans           | -1.4      |
| H2          | 28   | 500    | sans           | -0.8      |
| Pull quote  | 22   | 500    | serif italic   | 0         |
| Body lead   | 20   | 400    | sans           | 0         |
| Body        | 17   | 400    | sans           | 0         |
| Caption     | 11   | 600    | sans           | 1.8 upper |

Fonts loaded from Google Fonts: `Inter Tight` 400/500/600/700 and `Source Serif 4` italic 400/500.

---

## Logo & marks

### Wordmark

`hapax · digital` — Inter Tight, weight 500, letter-spacing -0.03em, with the middle dot (`·`) in ochre at weight 600, padded 0.15em, nudged up 0.04em.

```jsx
<span class="wordmark">
  hapax<span class="dot">·</span>digital
</span>
```

### Primary symbol — Rarity Solid

A solid ink diamond on ink ground with an ochre inner diamond. This is the favicon and in-nav mark. 64-unit viewBox:

```svg
<svg viewBox="0 0 64 64">
  <rect width="64" height="64" fill="var(--ink)"/>
  <rect x="14" y="14" width="36" height="36" transform="rotate(45 32 32)" fill="var(--paper)"/>
  <rect x="24" y="24" width="16" height="16" transform="rotate(45 32 32)" fill="var(--ochre)"/>
</svg>
```

Tested clean at 16 / 24 / 32 / 48 / 64 px. Use for: favicon, apple-touch-icon, app tiles, nav/footer marks.

### Display symbol — Corpus Column (long tail)

Used as editorial splash at large sizes; not a favicon. A row of bars stepping down in height (zipfian), one bar (index ≈ 20 of 25) in ochre. See `CorpusColumn` in `website.jsx` for reference heights. Not for use below 120px tall.

---

## Screens

### Homepage (`Hapax Digital Website.html` / `website.jsx`)

Single-column editorial layout, 56px horizontal gutter. Sections stack; every section is introduced by a "N° NN · label" kicker in uppercase ochre (11px, tracking 1.8, weight 600).

**Sections, in order:**

1. **Nav** (sticky, `--paper` bg, `--line` bottom border, 20px vertical × 56px horizontal padding). Rarity Solid 28px + Wordmark 20px on the left. Right: Work / About / Writing / Contact, 14px sans, 32px gap. Active link has a 1.5px ochre underbar.

2. **Hero** (padding `72px 56px 88px`). Two-column grid `1fr / 260px`, items end-aligned. Left: H1 "Thoughtful software / for the humanities *and* education." (76px display, 500, -2.8 tracking, lineheight 1.0) — the word "and" swaps to Source Serif 4 italic. Right: `CorpusColumn` at height 220 + serif italic caption ("A corpus frequency curve. The last bars — **the hapax** — are the point.") 13px muted, right-aligned, max-width 220.

    Below: second grid `560px / 1fr`, gap 56. Left: serif italic 22px intro paragraph. Right: primary button (ink bg, paper text, 16×24 padding, ochre arrow) and a ghost "Read recent writing →" underlined with ochre text-decoration.

3. **About** (bg `--paper-2`, `--line` top/bottom borders, padding `88px 56px`). Two-column grid `220px / 1fr`. Left: kicker "N° 02 · About", H2 "A hapax legomenon", italic "said once, and only once." Right: two paragraphs (20px lead + 17px body), max 720px.

4. **Selected work** (padding `88px 56px`). Same 220/1fr header grid. Then a list of 4 items, each a 4-col grid `60px / 220px / 1fr / auto` with ink hairline top border, 24px vertical padding. Cols: `N° NN` ochre kicker, client italic serif, title 22px sans weight 500, tags (11px outlined chips) + arrow. Hover: row bg = `--paper-2`.

5. **Principles** (bg `--ink`, text `--paper`, padding `88px 56px`). 220/1fr header grid + 2×2 sub-grid. Each principle: roman-numeral kicker in ochre serif italic, H3 24px, body 15px at rgba(255,255,255,0.7).

6. **Contact** (padding `112px 56px 88px`). 220/1fr. Right column has a 56px display line "Tell us about the *texts*, the *users*, and the *institution*." with the three italic serif emphases. Email link with ochre 2px underline.

7. **Footer** (padding `40px 56px 48px`, `--line` top). Rarity Solid 24 + Wordmark 15 + © 2026. Right: Colophon / RSS / GitHub as uppercase caption links.

### Design system page (`Hapax Digital Design System.html`)

Reference doc. Each section uses a 220px / 1fr grid. Contains: cover, palette swatch grid, type scale rows, wordmark on paper/ink, symbol showcase, favicon sizes, motif examples (mid-dot, kickers, index leaders, em-rule dividers), components (buttons, tags, case-study card), spacing scale, voice do/don't.

### Favicons (`Hapax Digital Favicons.html`)

13 explorations at 16/24/32/48/64 + browser tab and app tile previews. **Rarity Solid is canonical** — ship this one. Long-tail variants are kept as references for display contexts only.

---

## Components

### Button · primary
`background: var(--ink); color: var(--paper); border: none; padding: 14-16px 22-24px; font: 14px sans weight 500; letter-spacing: 0.2;` — trailing arrow in `var(--ochre)` with 8px left margin.

### Button · ghost
`background: transparent; color: var(--ink); border: 1px solid var(--ink); padding: 13px 21px; font: 14px sans weight 500;`

### Tag / chip
`font: 11px sans; padding: 5px 10px; border: 1px solid var(--ink); color: var(--ink); letter-spacing: 0.3;`

### Section kicker
`font: 11px sans weight 600; letter-spacing: 1.8px; text-transform: uppercase; color: var(--ochre); margin-bottom: 10px;` followed by "N° NN · Label".

### Index leader
Dotted rule between label and page number. Use `border-bottom: 1.5px dotted var(--ink-soft)` on a flex-1 spacer, translateY(-4px).

---

## Motifs & rules

- **Mid-dot (·)** as token separator in the wordmark only — ochre, weight 600, 0.15em padding, translateY(-0.04em).
- **Italic serif for voice, not emphasis.** Use Source Serif 4 italic for taglines, pull quotes, marginal notes, and the occasional in-headline word ("and", "texts", "users"). Never use serif for body.
- **N° NN kickers** open every section.
- **Em-rule dividers** (2px ochre bar, 40px wide) between inline words to suggest process steps.
- **No icons.** Let type and hairlines do the work.

## Voice

Do: name the institution, prefer concrete nouns, end with a full stop, use italics for voice.
Don't: "AI-powered", "cutting-edge", "10×", exclamation points, decorative icons.

## Assets

No raster assets. Everything is type + SVG.

### Favicon drop-in

Create `public/favicon.svg` from the Rarity Solid SVG above. For Apple touch icons, rasterize the same SVG at 180×180 with no rounding (OS applies its own).

```html
<link rel="icon" type="image/svg+xml" href="/favicon.svg" />
<link rel="apple-touch-icon" href="/apple-touch-icon.png" />
```

## Files in this bundle

| File | Purpose |
|---|---|
| `Hapax Digital Website.html` | Homepage reference — open in a browser |
| `Hapax Digital Design System.html` | System reference |
| `Hapax Digital Favicons.html` | Favicon set at real sizes |
| `website.jsx` | Source for the homepage (inline React) |
| `design-system.jsx` | Source for the system page |
| `favicons.jsx` | Source for the favicon explorations |
| `design-canvas.jsx` | Canvas wrapper used by the favicons file |

## Responsive notes (not mocked — implement per framework)

Mocks are desktop-first at 1200–1440px. Suggested breakpoints:
- ≥1024: as shown.
- 640–1023: collapse 220/1fr section grids to single column, headline to 56px, hero splash moves below headline at left-aligned, 180px tall.
- <640: stack everything, nav becomes a hamburger, display 40px, gutters reduce to 24px.

Preserve the editorial rhythm — kickers, italic serif accents, and single ochre highlight per view.
