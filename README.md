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
│   └── logo-full.svg     # Full lockup, recreated from the provided logo
└── README.md
```

## Sections

1. **Hero** — value proposition, CTAs, key stats
2. **About** — company story + 6 core values
3. **Services** — the 7 registered business lines (general trade, import/export,
   professional services, road transport & logistics transit, logistics solutions,
   investment partnership, hospitality/restauration)
4. **Products** — JaaykatBi (AI WhatsApp business assistant, in development) as the
   flagship tech product, plus a "coming soon" placeholder for future solutions
5. **Registration** — NINEA / RCCM / legal form, for trust & transparency
6. **Contact** — address, phone, email, and a contact form (mailto-based)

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
