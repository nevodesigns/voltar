# Voltar Energy website

The public website for Voltar Energy: a 320 Wh portable power station built and validated in Abeokuta, Nigeria. *Always Stay Powered.*

It's a static site with plain HTML, CSS and a little JavaScript, so there's no build step. GitHub Pages serves it straight from `main`.

## Design and brand links

| What | Where |
|---|---|
| Figma design file (brand guidelines, website frames, text styles) | https://www.figma.com/design/AvlDE0r7ZPOMDmfWoazGOB |
| ↳ Brand Guidelines v1.0 (25 frames) | Figma page "Brand Guidelines v1.0" |
| ↳ Website v1 (desktop + mobile frames of this site) | Figma page "Website v1" |
| Canva brand kit folder (logos, product cutout, guidelines PDF) | https://www.canva.com/folder/FAHe9tR-yqc |
| Brand guidelines PDF and master logo files | Private repo `nevodesigns/voltar-energy`, folder `VOLTAR ENERGY - ORGANIZED/01 Brand & Logos/` |

## Structure

```
index.html            single-page site (sections: hero, calculator, product, pricing, why, story, made in Abeokuta, FAQ)
assets/css/style.css  brand tokens and layout (Deep Teal #003B3B, Turquoise #00D8C8, Montserrat + Inter)
assets/js/main.js     runtime calculator and mobile menu
assets/img/           logo SVGs, product cutout and photos (WebP), social image
```

## Editing

- **Prices and specs:** search `index.html` for `₦` or `Wh`. Keep them in line with the latest spec: 320 Wh, 220 W, ₦115,000, rent ₦1,500 per 24 h, Pro ₦130,000.
- **Calculator devices:** edit the `devices` list in `assets/js/main.js`.
- **WhatsApp number:** `2349114027052`, used in every `wa.me` link.
- **Preview locally:** open `index.html` in a browser.

## Brand rules (short version)

Use the master logo files only, and never retype the logo. Deep Teal should dominate. Turquoise is for buttons and one highlighted word, and is never used for text on white. Headlines use Montserrat ExtraBold and body text uses Inter. The slash motif runs at 16°.
