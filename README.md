# Siramine Business Services — Website

Static, bilingual (FR/EN) website for **Siramine Business Services (SBS)**, a Dakar-based
sole proprietorship led by Mamadou Sadio.

Brand v1.0 (2026): SBS Bloc verrouillé logo, Émeraude & Or palette, Sora / Manrope
typography, signature *Vos affaires avancent.* — see `SBS - Guide de marque.pdf`.

## Structure

```
SBS_Website/
├── public/                    # THE SITE: the only folder the server publishes
│   ├── index.html             # All sections and content (FR default)
│   ├── css/style.css          # Brand tokens at the top, then components
│   ├── js/
│   │   ├── main.js            # FR/EN translations, smooth scroll, header, reveal, fleet carousel
│   │   └── vendor/lenis.min.js  # Lenis 1.1.13 (smooth scrolling, MIT), self-hosted
│   ├── assets/
│   │   ├── brand/             # Logo files: lockup, reverse lockup, icon, monogram (SVG)
│   │   ├── og-image.png       # 1200×630 Open Graph / social share image
│   │   └── fleet/             # Vehicle photos (.jpg + .webp)
│   ├── robots.txt             # Crawler directives, points to sitemap.xml
│   └── sitemap.xml            # XML sitemap for search engines
├── package.json / package-lock.json  # Railway deploy: serves public/ via `serve`
└── README.md
```

Only `public/` is published (`serve -s public`). Everything else (README, LICENSE, the
package files, `node_modules`) stays private: put a file in `public/` only if visitors
should be able to download it.

## Sections

Hero · legal marquee · Services (8 lines, led by vehicle rental) · Fleet carousel ·
About · Products (JaaykatBi) · Registration · Contact · Footer

## Fleet carousel

Rounded cards (28px radius) with snap scrolling, arrows, dots, mouse drag, touch swipe,
keyboard arrows and autoplay (pauses on hover, focus or touch, and when off screen). The
active card is full size; the others are slightly smaller and dimmed. If a photo is
missing, the card falls back to an emerald panel with the SBS monogram instead of a
broken image.

Four vehicles are live: Kia Stonic, Kia K7 Hybride, Kia K7 Essence (self-drive or with
driver), and a Hyundai Grand Starex 12-seat van (chauffeur only, no self-drive).

**Adding a 5th vehicle:** duplicate one of the four `<article class="car-card">` blocks
in `public/index.html`.
1. Put the photo in `public/assets/fleet/` (4:3 landscape, ~1600px wide) and set the `src` and `alt`.
2. Replace the name, category, line, description, specs and chips.
3. If the vehicle isn't available yet, add the `car-card--soon` class and set the badge to
   `data-i18n="fleet_soon"` with an outline "Être informé" button (`fleet_notify`);
   otherwise use the gold "Réserver sur WhatsApp" button (`fleet_book`) like the others.
4. Add the new `car5_*` texts in both `fr` and `en` in `public/js/main.js`.

## SEO

- `<title>` / meta description are kept in sync with the FR/EN toggle via `public/js/main.js`
  (`data-i18n-attr="content:meta_desc"`)
- Canonical URL, Open Graph and Twitter Card tags in `public/index.html` `<head>`
- `LocalBusiness` + `Service` JSON-LD structured data (business lines and fleet vehicles)
- `robots.txt` and `sitemap.xml` at the site root (`public/`)
- Descriptive, translated `alt` text on fleet photos
- `facebook-domain-verification` meta tag for Meta Business domain verification — do not
  remove; keep it in the static HTML `<head>` regardless of future redesigns

**Domain:** canonical/OG/JSON-LD/sitemap all point to `https://siraminebusiness.com/`.
Update all four together if the domain ever changes.

## Running locally

No build step required. Either:

- Open `public/index.html` directly in a browser, or
- Serve it: `python -m http.server 8090 --directory public` then visit `http://localhost:8090`

A `siramine-website` entry is also in the workspace's `.claude/launch.json` for preview.

## Deploying

Deployed on **Railway** (`sbs-website` project) via `railway up`. `package.json` runs
the `public/` folder through the `serve` package since Railway's build system needs a
runtime to serve from. Live at `https://sbs-website-production.up.railway.app`
(and `https://siraminebusiness.com` once DNS is pointed at it).

Being a plain static site, it could equally be hosted on GitHub Pages, Netlify, Vercel
or Cloudflare Pages.

## Customizing

- **Colors/fonts**: CSS variables at the top of `public/css/style.css` (`--emeraude`, `--or`, etc.)
- **Copy (FR/EN)**: all text lives in the `translations` object in `public/js/main.js` —
  edit both `fr` and `en` blocks to keep languages in sync
- **Logo**: `public/assets/brand/*.svg` — regenerate from the brand guide if the identity changes,
  never hand-edit colors/proportions directly (see "Never" rules in the brand guide)
- **Contact email**: currently set to `contact@siraminebusiness.com`
