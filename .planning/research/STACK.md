# Technology Stack

**Project:** Kiran Boggavarapu Faculty Website
**Researched:** 2026-03-08

## Recommended Stack

### Core: Static HTML + Tailwind CSS v4 (CLI-built) + Vanilla JS

This is a static CV site with ~10 sections, no dynamic content, no CMS. The simplest correct approach is hand-authored HTML files with Tailwind CSS for styling and minimal vanilla JavaScript for interactions (navigation, scroll, mobile menu).

**Why not a static site generator (Hugo, Jekyll, Astro)?** The PROJECT.md explicitly wants no build complexity. The site has a single "page" (or a few HTML files) with fixed content from a parsed CV. There is no blog, no templating needs, no content pipeline. A static site generator adds toolchain overhead for zero benefit here. Kiran already has Astro experience (ayamatma.com) and chose vanilla HTML for this project -- that decision is correct.

**Why not the Tailwind CDN?** The `@tailwindcss/browser@4` CDN is explicitly "development only" per official docs. It runs JIT compilation in the browser, shipping unnecessary JS and burning client CPU cycles. For production, use the Tailwind CLI to generate a single minified CSS file at build time.

### Core Framework

| Technology | Version | Purpose | Why | Confidence |
|------------|---------|---------|-----|------------|
| HTML5 | — | Page structure | Static content, no framework needed | HIGH |
| Tailwind CSS | v4.x (via CLI) | Styling | Already in Kiran's stack (CLAUDE.md mandates it). v4 is stable since Jan 2025. CLI generates static CSS -- no runtime cost | HIGH |
| Vanilla JavaScript | ES2020+ | Interactions | Mobile nav toggle, smooth scroll, section filtering. No framework warranted for this scope | HIGH |

### Build Tool

| Technology | Version | Purpose | Why | Confidence |
|------------|---------|---------|-----|------------|
| `@tailwindcss/cli` | v4.x | CSS generation | One command: `npx @tailwindcss/cli -i input.css -o dist/styles.css --minify`. Node.js v20 already on nitrogen. No config file needed in v4 -- it auto-detects HTML files | HIGH |

### Typography

| Technology | Version | Purpose | Why | Confidence |
|------------|---------|---------|-----|------------|
| Google Fonts (Crimson Pro + IBM Plex Sans) | — | Typography | CLAUDE.md requires distinctive fonts, forbids Inter/Roboto/Open Sans. Crimson Pro (editorial serif) for headings gives academic gravitas. IBM Plex Sans (technical sans) for body text -- clean, scientific feel. Both on Google Fonts, free, well-hinted | HIGH |

### Infrastructure

| Technology | Version | Purpose | Why | Confidence |
|------------|---------|---------|-----|------------|
| Apache 2 | (already running) | HTTP server | Already serving thebeakers.com and scimemes on nitrogen. Add a VirtualHost for kiran.thebeakers.com pointing to `/storage/cv-site/dist/` | HIGH |
| Cloudflare Tunnel | (already running) | Public access | Already routing *.thebeakers.com subdomains. Add `kiran.thebeakers.com` ingress rule pointing to `http://localhost:80` | HIGH |

### Supporting Libraries

| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| html-minifier-terser | latest | HTML minification | Optional. Only if page weight matters (unlikely for a CV site) |
| None (CSS animations) | — | Motion/animation | CSS-only transitions per CLAUDE.md guidance. No animation library needed |

## What NOT to Use

| Technology | Why Not |
|------------|---------|
| React / Vue / Svelte | Absurd overkill for a static CV. Adds bundle size, build complexity, hydration overhead for zero benefit |
| Next.js / Nuxt / Astro | SSG frameworks solve content pipeline problems this project does not have. No blog, no markdown, no dynamic routes |
| WordPress / Ghost | CMS overhead for content that changes once a year. Security surface area. Database dependency |
| Tailwind CDN (`@tailwindcss/browser@4`) | Official docs say "development only." Runtime JIT in browser, no tree-shaking, ships large JS bundle |
| Hugo / Jekyll | Templating engine for a site that doesn't need templates. Adds Go/Ruby dependency for no gain |
| Bootstrap | Opinionated component styles fight custom science aesthetic. Tailwind is already the established choice in Kiran's projects |
| SASS/SCSS | Tailwind v4 has native CSS nesting and `@theme` directives. SCSS adds a preprocessor for features Tailwind already provides |
| Caddy | Installed on nitrogen but Apache is what's actually running and serving existing sites. Switching servers mid-project is unnecessary risk |

## Project Structure

```
cv-site/
├── src/
│   ├── index.html          # main page (or multi-page: about, publications, etc.)
│   ├── input.css            # tailwind entry: @import "tailwindcss"
│   └── assets/
│       ├── images/          # headshot, molecular visualizations
│       └── Kiran-Boggavarapu-CV.pdf
├── dist/                    # build output (served by Apache)
│   ├── index.html
│   ├── styles.css           # minified tailwind output
│   └── assets/
├── package.json             # scripts only: "build", "dev"
└── .planning/
```

## Build Commands

```bash
# development (watch mode)
npx @tailwindcss/cli -i src/input.css -o dist/styles.css --watch

# production build
npx @tailwindcss/cli -i src/input.css -o dist/styles.css --minify

# or add to package.json scripts:
# "dev": "npx @tailwindcss/cli -i src/input.css -o dist/styles.css --watch"
# "build": "npx @tailwindcss/cli -i src/input.css -o dist/styles.css --minify"
```

Note: Tailwind v4 auto-discovers content files (HTML, JS) in the project directory -- no `content` config needed.

## Deployment

1. Add Apache VirtualHost for `kiran.thebeakers.com` pointing to `/storage/cv-site/dist/`
2. Add Cloudflare tunnel ingress: `hostname: kiran.thebeakers.com` -> `service: http://localhost:80`
3. Restart cloudflared and reload Apache
4. Run `npm run build` to generate minified CSS
5. Copy/symlink HTML + assets to `dist/`

No CI/CD needed. Content changes once per year at most. Run build manually.

## Alternatives Considered

| Category | Recommended | Alternative | Why Not Alternative |
|----------|-------------|-------------|---------------------|
| Styling | Tailwind v4 CLI | Plain CSS | Tailwind is Kiran's established workflow (CLAUDE.md). Utility classes are faster for responsive design. Plain CSS is viable but slower to iterate |
| Styling | Tailwind v4 CLI | Tailwind CDN | CDN is dev-only, runtime compilation, no minification |
| SSG | None (vanilla HTML) | Astro | Astro is great but this site has ~5 static pages with no content pipeline. Astro adds node_modules, config, build step for templating the site doesn't need |
| Hosting | Apache (existing) | Caddy (installed) | Apache already serves the domain. Caddy is installed but not active for thebeakers.com traffic. Don't fix what works |
| Font loading | Google Fonts CDN | Self-hosted fonts | Google Fonts CDN is fast, cached across sites, zero maintenance. Self-hosting gains minimal performance for extra complexity |

## Installation

```bash
cd /storage/cv-site

# initialize package.json (scripts only, no framework)
npm init -y

# install tailwind CLI as dev dependency
npm install -D @tailwindcss/cli

# create input CSS
mkdir -p src
echo '@import "tailwindcss";' > src/input.css

# create dist directory
mkdir -p dist
```

## Sources

- [Tailwind CSS v4 Play CDN docs](https://tailwindcss.com/docs/installation/play-cdn) - confirms CDN is dev-only
- [Tailwind CSS v4 CLI installation](https://tailwindcss.com/docs/installation/tailwind-cli) - CLI build approach
- [Tailwind CSS v4.0 release blog](https://tailwindcss.com/blog/tailwindcss-v4) - v4 stable Jan 2025, auto-content detection
- [Tailwind standalone CLI announcement](https://tailwindcss.com/blog/standalone-cli) - standalone binary option (not needed since Node.js is available)
- [Crimson Pro on Google Fonts](https://fonts.google.com/specimen/Crimson+Pro)
- [IBM Plex Sans on Google Fonts](https://fonts.google.com/specimen/IBM+Plex+Sans)
- Server inspection: Apache 2 running on nitrogen, Cloudflare tunnel active, Node.js v20.17.0 available via nvm
