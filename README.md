# Finance Marketing Site

Static marketing site for tax advisory side hustle — built with Astro, deployed on Cloudflare Pages..

## Features

- **Static-first** — Zero server cost, instant loads
- **SEO-optimized** — Meta tags, Open Graph, JSON-LD structured data
- **Content-driven** — Blog from Markdown, easy to write
- **Visha Herbals inspired** — Trust signals, WhatsApp CTA, content-first design
- **dog.ceo architecture** — $0 hosting, Cloudflare CDN + WAF

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | Astro 4.x (Static output) |
| Styling | Tailwind CSS via CDN (no build step) |
| Content | Markdown/MDX with Astro Content Collections |
| Hosting | Cloudflare Pages (Free tier) |
| CDN/WAF | Cloudflare (Free tier) |
| Forms | Netlify Forms / Formspree compatible |
| Domain | Cloudflare Registrar ($10/yr) |

## Project Structure

```
finance-marketing/
├── public/
│   ├── favicon.svg
│   └── images/              # Hero, about photo, OG images
├── src/
│   ├── components/
│   │   ├── Header.astro
│   │   ├── Hero.astro
│   │   ├── Services.astro
│   │   ├── About.astro
│   │   ├── BlogPreview.astro
│   │   ├── Contact.astro
│   │   ├── FAQ.astro
│   │   └── Footer.astro
│   ├── content/
│   │   ├── blog/            # .md files for blog posts
│   │   └── config.ts        # Content collections schema
│   ├── layouts/
│   │   └── Layout.astro
│   └── pages/
│       ├── index.astro
│       ├── services.astro
│       ├── about.astro
│       ├── contact.astro
│       ├── faq.astro
│       ├── success.astro
│       └── blog/
│           ├── index.astro
│           └── [...slug].astro
├── .github/workflows/
│   └── deploy.yml           # Cloudflare Pages deployment
├── astro.config.mjs
├── package.json
├── tsconfig.json
└── wrangler.toml
```

## Pages

| Route | Description |
|-------|-------------|
| `/` | Home (Hero, Services, About, Blog Preview, Contact, FAQ) |
| `/services` | Full services page |
| `/about` | About page with credentials |
| `/contact` | Contact form + WhatsApp/email |
| `/faq` | FAQ accordion |
| `/blog` | Blog listing with year grouping |
| `/blog/:slug` | Individual blog post |
| `/success` | Form submission success |

## Quick Start

### 1. Install & Dev

```bash
cd finance-marketing
npm install
npm run dev
# Open http://localhost:4321
```

### 2. Customize

Update these files with your info:
- `src/components/Header.astro` — WhatsApp number, brand name
- `src/components/Hero.astro` — Headline, subtext, stats
- `src/components/About.astro` — Your name, experience, credentials, bio
- `src/components/Contact.astro` — WhatsApp, email, address
- `src/components/Footer.astro` — Contact info, social links
- `src/content/blog/*.md` — Your blog posts
- `astro.config.mjs` — Your domain

### 3. Replace Placeholder Images

```bash
public/images/
├── about-photo.jpg      # Your professional photo (400x500)
├── og-default.jpg       # Home page social share (1200x630)
└── og-blog.jpg          # Blog page social share (1200x630)
```

## Deploy to Cloudflare Pages (Free)

### Option A: Via Dashboard (Easiest)

1. Push to GitHub
2. Go to [Cloudflare Pages](https://dash.cloudflare.com/pages)
3. **Create a project** → Connect to Git → Select repo
4. Build settings:
   - **Framework preset**: Astro
   - **Build command**: `npm run build`
   - **Output directory**: `dist`
5. **Save and Deploy**

### Option B: Via Wrangler CLI

```bash
npm install -g wrangler
wrangler login
wrangler pages deploy dist --project-name=finance-marketing
```

### Option C: GitHub Actions (Auto-deploy on push)

1. Add these secrets in GitHub repo settings:
   - `CLOUDFLARE_API_TOKEN` (from Cloudflare API Tokens)
   - `CLOUDFLARE_ACCOUNT_ID` (from Cloudflare dashboard)
   - `SITE_URL` (your domain, e.g., `https://yourdomain.in`)
2. Push to `main` → Auto-deploys

## Custom Domain

1. In Cloudflare Pages → Custom domains → **Add domain**
2. Enter your domain (e.g., `yourdomain.in`)
3. Cloudflare auto-configures DNS if using Cloudflare Registrar
4. If external registrar: Add CNAME `www` → `finance-marketing.pages.dev`
5. Enable **Always Use HTTPS** and **Automatic HTTPS Rewrites**

## Cloudflare Settings (Recommended)

| Setting | Value |
|---------|-------|
| SSL/TLS | Full (Strict) |
| Always Use HTTPS | On |
| Automatic HTTPS Rewrites | On |
| Brotli | On |
| Early Hints | On |
| Cache Level | Standard |
| Browser Cache TTL | 1 year (static), 5 min (HTML) |
| WAF | Managed Ruleset (Free) |
| Bot Fight Mode | On |

## Writing Blog Posts

Create `.md` files in `src/content/blog/`:

```markdown
---
title: 'Your Article Title'
description: 'One-sentence summary for SEO/social'
publishDate: 2024-12-25
updatedDate: 2024-12-25
tags: ['tax-planning', 'itr-filing']
author: 'Your Name, CA'
featured: true
---

Your content here...
```

Posts auto-appear on `/blog` and home page preview.

## Forms

Contact form uses Netlify Forms compatible format:
- Add `data-netlify="true"` to `<form>`
- Hidden input `name="form-name" value="contact"`
- Configure in Netlify/Cloudflare Pages → Forms

Or use Formspree:
```html
<form action="https://formspree.io/f/your-id" method="POST">
```

## Cost Breakdown

| Item | Monthly | Annual |
|------|---------|--------|
| Cloudflare Pages | Free | Free |
| Cloudflare CDN/WAF | Free | Free |
| Domain (Cloudflare) | — | ~$10 |
| **Total** | **$0** | **~$10** |

## Next Phase: Client Portal

When ready for dynamic features (tax calculator, client portal):
- Spin up Hetzner CX22 ($4.50/mo)
- Go/Bun API with SQLite + JWT auth
- Cloudflare proxies API (caching, WAF)
- Total: ~$5/mo

## Scripts

```bash
npm run dev      # Development server
npm run build    # Production build (outputs to dist/)
npm run preview  # Preview production build
npm run astro    # Astro CLI
```

## License

MIT — Feel free to use for your own practice.
