# TradeKit

Shared CSS for GoHighLevel trade-business websites (`tk-` prefix). One file, pinned by commit hash or tag. `tradekit.min.css` is committed pre-minified, so the CDN serves the file as is and does not have to build it on the first request.

## Use on a site

1. GHL: Settings > Tracking & scripts > Head tracking code. Add the preconnect and stylesheet links first, then the client's colour overrides **after** them (use `:root:root` so the order never matters):

```html
<link rel="preconnect" href="https://cdn.jsdelivr.net">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/DyekLearnstoCode/GHL_CDN@COMMIT/tradekit/tradekit.min.css" fetchpriority="high">
<style>
:root:root {
    --tk-accent: #______;
    --tk-accent-hover: #______;
    --tk-accent-deep: #______;
    --tk-accent-on-dark: #______;
    --tk-accent-ink: #______;
    --tk-accent-text: #______;
    --tk-on-accent: #FFFFFF;
}
</style>
```

2. The defaults in `tradekit.css` are neutral slate. If a site looks slate, the overrides are missing.
3. On light backgrounds `--tk-accent-text` defaults to the accent. If the accent is too light for small text, set it to the `-ink` colour. Dark sections switch to `--tk-accent-on-dark` automatically.
4. Check contrast: white on accent and on hover at least 4.5, accent text on warm white at least 4.5.

## Animations (0.2.0)

Add the script once, in the footer tracking code, after the page content: `<script src="https://cdn.jsdelivr.net/gh/DyekLearnstoCode/GHL_CDN@COMMIT/tradekit/tradekit-motion.min.js" defer></script>`. Hero content fades in on load; every other `<section>` fades up as it scrolls into view; items marked `wow` are staggered individually. Without the script nothing is hidden.

## Column options (0.2.0)

Nothing to add for most sites: put 2 to 9 items in the services grid or the how-it-works list and the layout adapts (5 = 3+2, 6 = 3+3, 7 = 4+3). For a generic block use `tk-grid tk-grid--auto`. To force a fixed number of columns instead:

Add a modifier to the existing list: `tk-home-services__grid tk-home-services__grid--3` for three cards, `--2` for two. Same for `tk-home-how__list--3` / `--2`.

## Versions

Always pin a version in the URL: a commit hash (`@6d66992` is 0.1.2; replace `COMMIT` above with the hash of the release you want, see `CHANGELOG.md`) or, once created, a git tag such as `tradekit-v0.1.2`. `@main` is cached for up to 12 hours and will change under live sites. To update a site, change the pinned value in its head link. See `CHANGELOG.md`.

## Rules

- Never put client names, phone numbers, addresses or client colours in this file.
- Do not find-and-replace a brand name inside code identifiers.
