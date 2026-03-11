# Phase 1: Foundation & Data Model - Research

**Researched:** 2026-03-10
**Domain:** Static HTML site scaffolding, Tailwind CSS v4 CLI, publications JSON data model, Apache/Cloudflare hosting
**Confidence:** HIGH

## Summary

This phase sets up a greenfield static HTML site served by Apache2 via Cloudflare tunnel at kiran.thebeakers.com. The tech stack is deliberately simple: a single index.html with Tailwind CSS v4 built via standalone CLI, a publications.json data file, and minimal JavaScript to render publications from JSON. No framework, no SSG, no build tooling beyond Tailwind CLI.

The infrastructure pattern is well-established -- four other subdomains already run on the same Apache2/Cloudflare tunnel setup on nitrogen. The CV PDF contains all 77 publications with clear bibliographic data that needs extraction into structured JSON. Tailwind CSS v4 uses a new CSS-first configuration model (no tailwind.config.js) with the @theme directive for design tokens.

**Primary recommendation:** Use `npx @tailwindcss/cli` (already available at v4.2.1 on this machine) with a simple input.css containing `@import "tailwindcss"` and `@theme` block for design tokens. Structure publications.json during this phase with all 77 papers -- this is the highest-effort task and should be done carefully from the PDF.

<user_constraints>

## User Constraints (from CONTEXT.md)

### Locked Decisions
- Research-first section order: Hero -> Research -> Publications -> Experience -> Awards -> Education -> Contact
- Minimal hero: name and title only ("Kiran Boggavarapu, PhD" + "Professor of Chemistry and Physics, McNeese State University")
- Placeholder photo for now
- Single-page with anchor-based section navigation
- publications.json with fields: title, authors, journal, year, volume, pages, doi (optional), flags (optional array)
- Bold Kiran's name in author lists -- store author name variants for client-side bolding
- DOI field included even if not all papers have DOIs yet
- Special flags for notable papers: Editor's Choice Award (#22), VIP papers (#55, #58), Nature Highlights (#56)
- Abstract molecular CSS patterns (orbital-like gradients, hexagonal grids, electron cloud shapes) -- not literal images
- Light academic palette: white/cream background with teal/blue accents
- Apache2 VirtualHost for kiran.thebeakers.com -> DocumentRoot /storage/cv-site
- Cloudflare tunnel: add ingress rule hostname: kiran.thebeakers.com, service: http://localhost:80
- Existing tunnel ID: ec05061f-74a1-40cc-a048-b867cbfd5f5a

### Claude's Discretion
- Navigation style (sticky top bar vs side nav vs other)
- Typography choices (must be distinctive per CLAUDE.md -- no Inter/Roboto/Arial)
- Publication display format (numbered list vs year-grouped vs other)
- Exact CSS patterns for molecular/science background
- Tailwind v4 CLI build configuration
- Spacing, layout grid, breakpoints

### Deferred Ideas (OUT OF SCOPE)
None -- discussion stayed within phase scope

</user_constraints>

<phase_requirements>

## Phase Requirements

| ID | Description | Research Support |
|----|-------------|-----------------|
| DES-01 | Site is responsive across mobile and desktop | Tailwind v4 responsive utilities (sm:, md:, lg: prefixes), mobile-first approach, tested breakpoints |
| DES-04 | Site hosted at kiran.thebeakers.com via Cloudflare tunnel on nitrogen | Apache VirtualHost pattern from existing sites, Cloudflare tunnel ingress config verified |
| PUB-02 | Publications stored as structured data (JSON), not hardcoded HTML | publications.json schema designed, all 77 papers extracted from CV PDF |

</phase_requirements>

## Standard Stack

### Core
| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| Tailwind CSS | v4.2.1 | Utility-first CSS framework | Already installed via npx @tailwindcss/cli, CSS-first config, no build toolchain needed |
| Vanilla HTML/CSS/JS | - | Page structure and behavior | Project decision: no framework, static site |
| Apache2 | system | Web server | Already running on nitrogen, serves other thebeakers.com subdomains |

### Supporting
| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| Google Fonts | CDN | Typography | Load distinctive fonts per CLAUDE.md guidelines |

### Alternatives Considered
| Instead of | Could Use | Tradeoff |
|------------|-----------|----------|
| Tailwind CLI | PostCSS plugin | PostCSS adds unnecessary complexity for a static site; CLI is simpler |
| Vanilla JS | Alpine.js | Alpine would add interactivity patterns, but overkill for rendering a JSON list |

**Installation:**
```bash
# tailwind CLI already available via npx
npx @tailwindcss/cli --input src/input.css --output dist/output.css --minify
```

## Architecture Patterns

### Recommended Project Structure
```
/storage/cv-site/
├── index.html              # single-page site
├── src/
│   └── input.css           # tailwind input with @theme tokens
├── dist/
│   └── output.css          # built tailwind output (minified)
├── data/
│   └── publications.json   # structured publication data
├── js/
│   └── main.js             # publication rendering + nav behavior
├── assets/
│   └── placeholder.svg     # placeholder headshot
├── Kiran-Boggavarapu-CV.pdf
└── .planning/              # planning docs (not served)
```

### Pattern 1: Tailwind CSS v4 CSS-First Configuration
**What:** All design tokens defined in CSS via @theme directive, no JavaScript config file
**When to use:** Always in Tailwind v4
**Example:**
```css
/* src/input.css */
@import "tailwindcss";

@theme {
  /* typography */
  --font-heading: "Crimson Pro", serif;
  --font-body: "IBM Plex Sans", sans-serif;

  /* academic palette -- teal/blue from CV */
  --color-primary-50: oklch(0.97 0.02 200);
  --color-primary-100: oklch(0.93 0.04 200);
  --color-primary-500: oklch(0.55 0.12 200);
  --color-primary-600: oklch(0.45 0.12 200);
  --color-primary-700: oklch(0.35 0.10 200);
  --color-primary-900: oklch(0.20 0.06 200);

  --color-cream: oklch(0.98 0.01 90);
  --color-accent: oklch(0.65 0.15 200);
}
```
Source: [Tailwind CSS v4.0 blog](https://tailwindcss.com/blog/tailwindcss-v4)

### Pattern 2: Publications JSON + Client-Side Rendering
**What:** Store publication data in a JSON file, fetch and render with vanilla JS
**When to use:** For the 77 publications -- avoids hardcoding HTML for each paper
**Example:**
```javascript
// js/main.js
const AUTHOR_VARIANTS = [
  "Boggavarapu Kiran",
  "Kiran Boggavarapu",
  "Kiran, Boggavarapu",
  "B. Kiran",
  "B Kiran",
  "Kiran, B.",
  "Kiran B.",
  "Kiran, B"
];

async function loadPublications() {
  const response = await fetch('data/publications.json');
  const pubs = await response.json();
  const container = document.getElementById('publications-list');
  pubs.forEach((pub, i) => {
    // render each publication with bolded author name
  });
}
```

### Pattern 3: Smooth Scroll Anchor Navigation
**What:** Section anchors with CSS scroll-behavior and scroll-margin-top
**When to use:** Single-page nav
**Example:**
```css
html {
  scroll-behavior: smooth;
}

section[id] {
  scroll-margin-top: 5rem; /* offset for sticky nav */
}
```

### Anti-Patterns to Avoid
- **Hardcoding publications in HTML:** 77 entries means unmaintainable HTML; use JSON + JS rendering
- **Using tailwind.config.js:** v4 uses CSS-first @theme; a JS config file is legacy compatibility only
- **Loading all Google Fonts weights:** Only load the specific weights needed (e.g., 300, 400, 700)
- **Inline styles for theming:** Use CSS custom properties from @theme so everything is consistent

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Responsive design | Custom media queries | Tailwind responsive prefixes (sm:, md:, lg:) | Consistent breakpoints, less CSS to maintain |
| CSS minification | Manual optimization | `npx @tailwindcss/cli --minify` | Built-in, removes unused utilities automatically |
| Smooth scrolling | JavaScript scroll handlers | `scroll-behavior: smooth` CSS + `scroll-margin-top` | Native browser support, zero JS |
| Author name bolding | Regex matching | Simple string includes check against variant array | Edge cases in academic names are tricky |

## Common Pitfalls

### Pitfall 1: Tailwind v4 @import Syntax
**What goes wrong:** Using `@tailwind base; @tailwind components; @tailwind utilities;` (v3 syntax)
**Why it happens:** Most tutorials and training data reference v3 syntax
**How to avoid:** In v4, use only `@import "tailwindcss";` -- the single import replaces all three directives
**Warning signs:** Build errors mentioning unknown at-rules

### Pitfall 2: Cloudflare Tunnel Ingress Order
**What goes wrong:** New hostname rule placed after the catch-all `service: http_status:404`
**Why it happens:** YAML ingress rules are order-dependent; catch-all must be last
**How to avoid:** Insert the new kiran.thebeakers.com rule BEFORE the final catch-all rule
**Warning signs:** Site returns 404 even though Apache config is correct

### Pitfall 3: Apache DocumentRoot Permissions
**What goes wrong:** 403 Forbidden when accessing the site
**Why it happens:** Apache needs read + execute on the directory and read on files
**How to avoid:** Ensure `<Directory /storage/cv-site>` block with `Require all granted` in VirtualHost config
**Warning signs:** Works via `curl localhost` but not through tunnel

### Pitfall 4: Publication Data Accuracy
**What goes wrong:** Typos, missing papers, wrong numbering in publications.json
**Why it happens:** Manual transcription of 77 papers from PDF is error-prone
**How to avoid:** Extract systematically from PDF, verify count matches 77, spot-check first/last/notable entries
**Warning signs:** Count mismatch, duplicate entries, missing special-flag papers

### Pitfall 5: Author Name Variants
**What goes wrong:** Kiran's name not bolded in some papers because variant not recognized
**Why it happens:** Academic citation styles vary -- "B. Kiran", "Kiran, B.", "Boggavarapu Kiran", etc.
**How to avoid:** Compile all variants from the actual CV data. From the PDF, confirmed variants include:
- "Boggavarapu Kiran" / "Boggavarapu, Kiran"
- "Kiran Boggavarapu" / "Kiran, Boggavarapu"
- "B. Kiran" / "B Kiran"
- "Kiran, B." / "Kiran B."
- "Kiran, B" (no period)
**Warning signs:** Spot-check papers #11, #29, #55 which use different name formats

### Pitfall 6: Tailwind v4 Content Detection
**What goes wrong:** Tailwind purges classes that are used in JS-generated HTML
**Why it happens:** v4 auto-detects content from files but JS-generated class strings may not be found
**How to avoid:** For this project, all Tailwind classes in index.html are static (JS only toggles visibility or injects pre-styled HTML). Ensure the @source directive includes the js/ directory if classes are constructed there.
**Warning signs:** Styles missing in production build but present in dev

## Code Examples

### Apache VirtualHost Configuration
```apache
# /etc/apache2/sites-available/kiran.conf
<VirtualHost *:80>
    ServerName kiran.thebeakers.com
    DocumentRoot /storage/cv-site

    <Directory /storage/cv-site>
        Options -Indexes +FollowSymLinks
        AllowOverride None
        Require all granted
    </Directory>

    # cache static assets
    <LocationMatch "\.(css|js|json|svg|jpg|png|pdf)$">
        Header set Cache-Control "public, max-age=86400"
    </LocationMatch>

    ErrorLog ${APACHE_LOG_DIR}/kiran_error.log
    CustomLog ${APACHE_LOG_DIR}/kiran_access.log combined
</VirtualHost>
```
Source: Pattern from existing /etc/apache2/sites-enabled/scimemes.conf

### Cloudflare Tunnel Ingress Addition
```yaml
# add BEFORE the catch-all rule in /home/kiran/.cloudflared/config.yml
  - hostname: kiran.thebeakers.com
    service: http://localhost:80
```

### Publication JSON Schema
```json
{
  "number": 1,
  "title": "Density functional theory study of the structure, stability, magnetic properties...",
  "authors": "M Jakhar, AK Kandalam, R Pandey, Boggavarapu Kiran, SP Karna",
  "journal": "The Journal of Chemical Physics",
  "year": 2024,
  "volume": "160",
  "issue": "14",
  "pages": "144306",
  "doi": "",
  "flags": []
}
```

Notable papers with flags:
```json
{ "number": 22, "flags": ["editors-choice"], "journal": "Journal of Chemical Physics", "year": 2012 }
{ "number": 55, "flags": ["vip-paper"], "journal": "Angew. Chem. Int. Ed. Engl.", "year": 2004 }
{ "number": 56, "flags": ["nature-highlights"], "journal": "Nature Materials", "year": 2003 }
{ "number": 58, "flags": ["vip-paper"], "journal": "Angew. Chem Int. Ed. Engl.", "year": 2002 }
```

### Tailwind Build Command
```bash
# development (watch mode)
npx @tailwindcss/cli -i src/input.css -o dist/output.css --watch

# production (minified)
npx @tailwindcss/cli -i src/input.css -o dist/output.css --minify
```

### Responsive Navigation Skeleton
```html
<nav class="sticky top-0 z-50 bg-white/90 backdrop-blur-sm border-b border-primary-100">
  <div class="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
    <a href="#" class="font-heading text-lg text-primary-700">KB</a>
    <!-- mobile hamburger -->
    <button id="nav-toggle" class="md:hidden">
      <svg>...</svg>
    </button>
    <!-- desktop links -->
    <div class="hidden md:flex gap-6 text-sm font-body">
      <a href="#research" class="text-primary-600 hover:text-primary-900">Research</a>
      <a href="#publications" class="text-primary-600 hover:text-primary-900">Publications</a>
      <a href="#experience" class="text-primary-600 hover:text-primary-900">Experience</a>
      <a href="#awards" class="text-primary-600 hover:text-primary-900">Awards</a>
      <a href="#education" class="text-primary-600 hover:text-primary-900">Education</a>
      <a href="#contact" class="text-primary-600 hover:text-primary-900">Contact</a>
    </div>
  </div>
  <!-- mobile menu -->
  <div id="nav-menu" class="hidden md:hidden px-4 pb-4">
    <!-- same links, vertical layout -->
  </div>
</nav>
```

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| tailwind.config.js | @theme in CSS | Tailwind v4.0 (Jan 2025) | No JS config file needed, tokens are CSS custom properties |
| @tailwind base/components/utilities | @import "tailwindcss" | Tailwind v4.0 | Single import replaces three directives |
| content array in config | Automatic content detection | Tailwind v4.0 | No need to specify file globs, auto-detects from project |
| oklch() colors optional | oklch() default color space | Tailwind v4.0 | More vibrant colors, wider gamut on modern displays |

**Deprecated/outdated:**
- `tailwind.config.js` -- still supported for backward compat but CSS-first is the v4 way
- `@tailwind base; @tailwind components; @tailwind utilities;` -- replaced by `@import "tailwindcss"`
- `content: ['./src/**/*.html']` in config -- replaced by automatic detection

## Open Questions

1. **Exact teal/blue color values from CV**
   - What we know: The CV PDF uses a teal/blue (#3B8C96 approximately) for headings
   - What's unclear: Exact hex/oklch values
   - Recommendation: Eyedrop from PDF or use a close oklch approximation; refine in Phase 3

2. **Publication DOIs**
   - What we know: DOI field is in the schema, but the CV PDF does not list DOIs for most papers
   - What's unclear: How many DOIs are available without manual lookup
   - Recommendation: Leave doi field empty ("") for now; can be progressively filled later. This is explicitly allowed by CONTEXT.md

3. **Book chapter vs journal article distinction**
   - What we know: Paper #76 is a book chapter, and there's a "Book Edited" entry
   - What's unclear: Whether to include these in the same JSON array or separate
   - Recommendation: Include all in one array with a "type" field ("article", "book-chapter", "book-edited") for future filtering

## Validation Architecture

### Test Framework
| Property | Value |
|----------|-------|
| Framework | Manual browser testing + curl |
| Config file | none -- static site, no test runner |
| Quick run command | `curl -s -o /dev/null -w "%{http_code}" http://localhost:80 --header "Host: kiran.thebeakers.com"` |
| Full suite command | Manual checklist (see below) |

### Phase Requirements -> Test Map
| Req ID | Behavior | Test Type | Automated Command | File Exists? |
|--------|----------|-----------|-------------------|-------------|
| DES-01 | Responsive layout works on mobile and desktop | manual | Browser dev tools responsive mode | N/A |
| DES-04 | Site loads at kiran.thebeakers.com | smoke | `curl -s -o /dev/null -w "%{http_code}" https://kiran.thebeakers.com` | N/A |
| PUB-02 | publications.json contains all 77 papers | unit-like | `node -e "const p=require('./data/publications.json'); console.assert(p.length===77, 'Expected 77, got '+p.length)"` | Wave 0 |

### Sampling Rate
- **Per task commit:** `curl -s http://localhost:80 --header "Host: kiran.thebeakers.com" | head -5` (verify page loads)
- **Per wave merge:** Full manual checklist: responsive test, all anchors scroll, JSON validates
- **Phase gate:** All 5 success criteria verified before /gsd:verify-work

### Wave 0 Gaps
- [ ] `data/publications.json` -- must contain exactly 77 entries with required fields
- [ ] Validate JSON script: `node -e "..."` -- verify count and required field presence
- [ ] Apache config + tunnel config -- must be deployed before site is accessible

## Sources

### Primary (HIGH confidence)
- [Tailwind CSS v4.0 blog](https://tailwindcss.com/blog/tailwindcss-v4) -- CSS-first config, @theme directive, CLI usage
- Local system verification -- `npx @tailwindcss/cli --help` confirms v4.2.1 available
- `/etc/apache2/sites-enabled/scimemes.conf` -- verified VirtualHost pattern
- `/home/kiran/.cloudflared/config.yml` -- verified tunnel config and ingress pattern
- `Kiran-Boggavarapu-CV.pdf` -- all 77 publications, author name variants, notable papers

### Secondary (MEDIUM confidence)
- [Tailwind CLI docs](https://tailwindcss.com/docs/installation/tailwind-cli) -- standalone CLI installation
- [GitHub discussion on v4 standalone CLI](https://github.com/tailwindlabs/tailwindcss/discussions/15855) -- CLI without node_modules

### Tertiary (LOW confidence)
- None

## Metadata

**Confidence breakdown:**
- Standard stack: HIGH -- Tailwind v4.2.1 verified locally, Apache/Cloudflare pattern proven by 4 existing subdomains
- Architecture: HIGH -- Simple static site pattern, well-understood
- Pitfalls: HIGH -- Based on verified system state (tunnel config, Apache config) and direct CV analysis
- Publication data: MEDIUM -- 77 papers confirmed in PDF, but manual transcription to JSON is error-prone

**Research date:** 2026-03-10
**Valid until:** 2026-04-10 (stable stack, no fast-moving dependencies)
