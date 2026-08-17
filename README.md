# Siramine Business Services — Website

A professional, bilingual (French/English) static website for **Siramine Business Services (S.B.S.)**, a Dakar-based sole proprietorship led by Mamadou Sadio.

## Structure

```
SiramineBusinessServices/
├── index.html          # All page content and sections
├── css/style.css        # Styling (navy/gold brand palette)
├── js/main.js            # FR/EN language toggle, mobile nav
├── assets/
│   ├── logo-mark.svg     # Compact "SBS" emblem (header/footer/favicon)
│   ├── logo-full.svg     # Full lockup, recreated from the provided logo
│   ├── og-image.png      # 1200×630 Open Graph / social share image
│   └── fleet/             # Fleet photos (.jpg + .webp) for the Fleet section
├── robots.txt            # Crawler directives, points to sitemap.xml
├── sitemap.xml            # XML sitemap for search engines
└── README.md
```

## Sections

1. **Hero** — value proposition, CTAs, key stats
2. **About** — company story + 6 core values
3. **Services** — the 8 business lines (general trade, import/export,
   professional services, road transport & logistics transit, logistics solutions,
   investment partnership, hospitality/restauration, car rental with or without a driver)
4. **Fleet** — the 3 vehicles available to rent with or without a driver in Dakar (Kia Stonic,
   Kia K7 Hybride, Kia K7 Essence), with photos, specs and a booking CTA
5. **Products** — JaaykatBi (AI WhatsApp business assistant, in development) as the
   flagship tech product, plus a "coming soon" placeholder for future solutions
6. **Registration** — NINEA / RCCM / legal form, for trust & transparency
7. **Contact** — address, phone, email, and a contact form (mailto-based)

## SEO

- `<title>` / meta description are kept in sync with the FR/EN toggle via `js/main.js`
- Canonical URL, Open Graph and Twitter Card tags in `index.html` `<head>`
- `LocalBusiness` + `Service` JSON-LD structured data (business lines and fleet vehicles)
- `robots.txt` and `sitemap.xml` at the site root
- Descriptive, translated `alt` text on all fleet photos (`data-i18n-alt` in `js/main.js`)

**Before going live:** update the domain used in `index.html` (canonical, `og:url`,
`og:image`, JSON-LD `@id`/`url`), `robots.txt` and `sitemap.xml` — they currently point to
`https://siraminebusiness.com/`.

## Running locally

No build step required. Either:

- Open `index.html` directly in a browser, or
- Serve it: `python -m http.server 8090 --directory .` then visit `http://localhost:8090`

A `siramine-website` entry has also been added to `.claude/launch.json` for preview.

## Customizing

- **Colors/fonts**: CSS variables at the top of `css/style.css` (`--navy`, `--gold`, etc.)
- **Copy (FR/EN)**: all text lives in the `translations` object in `js/main.js` —
  edit both `fr` and `en` blocks to keep languages in sync
- **Contact email**: currently set to `mamadou.sadio@outlook.com` — swap for a
  dedicated business address (e.g. `contact@siraminebusinessservices.com`) once you have one
- **Logo**: `assets/logo-mark.svg` and `assets/logo-full.svg` are hand-recreated vector
  versions of the brand mark — swap in your original logo file if you'd like pixel-exact branding

## Deploying

This is a static site — it can be hosted for free on GitHub Pages, Netlify, Vercel,
or Cloudflare Pages by pointing them at this folder. No server or database needed.
