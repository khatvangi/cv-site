# Phase 3: Visual Design & Launch - Research

**Researched:** 2026-03-19
**Domain:** CSS visual design, SEO structured data, image optimization
**Confidence:** HIGH

## Summary

Phase 3 transforms the existing functional site (fully built HTML skeleton with all content sections, publications JSON rendering, Tailwind v4 CSS pipeline) into a visually distinctive, SEO-ready production site. The current codebase already has a solid foundation: Crimson Pro + IBM Plex Sans fonts, teal oklch palette, and basic CSS molecular backgrounds (`molecular-bg`, `hex-grid-bg`, `orbital-glow` classes in `src/input.css`). The work is purely additive CSS refinement, meta tag insertion, and performance optimization.

Two requirements remain: DES-02 (science-themed visual design with molecular/cluster aesthetic) and DES-03 (SEO with meta tags, Open Graph, schema.org). Both are achievable with vanilla HTML/CSS modifications -- no new dependencies needed.

**Primary recommendation:** Enhance existing CSS molecular patterns with more visible science motifs (SVG molecular diagrams, CSS atom/bond decorations), add JSON-LD + OG meta tags to `<head>`, and optimize any images. No new npm packages required.

<phase_requirements>
## Phase Requirements

| ID | Description | Research Support |
|----|-------------|-----------------|
| DES-02 | Science-themed visual design with molecular/cluster aesthetic | CSS pattern enhancement, SVG molecular decorations, section dividers with science motifs, color refinement of existing teal palette |
| DES-03 | SEO with meta tags, Open Graph, and schema.org structured data | JSON-LD Person schema, OG meta tags, canonical URL, proper title/description meta |
</phase_requirements>

## Standard Stack

### Core (Already Installed)
| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| Tailwind CSS | 4.2.1 | Utility-first CSS framework | Already in use, CSS-first @theme config |
| @tailwindcss/cli | 4.2.1 | Build tool | Already in use for `src/input.css` -> `dist/output.css` |

### Supporting (No New Dependencies)
| Tool | Purpose | When to Use |
|------|---------|-------------|
| Inline SVG | Molecular decorations, section dividers | Science aesthetic elements |
| Google Fonts | Crimson Pro + IBM Plex Sans (already loaded) | Typography already set up |
| JSON-LD script tag | Structured data for search engines | SEO requirement |
| HTML meta tags | Open Graph, description, canonical | SEO requirement |

### Alternatives Considered
| Instead of | Could Use | Tradeoff |
|------------|-----------|----------|
| Inline SVG patterns | External SVG files | Inline avoids extra HTTP requests, simpler for small decorations |
| CSS-only backgrounds | Canvas/WebGL molecular viz | Massive overkill for a static academic site |
| Manual JSON-LD | Schema markup generator | Manual is simpler for a single-page site with known fields |

**Installation:**
```bash
# no new packages needed -- everything is already in place
npx @tailwindcss/cli -i src/input.css -o dist/output.css --minify
```

## Architecture Patterns

### Current Project Structure (No Changes Needed)
```
cv-site/
├── index.html           # single-page site (all sections)
├── src/input.css         # Tailwind @theme + custom CSS
├── dist/output.css       # compiled CSS
├── js/main.js            # navigation behavior
├── js/publications.js    # publication rendering from JSON
├── data/publications.json # 77 publications
└── assets/               # images, SVGs
    └── placeholder.svg   # avatar placeholder
```

### Pattern 1: Science Visual Motifs via CSS + Inline SVG
**What:** Layer subtle science-themed decorations using CSS pseudo-elements and inline SVGs
**When to use:** Section backgrounds, dividers, hero area
**Approach:**
- Enhance existing `.molecular-bg` and `.hex-grid-bg` with stronger opacity (currently 0.03 and 0.025 -- barely visible)
- Add SVG molecular structure decorations (benzene rings, atom clusters, orbital shapes) as positioned elements
- Use CSS `background-image` with inline SVG data URIs for repeating patterns
- Section dividers with molecular-bond-style lines

**Example (enhanced molecular background):**
```css
/* increase existing pattern visibility from 0.03 to ~0.06-0.08 */
.molecular-bg::before {
  opacity: 0.06;
  /* add more orbital-like shapes */
  background-image:
    radial-gradient(ellipse 120px 60px at 15% 20%, oklch(0.55 0.12 200) 0%, transparent 70%),
    radial-gradient(ellipse 80px 160px at 85% 40%, oklch(0.55 0.12 200) 0%, transparent 70%),
    radial-gradient(ellipse 60px 60px at 70% 15%, oklch(0.65 0.15 170) 0%, transparent 70%),
    radial-gradient(ellipse 100px 100px at 50% 80%, oklch(0.65 0.15 170) 0%, transparent 70%);
}
```

**Example (SVG molecular decoration):**
```html
<!-- decorative molecular cluster SVG, positioned absolutely -->
<svg class="absolute top-10 right-10 w-32 h-32 opacity-5 text-primary-500" viewBox="0 0 100 100">
  <!-- atoms as circles connected by bond lines -->
  <circle cx="50" cy="30" r="6" fill="currentColor"/>
  <circle cx="30" cy="60" r="4" fill="currentColor"/>
  <circle cx="70" cy="60" r="4" fill="currentColor"/>
  <line x1="50" y1="30" x2="30" y2="60" stroke="currentColor" stroke-width="1.5"/>
  <line x1="50" y1="30" x2="70" y2="60" stroke="currentColor" stroke-width="1.5"/>
  <line x1="30" y1="60" x2="70" y2="60" stroke="currentColor" stroke-width="1.5"/>
</svg>
```

### Pattern 2: JSON-LD Structured Data for Academic Person
**What:** Schema.org Person markup in a `<script type="application/ld+json">` tag
**When to use:** In `<head>` of index.html
**Example:**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Kiran Boggavarapu",
  "jobTitle": "Professor of Chemistry and Physics",
  "url": "https://kiran.thebeakers.com",
  "email": "kinnaa@gmail.com",
  "image": "https://kiran.thebeakers.com/assets/profile.webp",
  "description": "Computational chemist specializing in nanocatalysis, cluster science, and hydrogen storage materials.",
  "worksFor": {
    "@type": "EducationalOrganization",
    "name": "McNeese State University",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Lake Charles",
      "addressRegion": "LA",
      "addressCountry": "US"
    }
  },
  "alumniOf": [
    {
      "@type": "EducationalOrganization",
      "name": "University of Hyderabad"
    }
  ],
  "knowsAbout": ["Computational Chemistry", "Nanocatalysis", "Hydrogen Storage", "Cluster Science", "Green Chemistry"],
  "sameAs": [
    "https://scholar.google.com/citations?user=SCHOLAR_ID"
  ]
}
</script>
```

### Pattern 3: Open Graph Meta Tags
**What:** Social sharing metadata for link previews
**When to use:** In `<head>` of index.html
**Example:**
```html
<meta name="description" content="Kiran Boggavarapu, PhD - Professor of Chemistry and Physics at McNeese State University. Computational chemist with 77 publications and 14,000+ citations.">
<meta property="og:type" content="profile">
<meta property="og:title" content="Kiran Boggavarapu, PhD - Professor of Chemistry and Physics">
<meta property="og:description" content="Computational chemist specializing in nanocatalysis, cluster science, and hydrogen storage. 77 publications, 14,000+ citations.">
<meta property="og:url" content="https://kiran.thebeakers.com">
<meta property="og:image" content="https://kiran.thebeakers.com/assets/og-image.png">
<meta property="og:site_name" content="Kiran Boggavarapu">
<meta property="profile:first_name" content="Kiran">
<meta property="profile:last_name" content="Boggavarapu">
<!-- twitter card -->
<meta name="twitter:card" content="summary">
<meta name="twitter:title" content="Kiran Boggavarapu, PhD">
<meta name="twitter:description" content="Professor of Chemistry and Physics | 77 publications | 14,000+ citations">
<link rel="canonical" href="https://kiran.thebeakers.com">
```

### Anti-Patterns to Avoid
- **Literal research imagery as backgrounds:** Don't embed actual orbital plots or cluster structure images as backgrounds -- they'd be noisy and distract from content. Use abstract CSS evocations instead.
- **Heavy JavaScript animations:** No particle.js, three.js, or canvas-based molecular visualizations. This is a static academic site -- CSS-only decorations.
- **Over-decorating:** The science motifs should be subtle atmospheric elements (opacity 0.03-0.08), not primary visual elements. Content readability is paramount.
- **Generic template look:** Avoid stock academic templates. The teal palette + Crimson Pro serif headings already differentiate this from generic sites. Lean into it.

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Structured data | Manual JSON assembly | Static JSON-LD template in HTML | Schema.org Person is well-defined, just fill in the fields |
| OG image | Complex image generation | Static 1200x628 PNG/WebP with name + title | Single page, single image needed |
| Font loading | Custom font loader | Google Fonts with `preconnect` + `display=swap` | Already in place, performant |
| CSS build | Watch scripts, PostCSS chains | `npx @tailwindcss/cli -i src/input.css -o dist/output.css --minify` | Already working, Tailwind v4 handles everything |

**Key insight:** This phase is refinement, not architecture. The scaffolding is solid. The work is CSS enhancement + HTML `<head>` metadata.

## Common Pitfalls

### Pitfall 1: OG Image Missing or Wrong Size
**What goes wrong:** Link shared on LinkedIn/Twitter shows no preview image or broken thumbnail
**Why it happens:** No og:image tag, or image URL is relative instead of absolute, or wrong dimensions
**How to avoid:** Use absolute URL (`https://kiran.thebeakers.com/assets/og-image.png`), create image at 1200x628px, test with opengraph.xyz validator
**Warning signs:** Sharing link on social media shows blank preview

### Pitfall 2: JSON-LD Syntax Errors
**What goes wrong:** Google ignores structured data silently
**Why it happens:** Trailing commas, unescaped characters, wrong property names
**How to avoid:** Validate with Google Rich Results Test (https://search.google.com/test/rich-results)
**Warning signs:** No structured data showing in Google Search Console

### Pitfall 3: Science Decorations Hurting Readability
**What goes wrong:** Background patterns compete with text, reducing contrast
**Why it happens:** Pattern opacity too high, or patterns placed behind text-heavy sections
**How to avoid:** Keep decorative elements at opacity 0.03-0.08, use them primarily in hero/divider areas, not behind dense text. Always check WCAG contrast ratios for text on patterned backgrounds.
**Warning signs:** Text feels harder to read, "busy" appearance

### Pitfall 4: Font Loading Flash (FOUT/FOIT)
**What goes wrong:** Text flashes from system font to custom font, or text invisible during load
**Why it happens:** Google Fonts loaded without `display=swap`
**How to avoid:** Already handled -- the existing Google Fonts link includes `display=swap`. Keep it.
**Warning signs:** Text blinks on first page load

### Pitfall 5: Placeholder Photo Still in Production
**What goes wrong:** SVG "KB" placeholder goes live instead of real photo
**Why it happens:** Professional headshot not yet available (flagged as blocker in STATE.md)
**How to avoid:** The placeholder SVG is acceptable for launch -- it's professional looking. But flag it as a post-launch todo item.
**Warning signs:** `assets/placeholder.svg` still referenced in final HTML

## Code Examples

### Complete JSON-LD for Academic Professor
```html
<!-- place in <head>, before closing </head> -->
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Kiran Boggavarapu",
  "honorificSuffix": "PhD",
  "jobTitle": "Professor of Chemistry and Physics",
  "url": "https://kiran.thebeakers.com",
  "email": "mailto:kinnaa@gmail.com",
  "description": "Computational chemist specializing in nanocatalysis, cluster science, and hydrogen storage materials. Author of 77 peer-reviewed publications with over 14,000 citations.",
  "worksFor": {
    "@type": "EducationalOrganization",
    "name": "McNeese State University",
    "department": {
      "@type": "Organization",
      "name": "Department of Chemistry and Physics"
    },
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Lake Charles",
      "addressRegion": "LA",
      "addressCountry": "US"
    }
  },
  "alumniOf": [
    {
      "@type": "EducationalOrganization",
      "name": "University of Hyderabad",
      "address": { "@type": "PostalAddress", "addressCountry": "IN" }
    }
  ],
  "knowsAbout": [
    "Computational Chemistry",
    "Nanocatalysis",
    "Hydrogen Storage Materials",
    "Cluster Science",
    "Green Chemistry",
    "Density Functional Theory"
  ],
  "hasOccupation": {
    "@type": "Occupation",
    "name": "Professor",
    "occupationalCategory": "25-1052.00"
  },
  "sameAs": []
}
</script>
```

### Complete OG Meta Tags Block
```html
<!-- SEO meta tags -- place after <title> -->
<meta name="description" content="Kiran Boggavarapu, PhD - Professor of Chemistry and Physics at McNeese State University. Computational chemist with 77 publications and 14,000+ citations specializing in nanocatalysis, cluster science, and hydrogen storage.">
<meta name="author" content="Kiran Boggavarapu">
<link rel="canonical" href="https://kiran.thebeakers.com">

<!-- open graph -->
<meta property="og:type" content="profile">
<meta property="og:title" content="Kiran Boggavarapu, PhD - Professor of Chemistry and Physics">
<meta property="og:description" content="Computational chemist at McNeese State University. 77 publications, 14,000+ citations. Research in nanocatalysis, cluster science, and hydrogen storage.">
<meta property="og:url" content="https://kiran.thebeakers.com">
<meta property="og:image" content="https://kiran.thebeakers.com/assets/og-image.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="628">
<meta property="og:site_name" content="Kiran Boggavarapu">
<meta property="profile:first_name" content="Kiran">
<meta property="profile:last_name" content="Boggavarapu">

<!-- twitter card -->
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Kiran Boggavarapu, PhD">
<meta name="twitter:description" content="Professor of Chemistry and Physics | 77 publications | 14,000+ citations">
<meta name="twitter:image" content="https://kiran.thebeakers.com/assets/og-image.png">
```

### Science-Themed Section Divider (Molecular Bond Line)
```html
<!-- molecular bond divider between sections -->
<div class="max-w-5xl mx-auto px-4">
  <svg class="w-full h-6 text-primary-200" viewBox="0 0 800 24" preserveAspectRatio="none">
    <line x1="0" y1="12" x2="350" y2="12" stroke="currentColor" stroke-width="1"/>
    <circle cx="360" cy="12" r="4" fill="currentColor"/>
    <line x1="370" y1="12" x2="430" y2="12" stroke="currentColor" stroke-width="1"/>
    <circle cx="440" cy="12" r="4" fill="currentColor"/>
    <line x1="450" y1="12" x2="800" y2="12" stroke="currentColor" stroke-width="1"/>
  </svg>
</div>
```

### CSS Hexagonal/Molecular Background Enhancement
```css
/* enhanced hex grid with dot-and-line molecular pattern */
.molecular-dots::before {
  content: "";
  position: absolute;
  inset: 0;
  opacity: 0.04;
  background-image:
    radial-gradient(circle 3px at 25% 25%, oklch(0.55 0.12 200) 2px, transparent 3px),
    radial-gradient(circle 3px at 75% 25%, oklch(0.55 0.12 200) 2px, transparent 3px),
    radial-gradient(circle 3px at 50% 75%, oklch(0.55 0.12 200) 2px, transparent 3px);
  background-size: 80px 80px;
  pointer-events: none;
  z-index: 0;
}
```

### OG Image as Static SVG-to-PNG
```html
<!-- create a simple OG image as an SVG, then export to PNG at 1200x628 -->
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="628" viewBox="0 0 1200 628">
  <rect width="1200" height="628" fill="#f5f0e8"/>
  <rect x="0" y="0" width="1200" height="628" fill="url(#teal-gradient)" opacity="0.05"/>
  <text x="100" y="250" font-family="Crimson Pro, serif" font-size="64" font-weight="700" fill="#3B8C96">
    Kiran Boggavarapu, PhD
  </text>
  <text x="100" y="320" font-family="IBM Plex Sans, sans-serif" font-size="28" font-weight="300" fill="#5a8a8f">
    Professor of Chemistry and Physics
  </text>
  <text x="100" y="370" font-family="IBM Plex Sans, sans-serif" font-size="22" font-weight="300" fill="#7a9a9f">
    McNeese State University
  </text>
  <text x="100" y="450" font-family="IBM Plex Sans, sans-serif" font-size="20" fill="#5a8a8f">
    77 Publications · 14,000+ Citations · h-index 39
  </text>
</svg>
```

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| Meta keywords tag | Ignored by Google since ~2009 | 2009 | Don't bother adding meta keywords |
| Microdata (inline) | JSON-LD (script tag) | ~2017 Google preference | Use JSON-LD, not RDFa/microdata |
| og:image as any size | 1200x628 standard | ~2020 | Must be this size for proper previews |
| System fonts for speed | Google Fonts with preconnect + swap | ~2020 | Distinctive fonts with zero layout shift |
| PNG images | WebP (with PNG fallback) | ~2019 widely supported | 25-35% smaller files |

**Deprecated/outdated:**
- `meta name="keywords"`: Ignored by all major search engines, skip it
- Microdata/RDFa for Person: JSON-LD is Google's explicitly preferred format
- `og:type="website"`: For a person's profile page, `og:type="profile"` is more semantically correct

## Open Questions

1. **Professional headshot availability**
   - What we know: STATE.md flags "Professional headshot photo availability unknown" as a blocker
   - What's unclear: Whether a photo will be available before launch
   - Recommendation: Keep the placeholder.svg (it looks professional). Add a TODO comment in HTML for future replacement. The SVG placeholder with "KB" initials is better than a generic stock photo.

2. **Google Scholar profile URL**
   - What we know: Currently set to `PLACEHOLDER` in the contact section Scholar link
   - What's unclear: The actual Google Scholar user ID
   - Recommendation: Leave as PLACEHOLDER with a visible comment. The JSON-LD `sameAs` array should be empty until this is confirmed. Note: this was already flagged in Phase 2.

3. **OG image creation method**
   - What we know: Need a 1200x628 image for social sharing
   - What's unclear: Whether to create as SVG-converted-to-PNG or use a simple HTML screenshot
   - Recommendation: Create an SVG with the site's typography and colors, convert to PNG using `rsvg-convert` (available on most Linux systems) or browser screenshot. Simple text + teal accent is sufficient.

## Validation Architecture

### Test Framework
| Property | Value |
|----------|-------|
| Framework | Manual validation (static HTML site, no test runner) |
| Config file | none |
| Quick run command | `npx @tailwindcss/cli -i src/input.css -o dist/output.css --minify && echo "CSS build OK"` |
| Full suite command | `npx @tailwindcss/cli -i src/input.css -o dist/output.css --minify` |

### Phase Requirements -> Test Map
| Req ID | Behavior | Test Type | Automated Command | File Exists? |
|--------|----------|-----------|-------------------|-------------|
| DES-02 | Science-themed visual design with molecular/cluster aesthetic | manual | Visual inspection in browser at `http://localhost/` | N/A |
| DES-02 | Typography uses Crimson Pro + IBM Plex Sans | manual | Check `<link>` tags in index.html for Google Fonts | N/A |
| DES-03 | JSON-LD Person structured data present | smoke | `grep -c 'application/ld+json' index.html` (expect 1) | N/A |
| DES-03 | Open Graph meta tags present | smoke | `grep -c 'og:title' index.html` (expect 1) | N/A |
| DES-03 | Meta description present | smoke | `grep -c 'meta name="description"' index.html` (expect 1) | N/A |
| DES-03 | Canonical URL set | smoke | `grep -c 'rel="canonical"' index.html` (expect 1) | N/A |
| DES-02 | Page loads fast on mobile | manual | Lighthouse audit or `curl -o /dev/null -w '%{time_total}' https://kiran.thebeakers.com` | N/A |

### Sampling Rate
- **Per task commit:** `npx @tailwindcss/cli -i src/input.css -o dist/output.css --minify`
- **Per wave merge:** Visual inspection + grep checks for meta tags
- **Phase gate:** All smoke checks pass + visual review confirms science aesthetic

### Wave 0 Gaps
None -- this is a static HTML site. Validation is via CSS build success, grep for expected meta tags, and visual inspection. No test framework needed.

## Sources

### Primary (HIGH confidence)
- [Schema.org Person](https://schema.org/Person) - Person type properties, academic examples
- [jsonld.com/person](https://jsonld.com/person/) - Complete JSON-LD Person example with all properties
- [Open Graph Protocol](https://ogp.me/) - Official OG specification, required properties

### Secondary (MEDIUM confidence)
- [opengraph.xyz](https://www.opengraph.xyz) - OG tag testing/validation tool
- [Google Rich Results Test](https://search.google.com/test/rich-results) - JSON-LD validation
- [Hero Patterns](https://heropatterns.com/) - SVG background pattern reference

### Tertiary (LOW confidence)
- CSS molecular pattern approaches synthesized from multiple sources -- no single authoritative reference for "chemistry-themed CSS backgrounds"

## Metadata

**Confidence breakdown:**
- Standard stack: HIGH - no new dependencies, everything already installed
- Architecture: HIGH - straightforward CSS + HTML meta tags on existing codebase
- Pitfalls: HIGH - well-documented OG/JSON-LD best practices
- Visual design approach: MEDIUM - CSS molecular patterns are creative work, not standard library usage

**Research date:** 2026-03-19
**Valid until:** 2026-04-19 (stable domain -- schema.org and OG specs rarely change)
