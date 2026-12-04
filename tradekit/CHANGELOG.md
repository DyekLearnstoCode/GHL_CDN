# TradeKit changelog

## 0.3.0 (unreleased, draft)
- Section and page CSS now lives in this file only. The section files are markup and scripts only, with no inline style blocks. Checked: computed styles and boxes identical to 0.2.2 for every home section and the Service, Area, Our Work, About and Contact pages at 1440, 1100 and 390 px.
- Home "View Areas" jump button removed (markup, CSS and the 0.2.2 hide rule).
- Header areas menu adapts to 1 to 6 area groups (home areas and footer already did).
- Home services grid: 4 services show as 2 x 2 between 900 and 1279 px (was 3 + 1). Other counts and widths unchanged.
- Chip arrow on area pages fixed (was a corrupted character).
- About page: the two big headings (values and areas) were squeezed to 40 px wide at 479 px and below. Fixed; they now take the full width like on larger phones. The values icon size is unchanged (its later rule already wins).
- Existing sites keep working on their pinned hash.

## 0.2.2 (unreleased, branch `tradekit-0.2.2`)
- Typography scale applied to every page: H1 42 to 72 px, H2 36 to 64 px, H3 18 to 22 px, H4 16 to 18 px, lead 18 px, body 16 px, small 14 px, caption 12 px, buttons 13 px. Space Grotesk headings, Inter body. Same sizes on Home, About, Contact, Area, Service and Our Work.
- Every page hero matches the home hero: the slanted bottom edge is removed and the hero content is vertically centred.
- Mobile rhythm tightened: section padding 56 px on phones, so pages scroll less.
- Every section has equal top and bottom padding. The reviews band is separated from the section above it with its own background and borders.
- FAQ redesign (all pages that use `tk-home-faq`): question list beside an intro column, with a help bar underneath. No empty space on the right.
- Trust rail shows icons instead of index numbers (needs the new `02-trust-rail.html`).
- Services rows, Area and Service pages: card styling for benefits, scope and service rows. About: hero buttons, `tk-about-process` timeline, values cards.
- Home "View Areas" jump button is hidden by CSS.
- Known limit: section files still carry duplicate inline CSS that loads after this file, so the 0.2.2 rules use `body ` prefixes and `!important`. Remove the redundant inline CSS from the section files in a later version.
- Existing sites keep working on their pinned hash. Opt in by changing the pin.

## 0.2.1 (unreleased, branch `tradekit-0.2.1`)
- Why section cards option: add `tk-home-why--cards` to the section and the six rows become cards in a full-width grid. 2 to 9 cards arrange themselves exactly like `tk-grid--auto` (5 = 3+2, 6 = 3+3, 7 = 4+3, 8 = 4+4), 2 columns on tablet, 1 on phones. Rows stay the default and are unchanged.
- Areas block count-aware: the region columns arrange themselves for 1, 2, 4, 5 and 6 regions (1 = towns in columns, 2 = two columns, 4 = four columns then 2x2, 5 and 6 = three columns then two). 3 regions is the original layout and is unchanged. More than 6 regions: group the towns into fewer regions.
- Nothing existing changes without the new class or a region count other than 3. Checked: computed boxes identical to 0.2.0 for the default Why rows (3 and 6 items) and 3 regions (3 and 7 towns) at 1440, 1100, 800 and 390 px.

## 0.2.0 (unreleased, branch `tradekit-0.2.0`)
- Animations: hero fades in, other sections fade in up on scroll. New optional script `tradekit-motion.js` (2.9 KB min). Content stays visible without the script, with reduced motion, and in the GHL builder preview. The old WOW.js `fx-*` CSS and keyframes are replaced.
- Optional per-element control: `data-tk-reveal="fade|up|down|left|right|scale|soft"`, `data-tk-delay`, `data-tk-stagger`; `window.TKMotion.refresh()` after route changes.
- Count-aware layouts: services cards, how-it-works steps and `tk-grid tk-grid--auto` arrange themselves for 2 to 9 items (e.g. 5 = 3+2, 6 = 3+3, 7 = 4+3, 8 = 4+4) at desktop, mid, tablet and mobile widths, using `:has()`. The 4-item default is unchanged. Adds about 20 KB to the minified file.
- Layout options (original design, new column choices): `.tk-home-services__grid--3` / `--2`, `.tk-home-how__list--3` / `--2`, and generic `.tk-grid--2/--3/--4`.
- Shared page rules lifted from the About, Contact, Service and Area pages (FAQ block and shared eyebrow, hero and icon rules). Page files shrink by 1.4 to 6.5 KB each. Computed styles were identical before and after at 1440, 1100, 800 and 390 px. Page-scoped overrides (`.tk-service-page`, `.tk-area-page`) were left in the page files on purpose because they depend on order.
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
