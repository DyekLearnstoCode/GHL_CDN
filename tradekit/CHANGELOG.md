# TradeKit changelog

## 0.2.0 (unreleased, branch `tradekit-0.2.0`)
- Animations: hero fades in, other sections fade in up on scroll. New optional script `tradekit-motion.js` (2.9 KB min). Content stays visible without the script, with reduced motion, and in the GHL builder preview. The old WOW.js `fx-*` CSS and keyframes are replaced.
- Optional per-element control: `data-tk-reveal="fade|up|down|left|right|scale|soft"`, `data-tk-delay`, `data-tk-stagger`; `window.TKMotion.refresh()` after route changes.
- Count-aware layouts: services cards, how-it-works steps and `tk-grid tk-grid--auto` arrange themselves for 2 to 9 items (e.g. 5 = 3+2, 6 = 3+3, 7 = 4+3, 8 = 4+4) at desktop, mid, tablet and mobile widths, using `:has()`. The 4-item default is unchanged. Adds about 20 KB to the minified file.
- Layout options (original design, new column choices): `.tk-home-services__grid--3` / `--2`, `.tk-home-how__list--3` / `--2`, and generic `.tk-grid--2/--3/--4`.
- Shared page rules lifted from the About, Contact, Service and Area pages (FAQ block, shared eyebrow/hero/icon rules, 40 rules). Page files shrink by 1.4 to 6.5 KB each. Computed styles were identical before and after at 1440, 1100, 800 and 390 px. Page-scoped overrides (`.tk-service-page`, `.tk-area-page`) were left in the page files on purpose because they depend on order.
- New tokens: `--tk-border-light`, `--fs-body-sm`.

## 0.1.4 (delivery only, no style change)
- `tradekit.min.css` is now committed pre-minified (62 KB, was built by the CDN on first request at 65 KB).
- Head snippet adds `preconnect` to the CDN and `fetchpriority="high"` on the stylesheet.
- Rules and class names are identical to 0.1.2 (checked: same custom properties, classes, keyframes).

## 0.1.2
- `.tk-service-process__number` border uses `color-mix()` on `--tk-accent-on-dark` instead of a typed-in tint.
- Published as neutral slate defaults; clients override the `--tk-accent*` tokens.

## 0.1.1
- Closable FAQ (`<details>`), areas intro paragraph, benefit register layouts (`--two`, `--three-two`).

## 0.1.0
- Renamed `rh-` to `tk-`, brand accent moved to tokens, white text on accent fills, accent text switches on dark sections, every hero fills the screen.
