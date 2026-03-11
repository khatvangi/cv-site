# Phase 1: Foundation & Data Model - Context

**Gathered:** 2026-03-10
**Status:** Ready for planning

<domain>
## Phase Boundary

Project scaffolding, hosting setup, publications JSON data model, and responsive HTML skeleton with section anchors and navigation. This phase produces a working page at kiran.thebeakers.com with placeholder content — actual content fills in Phase 2, visual design polish in Phase 3.

</domain>

<decisions>
## Implementation Decisions

### Page Structure
- Research-first section order: Hero → Research → Publications → Experience → Awards → Education → Contact
- Minimal hero: name and title only ("Kiran Boggavarapu, PhD" + "Professor of Chemistry and Physics, McNeese State University")
- Placeholder photo for now — will be replaced when available
- Single-page with anchor-based section navigation (decided during project init)

### Publication Data Model
- publications.json with fields: title, authors, journal, year, volume, pages, doi (optional), flags (optional array: "editors-choice", "vip-paper", "nature-highlights", etc.)
- Bold Kiran's name in all author lists — store author name variants ("Kiran Boggavarapu", "B. Kiran", "Kiran, B.", "Boggavarapu Kiran") for client-side bolding
- DOI field included in schema even if not all 77 papers have DOIs yet — allows progressive filling
- Special flags field for notable papers: Editor's Choice Award (#22), VIP papers (#55, #58), Nature Highlights (#56)

### Science Aesthetic Foundation
- Abstract molecular CSS patterns — orbital-like gradients, hexagonal grids, electron cloud shapes
- NOT literal research images — CSS-generated evocations of chemistry
- Light academic palette: white/cream background with teal/blue accents (journal-like, professional)
- This phase sets up the CSS variables and background patterns; Phase 3 refines the full visual design

### Hosting Configuration
- Apache2 VirtualHost for kiran.thebeakers.com → DocumentRoot /storage/cv-site
- Cloudflare tunnel: add ingress rule `hostname: kiran.thebeakers.com, service: http://localhost:80`
- Existing tunnel ID: ec05061f-74a1-40cc-a048-b867cbfd5f5a
- Existing sites pattern: thebeakers.conf, scimemes.conf in /etc/apache2/sites-enabled/
- Cloudflare DNS: add CNAME record for kiran.thebeakers.com pointing to tunnel

### Claude's Discretion
- Navigation style (sticky top bar vs side nav vs other)
- Typography choices (must be distinctive per CLAUDE.md — no Inter/Roboto/Arial)
- Publication display format (numbered list vs year-grouped vs other)
- Exact CSS patterns for the molecular/science background
- Tailwind v4 CLI build configuration
- Spacing, layout grid, breakpoints

</decisions>

<specifics>
## Specific Ideas

- The CV already has a teal/blue color scheme in the PDF — the site palette should feel like a natural evolution of that identity
- Research suggested Crimson Pro + IBM Plex Sans as font pairing — Claude may use these or pick better alternatives

</specifics>

<code_context>
## Existing Code Insights

### Reusable Assets
- None — greenfield project, only Kiran-Boggavarapu-CV.pdf exists in repo

### Established Patterns
- Apache VirtualHost pattern: /etc/apache2/sites-enabled/thebeakers.conf and scimemes.conf
- Cloudflare tunnel ingress pattern: hostname → http://localhost:80
- Other thebeakers.com subdomains already working (scimemes, quiz, newsletter, api)

### Integration Points
- Apache2 serves from /storage/cv-site (DocumentRoot)
- Cloudflare tunnel config at /home/kiran/.cloudflared/config.yml
- DNS managed via Cloudflare (CNAME to tunnel)
- Node.js available on nitrogen for Tailwind CLI build step

</code_context>

<deferred>
## Deferred Ideas

None — discussion stayed within phase scope

</deferred>

---

*Phase: 01-foundation-data-model*
*Context gathered: 2026-03-10*
