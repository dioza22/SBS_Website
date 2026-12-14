# Siramine Business Services — Website

A professional, bilingual (French/English) static website for **Siramine Business Services (SBS)**, a Dakar-based sole proprietorship led by Mamadou Sadio.

## Structure

```
SiramineBusinessServices/
├── index.html          # All page content and sections
├── css/style.css        # Styling (official SBS palette: Émeraude, Ivoire, Or, Onyx)
├── js/main.js            # FR/EN language toggle, mobile nav
├── assets/
│   └── brand/            # Official logo files from the SBS Brand Kit (lockup, icon, monogram)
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

- **Brand**: the SBS Brand Kit (guidelines v1.0, Sept. 2026) is the source of truth.
  Brand tokens (`--emeraude`, `--ivoire`, `--or`, `--or-fonce`, `--onyx`, …) and fonts
  (Sora for titles, Manrope for text) sit at the top of `css/style.css`; the older
  `--navy` / `--gold` names are kept only as aliases of the new tokens.
- **Copy (FR/EN)**: all text lives in the `translations` object in `js/main.js` —
  edit both `fr` and `en` blocks to keep languages in sync
- **Contact email**: currently set to `mamadou.sadio@outlook.com` — swap for a
  dedicated business address (e.g. `contact@siraminebusinessservices.com`) once you have one
- **Logo**: use only the official files in `assets/brand/` (copied from the SBS Brand Kit);
  never redraw or recolour them. The navy/gold "La Route" logo is retired.

## Deploying

This is a static site — it can be hosted for free on GitHub Pages, Netlify, Vercel,
or Cloudflare Pages by pointing them at this folder. No server or database needed.
