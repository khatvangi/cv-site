# Kiran Boggavarapu — Faculty Website

## What This Is

A personal academic website for Dr. Kiran Boggavarapu, Professor of Chemistry and Physics at McNeese State University. The site presents full CV content (education, research, publications, teaching, awards, service) as browsable web pages with a science-themed aesthetic reflecting computational chemistry and cluster research. Hosted at kiran.thebeakers.com on nitrogen server via Cloudflare tunnel.

## Core Value

Visitors (collaborators, students, editors, committees) can quickly find Kiran's research profile, publications, and contact information — a professional academic presence that reflects the depth of 77 publications and 14,000+ citations.

## Requirements

### Validated

<!-- Shipped and confirmed valuable. -->

(None yet — ship to validate)

### Active

- [ ] Full CV content rendered as browsable web sections (education, experience, research, publications, teaching, service, awards, presentations, students, references)
- [ ] Science-themed visual design (molecular/cluster imagery, computational chemistry aesthetic)
- [ ] Downloadable PDF version of full CV
- [ ] Responsive design (works on mobile and desktop)
- [ ] Contact information and professional links
- [ ] Publication list with all 77 papers
- [ ] Google Scholar citation metrics display (h-index 39, 14K citations)
- [ ] Research interests and highlights section
- [ ] Hosted on nitrogen via Cloudflare tunnel at kiran.thebeakers.com

### Out of Scope

- Blog / news updates — not requested, adds maintenance burden
- CMS or admin panel — content updates done via code
- Database backend — static site, no dynamic content needed
- Student portal / course materials — separate concern
- Analytics / tracking — not discussed

## Context

- **CV source:** 11-page PDF (`Kiran-Boggavarapu-CV.pdf`) already in repo
- **Server:** nitrogen (10.147.17.116), Kiran's humanities/teaching server
- **Tunnel:** Cloudflare tunnel already in use for other projects
- **Domain:** kiran.thebeakers.com (subdomain of thebeakers.com)
- **Existing sites:** ayamatma.com (Astro-based), beakers.com — Kiran has frontend experience with these
- **Research areas:** Nanocatalysis, gold/metal alloy nanoparticles, hydrogen storage, green chemistry, cluster structure/reactivity, aromaticity, boron clusters
- **Notable work:** Publications in Science, PNAS, Nature Materials, PRL; Nature Highlights feature; Editor's Choice Award; Cottrell College Science Award

## Constraints

- **Hosting:** Must run on nitrogen server behind Cloudflare tunnel
- **Simplicity:** Static site preferred — no build complexity, easy to maintain
- **Content:** All content derived from existing CV PDF (already parsed)
- **Design:** Science-themed aesthetic with molecular/cluster visual elements

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| Static HTML/CSS/JS | Simple to serve, no build step, easy to maintain on nitrogen | — Pending |
| kiran.thebeakers.com domain | Clean personal subdomain, separate from other projects | — Pending |
| Full CV content on site | Comprehensive academic presence, not just a landing page | — Pending |
| Science-themed design | Reflects computational chemistry research identity | — Pending |

---
*Last updated: 2026-03-08 after initialization*
