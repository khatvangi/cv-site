# Roadmap: Kiran Boggavarapu Faculty Website

## Overview

Three phases take this project from empty directory to live academic website. Phase 1 establishes the project skeleton, hosting pipeline, and the critical publications data model (JSON). Phase 2 fills every content section -- bio, research, publications, experience, awards, contact, Scholar metrics -- adapted for web reading. Phase 3 applies the science-themed visual design, adds SEO/structured data, and launches at kiran.thebeakers.com.

## Phases

**Phase Numbering:**
- Integer phases (1, 2, 3): Planned milestone work
- Decimal phases (2.1, 2.2): Urgent insertions (marked with INSERTED)

Decimal phases appear between their surrounding integers in numeric order.

- [x] **Phase 1: Foundation & Data Model** - Project scaffolding, hosting setup, publications JSON, responsive HTML skeleton (completed 2026-03-11)
- [x] **Phase 2: Content Sections** - All CV content rendered as web-adapted sections with publications from JSON
- [x] **Phase 3: Visual Design & Launch** - Science-themed aesthetic, SEO metadata, and production deployment (completed 2026-03-20)

## Phase Details

### Phase 1: Foundation & Data Model
**Goal**: Visitors can load a working responsive page at kiran.thebeakers.com with navigation to all section anchors and publications structured as maintainable data
**Depends on**: Nothing (first phase)
**Requirements**: DES-01, DES-04, PUB-02
**Success Criteria** (what must be TRUE):
  1. Site loads at kiran.thebeakers.com via Cloudflare tunnel on nitrogen
  2. Page is responsive -- navigation and layout work on both mobile and desktop viewports
  3. All section anchors exist and navigation scrolls to them (about, research, publications, experience, awards, contact)
  4. publications.json contains all 77 papers as structured data (title, authors, journal, year, volume, pages)
  5. Tailwind CSS builds via CLI and produces minified output
**Plans:** 2/2 plans complete

Plans:
- [x] 01-01-PLAN.md -- Project scaffolding, responsive HTML skeleton, Tailwind CSS pipeline, and hosting setup (Apache + Cloudflare)
- [x] 01-02-PLAN.md -- Extract all 77 publications into structured JSON and create client-side rendering script

### Phase 2: Content Sections
**Goal**: Visitors can browse all of Kiran's academic profile -- bio, education, research interests, career timeline, awards, publications, Scholar metrics, and contact info -- written for the web
**Depends on**: Phase 1
**Requirements**: BIO-01, BIO-02, BIO-03, BIO-04, RES-01, RES-02, PUB-01, EXP-01, EXP-02
**Success Criteria** (what must be TRUE):
  1. Visitor can read a professional bio with education and credentials (not raw CV text)
  2. Visitor can find email and location contact information without scrolling through the whole page
  3. Visitor can see Google Scholar citation metrics (h-index, total citations) with link to Scholar profile
  4. Visitor can browse all 77 publications rendered from JSON with proper academic formatting and year grouping
  5. Visitor can view career timeline, research interests, and awards/grants
**Plans:** 2/2 plans complete

Plans:
- [x] 02-01-PLAN.md -- Hero bio, research interests/highlights, publications intro, contact info with Scholar metrics
- [x] 02-02-PLAN.md -- Experience career timeline, education credentials, awards & grants

### Phase 3: Visual Design & Launch
**Goal**: The site has a distinctive science-themed aesthetic reflecting computational chemistry research, is discoverable by search engines, and is production-ready
**Depends on**: Phase 2
**Requirements**: DES-02, DES-03
**Success Criteria** (what must be TRUE):
  1. Site has a cohesive science-themed visual design with molecular/cluster aesthetic elements (not generic academic template)
  2. Page includes schema.org JSON-LD (Person), Open Graph meta tags, and proper title/description
  3. Typography uses distinctive font pairing (per project design guidelines), not generic system fonts
  4. All images optimized (WebP where possible), page loads fast on mobile
**Plans:** 1/1 plans complete

Plans:
- [ ] 03-01-PLAN.md -- Science-themed visual design (molecular SVGs, enhanced CSS backgrounds, section dividers) and SEO metadata (JSON-LD, OG tags, OG image)

## Progress

**Execution Order:**
Phases execute in numeric order: 1 --> 2 --> 3

| Phase | Plans Complete | Status | Completed |
|-------|----------------|--------|-----------|
| 1. Foundation & Data Model | 2/2 | Complete   | 2026-03-11 |
| 2. Content Sections | 2/2 | Complete | 2026-03-19 |
| 3. Visual Design & Launch | 1/1 | Complete   | 2026-03-20 |
