# Project Research Summary

**Project:** Kiran Boggavarapu Faculty Website
**Domain:** Academic faculty personal website (static, single-author CV site)
**Researched:** 2026-03-08
**Confidence:** HIGH

## Executive Summary

This is a static academic CV website for a senior chemistry professor with strong research credentials (77 publications, h-index 39, 14K citations, papers in Science/PNAS/Nature Materials/PRL). The expert consensus is clear: static HTML with utility-class CSS, no framework, no CMS, no database. The site is a single page with anchor navigation, served by the existing Apache + Cloudflare Tunnel infrastructure on nitrogen. The stack is vanilla HTML5 + Tailwind CSS v4 (CLI-built, not CDN) + vanilla JavaScript -- nothing else is warranted.

The primary engineering challenge is not the technology but the content: 77 publications must be structured as data (JSON), not hardcoded in HTML, or the site will become unmaintainable within a year. This is the single most important architectural decision. Secondary challenges are making the publication list scannable (year grouping, filtering, visual hierarchy for high-impact papers) and building a science-themed design that feels modern rather than dated. Both are solvable with known patterns.

Key risks are: (1) treating the CV PDF as copy-pasteable web content instead of adapting it for screen reading, (2) hardcoding publications in HTML making updates painful, and (3) shipping without SEO metadata (schema.org, Open Graph) which would make the site invisible to search. All three are preventable by addressing them in the correct phase order -- content structuring before design, data modeling before publication rendering, and SEO as a pre-launch gate.

## Key Findings

### Recommended Stack

The stack is deliberately minimal. No frameworks, no static site generators, no build tools beyond the Tailwind CLI. Node.js v20 is already on the server. Apache and Cloudflare Tunnel are already running for other sites.

**Core technologies:**
- **HTML5**: Single-page structure with semantic sections -- no framework needed for static content
- **Tailwind CSS v4 (CLI)**: Kiran's established workflow. CLI generates minified CSS at build time. Do NOT use the CDN/browser version (it is dev-only per official docs)
- **Vanilla JavaScript (ES2020+)**: IntersectionObserver for nav highlighting, DOM filtering for publications, mobile nav toggle. ~50 lines total
- **Crimson Pro + IBM Plex Sans (Google Fonts)**: Editorial serif for headings (academic gravitas) + technical sans for body. Meets the CLAUDE.md distinctive typography requirement
- **Apache 2 + Cloudflare Tunnel**: Already serving thebeakers.com. Add a VirtualHost and tunnel ingress rule -- no new infrastructure

### Expected Features

**Must have (table stakes):**
- Professional bio/about with photo
- Full publication list (all 77 papers, properly formatted with year grouping)
- Google Scholar metrics display (h-index 39, 14K citations)
- Research interests section (nanocatalysis, hydrogen storage, green chemistry, cluster structure)
- Education, experience, teaching, awards, service sections
- Contact information (visible without scrolling)
- Downloadable CV PDF
- Responsive single-page layout with sticky nav
- Student mentorship showcase

**Should have (differentiators):**
- Highlighted/selected publications (Science, PNAS, Nature Materials, PRL)
- DOI links on all publications
- Research media/press mentions (Nature Highlights, C&E News)
- Science-themed visual design (subtle molecular/cluster aesthetic, not clipart)
- Book edited section (Springer, 2017)
- Professional service highlights (editorial boards, reviewing)

**Defer (v2+):**
- Citation trend visualization (link to Scholar profile instead)
- Research area narrative pages (requires original writing beyond CV content)
- Invited presentations map (geographic visualization adds complexity for modest payoff)

### Architecture Approach

Single HTML page with internal anchor navigation. Content sections as `<section id="...">` elements in vertical sequence. Sticky nav with smooth-scroll and IntersectionObserver-based active highlighting. Publications stored in a separate `publications.json` file, rendered client-side by vanilla JS. All other content can live directly in HTML since it changes rarely and is small in volume.

**Major components:**
1. **Header/Hero** -- name, title, institution, photo, scholar metrics; first impression
2. **Sticky Navigation** -- anchor links to all sections, active state via IntersectionObserver
3. **Content Sections** -- about, research, publications, teaching, awards, service, students, contact
4. **Publications Renderer** -- JS reads publications.json, renders grouped-by-year list with filtering and DOI links
5. **Static Assets** -- CSS (Tailwind-built), images (WebP, compressed), CV PDF

### Critical Pitfalls

1. **Publication wall of text** -- Structure publications as data (JSON) with year grouping, author bolding, journal highlighting, and client-side filtering. Do not dump raw citations into HTML.
2. **CV-to-web content transplant** -- Rewrite section intros for web (shorter, active voice, first-person). The CV is a data source, not a template.
3. **No update path** -- Separate publication data from presentation. Adding a paper should mean adding one JSON object, not editing HTML.
4. **Missing SEO/structured data** -- Add schema.org Person + ScholarlyArticle JSON-LD, Open Graph tags, sitemap.xml, and canonical URL before launch.
5. **Mobile as afterthought** -- Build mobile-first from the start. Publication lists on narrow screens are the hardest layout challenge.

## Implications for Roadmap

Based on research, suggested phase structure:

### Phase 1: Foundation and Data Modeling
**Rationale:** Everything depends on the HTML skeleton, hosting setup, and -- critically -- the publications data structure. Getting the data model right before any rendering prevents the biggest pitfall (hardcoded publications).
**Delivers:** Project scaffolding (package.json, Tailwind CLI, directory structure), `publications.json` with all 77 papers as structured data, Apache VirtualHost + Cloudflare tunnel route, basic responsive HTML skeleton with all section anchors.
**Addresses:** Navigation, responsive layout, downloadable CV link
**Avoids:** Pitfall 3 (no update path), Pitfall 4 (broken PDF)

### Phase 2: Core Content Sections
**Rationale:** With the skeleton in place, fill in all content sections. These are independent of each other and can be built in any order. Content should be adapted for web, not copied from CV.
**Delivers:** All table-stakes content: about/bio, research interests, education, experience, teaching, awards, service, students, contact, Google Scholar metrics display.
**Addresses:** All table-stakes features from FEATURES.md
**Avoids:** Pitfall 2 (CV transplant), Pitfall 10 (buried contact info)

### Phase 3: Publications Section
**Rationale:** The most complex section. Depends on Phase 1 (data model) and Phase 2 (surrounding context for navigation). Needs its own phase because it involves JS rendering, filtering, year grouping, DOI links, and visual hierarchy for high-impact papers.
**Delivers:** Full publication list rendered from JSON, grouped by year, with author bolding, DOI links, highlighted publications callout, and optional topic filtering.
**Addresses:** Publication list, DOI links, highlighted publications
**Avoids:** Pitfall 1 (wall of text)

### Phase 4: Visual Design and Polish
**Rationale:** Design comes after content because the science-themed aesthetic needs real content to work against. Applying design to placeholder content leads to rework.
**Delivers:** Science-themed visual design (molecular/cluster aesthetic), CSS animations and transitions, typography refinement, hero section with background visual, consistent color palette, print stylesheet.
**Addresses:** Science-themed design differentiator, research media/press section
**Avoids:** Pitfall 6 (dated science aesthetic), Pitfall 7 (mobile afterthought -- verify responsive at this stage)

### Phase 5: SEO, Performance, and Launch
**Rationale:** Final pre-launch phase. SEO metadata, image optimization, and monitoring setup. These are checklist items that gate the launch.
**Delivers:** schema.org JSON-LD (Person, ScholarlyArticle), Open Graph tags, sitemap.xml, canonical URL, favicon, image optimization (WebP, compression), cache headers in Apache config, external uptime monitor, "last updated" date in footer.
**Addresses:** SEO/discoverability, performance
**Avoids:** Pitfall 5 (poor SEO), Pitfall 8 (tunnel healthy but site down), Pitfall 9 (stale metrics -- add date qualifier)

### Phase Ordering Rationale

- Data model first because publications are the core content and the data structure constrains everything downstream
- Content before design because design without real content produces generic results that need rework
- Publications get their own phase because 77 items with filtering, grouping, and DOI links is the single most complex feature
- SEO last because it is additive and does not affect other components, but it must not be skipped

### Research Flags

Phases likely needing deeper research during planning:
- **Phase 3 (Publications):** The publication data extraction from the CV PDF into structured JSON is the most labor-intensive task. Consider the best format for citations and whether to include abstracts. Also research whether any open-access versions of papers exist for linking.
- **Phase 4 (Visual Design):** Science-themed design that avoids the "dated professor homepage" trap needs reference gathering. Look at 2025 Academic Designer contest winners for inspiration.

Phases with standard patterns (skip research-phase):
- **Phase 1 (Foundation):** Tailwind CLI setup, Apache VirtualHost, Cloudflare tunnel -- all well-documented, established patterns.
- **Phase 2 (Core Content):** Standard HTML sections with Tailwind utility classes. No novel patterns needed.
- **Phase 5 (SEO/Launch):** schema.org markup and meta tags are well-documented. Checklist-driven.

## Confidence Assessment

| Area | Confidence | Notes |
|------|------------|-------|
| Stack | HIGH | Vanilla HTML + Tailwind CLI is the obvious correct choice. All infrastructure already exists on the server. No ambiguity. |
| Features | HIGH | Academic CV sites are a well-established domain. Table stakes are clear from multiple authoritative sources (The Academic Designer, Berkeley, Elsevier). |
| Architecture | HIGH | Single-page with anchor nav is the consensus pattern for CV sites without blogs. Publications-as-JSON is a well-known separation-of-concerns pattern. |
| Pitfalls | HIGH | Every pitfall identified is documented across multiple sources and represents common, observable failure modes in academic websites. |

**Overall confidence:** HIGH

### Gaps to Address

- **Publication data extraction:** The CV PDF has been parsed, but converting 77 publications into structured JSON (title, authors, journal, year, volume, pages, DOI) is a significant manual task. Some older papers (pre-2000) may lack DOIs. This needs a concrete plan during Phase 1.
- **Professional photo:** The CV site needs a headshot. Unclear if one exists or needs to be taken/obtained.
- **Google Scholar profile URL:** The stable profile URL (scholar.google.com/citations?user=XXXX) needs to be confirmed for linking.
- **Research imagery:** The science-themed design would benefit from actual computational chemistry visualizations (orbital plots, cluster structures) from Kiran's research. Availability of such images is unknown.
- **Apache vs nginx:** STACK.md says Apache, ARCHITECTURE.md diagram says nginx. Server inspection confirms Apache is running. Use Apache.

## Sources

### Primary (HIGH confidence)
- Tailwind CSS v4 official docs -- CLI installation, CDN limitations, auto-content detection
- Tailwind CSS v4.0 release blog (Jan 2025) -- stable release confirmation
- schema.org documentation -- Person, ScholarlyArticle structured data
- Server inspection -- Apache 2, Cloudflare tunnel, Node.js v20.17.0 on nitrogen

### Secondary (MEDIUM confidence)
- The Academic Designer (2025) -- best academic personal websites contest, feature expectations
- Berkeley Townsend Center -- academic website best practices
- Elsevier -- creating effective academic personal websites
- Dr. Martin Lea -- publication list formatting for academic websites
- Cloudflare Tunnel documentation -- health check behavior, common errors

### Tertiary (LOW confidence)
- None -- all findings are well-corroborated across multiple sources

---
*Research completed: 2026-03-08*
*Ready for roadmap: yes*
