# Architecture Research

**Domain:** Academic faculty personal website (static, single-author CV site)
**Researched:** 2026-03-08
**Confidence:** HIGH

## Standard Architecture

### System Overview

```
┌─────────────────────────────────────────────────────────────┐
│                    Presentation Layer                       │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐   │
│  │  Header   │  │   Nav    │  │ Sections │  │  Footer   │   │
│  │ (hero)    │  │ (sticky) │  │ (content)│  │ (contact) │   │
│  └────┬─────┘  └────┬─────┘  └────┬─────┘  └────┬─────┘   │
│       │             │             │              │          │
├───────┴─────────────┴─────────────┴──────────────┴──────────┤
│                    Content Sections                          │
│  ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐          │
│  │  About  │ │Research │ │  Pubs   │ │Teaching │          │
│  └─────────┘ └─────────┘ └─────────┘ └─────────┘          │
│  ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐          │
│  │ Awards  │ │ Service │ │Students │ │ Contact │          │
│  └─────────┘ └─────────┘ └─────────┘ └─────────┘          │
├─────────────────────────────────────────────────────────────┤
│                    Static Assets                            │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐                  │
│  │  CSS     │  │    JS    │  │  Images  │                  │
│  │(Tailwind)│  │(vanilla) │  │(photos,  │                  │
│  │          │  │          │  │ visuals) │                  │
│  └──────────┘  └──────────┘  └──────────┘                  │
├─────────────────────────────────────────────────────────────┤
│                    Hosting Layer                            │
│  ┌──────────────────┐  ┌──────────────────┐                 │
│  │  nginx on         │  │  Cloudflare      │                 │
│  │  nitrogen server  │──│  Tunnel          │                 │
│  └──────────────────┘  └──────────────────┘                 │
└─────────────────────────────────────────────────────────────┘
```

### Component Responsibilities

| Component | Responsibility | Typical Implementation |
|-----------|----------------|------------------------|
| Header/Hero | first impression: name, title, institution, photo, key metrics | full-viewport section with background visual, name overlay, scholar stats |
| Navigation | section access, always visible | sticky top nav bar with smooth-scroll anchors to page sections |
| About | bio, education, professional summary | text section with education timeline |
| Research | interests, highlights, media recognition | card grid for research areas, links to recognition articles |
| Publications | 77 papers, book edited, sortable/filterable | scrollable list with year grouping, journal highlighting |
| Teaching | courses taught, curriculum development | course list with descriptions |
| Awards | grants, recognitions, honors | timeline or card layout |
| Service | departmental chair role, committees, reviews | grouped by type (departmental, university, professional) |
| Students | mentored students and their outcomes | list with thesis titles |
| Contact | email, phone, office, links | compact footer section or dedicated section |
| PDF download | full CV as downloadable file | button/link to Kiran-Boggavarapu-CV.pdf |

## Recommended Architecture: Single-Page with Anchor Sections

**Use a single HTML page with internal anchor navigation, not a multi-page site.**

### Rationale

1. **Content volume fits one page.** The CV is 11 pages in PDF format. In web layout with collapsible sections and compact styling, this maps cleanly to a long single page. Multi-page adds routing complexity with no benefit.
2. **Navigation is simpler.** Sticky nav with smooth-scroll to `#research`, `#publications`, etc. No page loads, no 404 handling, no relative path issues.
3. **Hosting is simpler.** One HTML file (plus assets) served by nginx. No static site generator needed, no build step.
4. **Academic convention.** The best-rated academic personal sites (per The Academic Designer 2025 contest) use single-page layouts with section navigation. Multi-page is reserved for sites with blogs, group pages, or course portals -- none of which are in scope.

### When Multi-Page Would Be Better (Not This Project)

- If there were a blog or news section with many posts
- If there were separate pages per research project with deep content
- If student/group member profiles needed their own pages

## Recommended Project Structure

```
cv-site/
├── index.html                 # single page, all content
├── styles/
│   └── main.css               # custom styles (Tailwind via CDN)
├── js/
│   └── main.js                # scroll behavior, nav highlighting,
│                              # publication filtering, animations
├── assets/
│   ├── images/
│   │   ├── profile.jpg        # professional headshot
│   │   ├── hero-bg.jpg        # hero background (molecular/cluster visual)
│   │   └── favicon.ico        # site icon
│   └── docs/
│       └── Kiran-Boggavarapu-CV.pdf  # downloadable CV
├── .planning/                 # project planning (not deployed)
└── Kiran-Boggavarapu-CV.pdf   # source PDF (not deployed)
```

### Structure Rationale

- **Single `index.html`:** all content in one file. For a site this size (~200-300 lines of content), splitting into partials adds complexity without benefit. Inline the content directly.
- **Separate `styles/` and `js/`:** keeps HTML readable. CSS and JS are small enough to be single files each.
- **`assets/` directory:** clean separation of binary files (images, PDF) from code files.
- **Tailwind via CDN:** avoids a build step entirely. Use `<script src="https://cdn.tailwindcss.com">` for development, or the CDN Play version. For production, this is acceptable given the site's simplicity and low traffic.

## Architectural Patterns

### Pattern 1: Section-Based Content Organization

**What:** each CV section becomes an HTML `<section>` with a unique `id`, rendered in vertical sequence.
**When to use:** always, for this project -- it is the core structural pattern.
**Trade-offs:** simple to implement and navigate; long pages can feel overwhelming without good visual breaks.

**Example:**
```html
<section id="research" class="py-16">
  <h2>Research Interests & Developments</h2>
  <!-- content -->
</section>

<section id="publications" class="py-16 bg-slate-50">
  <h2>Publications</h2>
  <!-- content -->
</section>
```

### Pattern 2: Sticky Navigation with Active Section Highlighting

**What:** fixed top navigation bar that highlights the current section as user scrolls. Uses `IntersectionObserver` to detect which section is in view.
**When to use:** any single-page site with 5+ sections.
**Trade-offs:** great UX, requires ~20 lines of JS. Scroll behavior is native CSS (`scroll-behavior: smooth`).

**Example:**
```javascript
// intersection observer to highlight active nav item
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      document.querySelectorAll('nav a').forEach(a => a.classList.remove('active'));
      document.querySelector(`nav a[href="#${entry.target.id}"]`).classList.add('active');
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('section[id]').forEach(section => observer.observe(section));
```

### Pattern 3: Publication List with Year Grouping

**What:** 77 publications grouped by year, with visual emphasis on high-impact journals. Optional filter by research area or year range.
**When to use:** for the publications section specifically.
**Trade-offs:** grouped lists are scannable; filtering adds JS complexity but is worth it for 77 items.

**Example:**
```html
<div class="publication-group" data-year="2024">
  <h3 class="year-marker">2024</h3>
  <ol>
    <li data-topic="nanocatalysis">
      <span class="authors">Jakhar, Kandalam, Pandey, <strong>Boggavarapu Kiran</strong>, Karna</span>
      <span class="title">"Density functional theory study..."</span>
      <span class="journal">J. Chem. Phys.</span> 160(14), 144306.
    </li>
  </ol>
</div>
```

### Pattern 4: Scholar Metrics Display

**What:** Google Scholar citation metrics (h-index, citations, i10-index) displayed prominently, either in hero or research section.
**When to use:** for researchers with strong citation profiles (h-index 39 and 14K citations qualifies).
**Trade-offs:** static values need manual updates when metrics change; a live API fetch would be fragile and unnecessary.

**Approach:** hard-code the values. Update them when the CV itself is updated. Do not attempt to scrape Google Scholar live -- their API is not public and scraping violates ToS.

## Data Flow

### Content Flow (Build Time)

```
CV PDF (source of truth)
    ↓ (manual extraction, already done)
HTML sections in index.html
    ↓ (served by nginx)
Cloudflare Tunnel
    ↓
Browser (kiran.thebeakers.com)
```

### User Interaction Flow (Runtime)

```
User loads page
    ↓
Browser renders full page (all sections)
    ↓
User clicks nav item (e.g., "Publications")
    ↓
Smooth scroll to #publications section
    ↓
IntersectionObserver updates active nav highlight
    ↓
(Optional) User filters publications by year/topic
    ↓
JS shows/hides publication items via CSS classes
```

### Key Data Flows

1. **Content delivery:** nginx serves static files -> Cloudflare tunnel proxies to kiran.thebeakers.com -> browser renders HTML/CSS/JS. No server-side processing.
2. **Navigation:** all client-side. Hash-based anchor links (`#section-id`) with smooth scrolling. No page reloads.
3. **PDF download:** direct link to `/assets/docs/Kiran-Boggavarapu-CV.pdf`. No processing, just file serving.

## Scaling Considerations

This is a personal academic website. Scaling is a non-concern.

| Scale | Architecture Adjustments |
|-------|--------------------------|
| 0-100 visitors/day | current architecture is perfect, no changes needed |
| 100-10K visitors/day | Cloudflare CDN caching handles this automatically via the tunnel |
| 10K+ visitors/day | will not happen for a faculty CV site; if it did, Cloudflare still handles it |

### Scaling Priorities

1. **First bottleneck:** image size. A large hero background or unoptimized profile photo could slow load. Compress images and use modern formats (WebP with JPEG fallback).
2. **Second bottleneck:** none. Static HTML/CSS/JS is infinitely scalable behind a CDN.

## Anti-Patterns

### Anti-Pattern 1: Using a Static Site Generator

**What people do:** reach for Hugo, Jekyll, Astro, or 11ty for a single-page CV site.
**Why it is wrong here:** adds a build step, dependency management, and template complexity for a site that is literally one page of content. The content changes maybe once a year when a new paper is published.
**Do this instead:** write the HTML directly. It is simpler to maintain, simpler to deploy, and simpler to understand.

### Anti-Pattern 2: Fetching Google Scholar Data Live

**What people do:** use `scholarly` (Python) or scraping to pull live citation counts.
**Why it is wrong:** Google Scholar has no public API. Scraping violates ToS and breaks unpredictably. Adds a backend dependency to what should be a static site.
**Do this instead:** hard-code citation metrics. Update manually when CV is updated.

### Anti-Pattern 3: Separate Page Per Section

**What people do:** create `/research.html`, `/publications.html`, `/teaching.html` etc.
**Why it is wrong here:** for a CV site with no blog or dynamic content, multi-page adds navigation complexity, duplicates header/footer, and makes the site harder to maintain. Visitors want to scan the whole profile, not click through pages.
**Do this instead:** single page with anchor navigation.

### Anti-Pattern 4: Heavy JavaScript Frameworks

**What people do:** use React/Vue/Svelte for a content-display site.
**Why it is wrong:** a CV site has zero interactive state to manage. Frameworks add bundle size, build complexity, and maintenance burden for zero benefit.
**Do this instead:** vanilla HTML/CSS/JS. The only JS needed is scroll behavior and optional publication filtering.

### Anti-Pattern 5: Database-Backed Content

**What people do:** store publications in a database, build a CRUD admin panel.
**Why it is wrong:** massively over-engineered for content that changes yearly. Adds hosting complexity, security surface area, and maintenance burden.
**Do this instead:** content lives in the HTML file. To update, edit the HTML and re-deploy (which is just copying a file on the same server).

## Integration Points

### External Services

| Service | Integration Pattern | Notes |
|---------|---------------------|-------|
| Cloudflare Tunnel | nginx reverse proxy config on nitrogen | already configured for other projects; add a new route for kiran.thebeakers.com |
| Google Fonts | CDN link in `<head>` | for distinctive typography per design guidelines |
| Tailwind CSS | CDN script in `<head>` | no build step; use Play CDN for development |

### Internal Boundaries

| Boundary | Communication | Notes |
|----------|---------------|-------|
| HTML sections ↔ nav | anchor links + IntersectionObserver | JS mediates the active state |
| publications ↔ filter UI | DOM manipulation via CSS classes | JS toggles `hidden` class on publication items |
| hero ↔ scroll indicator | CSS animation + scroll event | optional: show "scroll down" hint that fades on scroll |

## Build Order (Dependencies)

Components should be built in this order based on dependencies:

```
Phase 1: Foundation
├── index.html skeleton (head, meta, structure)
├── Tailwind CDN setup
├── nginx config + Cloudflare tunnel route
└── Basic responsive layout grid

Phase 2: Core Content (can be built in parallel)
├── Hero/Header section (name, title, metrics)
├── About section (bio, education)
├── Research section (interests, highlights)
├── Teaching section (courses)
└── Contact section (footer)

Phase 3: Complex Content
├── Publications section (77 papers, year grouping)
├── Awards section
├── Service section
└── Students section

Phase 4: Interactivity & Polish
├── Sticky nav with scroll highlighting (JS)
├── Publication filtering (JS)
├── Animations and transitions (CSS)
├── Science-themed visual design (molecular backgrounds, etc.)
└── PDF download integration

Phase 5: Deployment & Optimization
├── Image optimization (WebP, compression)
├── Meta tags (Open Graph, description)
├── Favicon
└── Final deployment to nitrogen
```

**Phase ordering rationale:**
- Foundation first because everything depends on the HTML skeleton and hosting setup.
- Core content sections are independent of each other and can be written in any order.
- Publications is separated into Phase 3 because it is the most complex section (77 items, structured data, filtering).
- Interactivity comes after content because JS behaviors depend on the DOM structure being finalized.
- Deployment optimization is last because you need the full site to optimize properly.

## Sources

- [Winners of the Best Personal Academic Websites Contest 2025](https://theacademicdesigner.com/2025/winners-of-the-best-personal-academic-websites-contest-2025/)
- [35 Page Ideas for Your Academic Personal Website](https://theacademicdesigner.com/2025/35-page-ideas-for-your-academic-personal-website/)
- [Personal Academic Webpages: How-To's and Tips for a Better Site - Berkeley](https://townsendcenter.berkeley.edu/blog/personal-academic-webpages-how-tos-and-tips-better-site)
- [How to Create an Impactful Faculty Website - OpenScholar](https://theopenscholar.com/blog/how-create-impactful-faculty-website)
- [Types of Academic Websites for Faculty and Researchers](https://theacademicdesigner.com/2025/types-of-academic-websites-for-faculty-and-researchers/)
- CV source: `Kiran-Boggavarapu-CV.pdf` (11 pages, 77 publications, h-index 39)

---
*Architecture research for: Kiran Boggavarapu faculty website*
*Researched: 2026-03-08*
